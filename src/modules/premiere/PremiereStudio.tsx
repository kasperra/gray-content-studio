"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { estimateFromDraft, saveDraft } from "@/modules/pricing/estimate-link";
import { money } from "@/modules/pricing/data";
import { Player, type PlayerState } from "./player";
import {
  BRAND_MAX,
  DEFAULT_FILM,
  DURATION,
  FORMATS,
  LINE_MAX,
  MOODS,
  POSTER_AT,
  SHOTS,
  SHOT_SECONDS,
  cleanText,
  decodeFilm,
  encodeFilm,
  fileStem,
  realFilmSelections,
  type Film,
  type MoodId,
  type ShotId,
} from "./premiere";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg";
const labelCls = "text-[0.78rem] font-medium uppercase tracking-[0.14em] text-muted";
const fieldCls =
  "w-full font-body text-base text-ink bg-surface border border-rule rounded px-4 py-[0.85em] focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-colors disabled:opacity-50";
const goldCls = `rounded-full bg-accent text-bg border border-accent font-semibold uppercase text-[0.82rem] tracking-[0.08em] px-6 py-3 transition-colors hover:bg-transparent hover:text-accent cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${focusRing}`;
const ghostCls = `rounded-full border border-rule text-ink font-semibold uppercase text-[0.82rem] tracking-[0.08em] px-6 py-3 transition-colors hover:border-accent hover:text-accent cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${focusRing}`;

const css = (c: readonly number[]) => `rgb(${c.map((n) => Math.round(Math.sqrt(n) * 255)).join(" ")})`;

function subscribeToHash(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}

export function PremiereStudio() {
  const router = useRouter();
  // A shared link carries its film in the fragment; the visitor's own edits win.
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash, () => "");
  const [edits, setEdits] = useState<Film | null>(null);
  const film = edits ?? decodeFilm(hash) ?? DEFAULT_FILM;
  const edit = (patch: Partial<Film>) => setEdits({ ...film, ...patch });

  const canvas = useRef<HTMLCanvasElement>(null);
  const scrub = useRef<HTMLInputElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const [player, setPlayer] = useState<Player | null>(null);
  const [state, setState] = useState<PlayerState>("idle");
  const [slot, setSlot] = useState(0);
  const [muted, setMuted] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let p: Player | null = null;
    // Next frame, so the page paints before the shaders compile.
    const raf = requestAnimationFrame(() => {
      try {
        p = new Player(canvas.current!, DEFAULT_FILM, {
          onTime: (t) => {
            // Straight to the DOM: this runs every frame.
            if (scrub.current) scrub.current.value = String(t);
            if (clock.current) clock.current.textContent = timecode(t);
          },
          onState: setState,
          onError: setNotice,
        });
        setPlayer(p);
      } catch (e) {
        console.error(e);
        setNotice("This needs WebGL, which your browser has switched off or doesn't support.");
      }
    });
    return () => {
      cancelAnimationFrame(raf);
      p?.dispose();
    };
  }, []);

  const key = encodeFilm(film);
  useEffect(() => {
    player?.setFilm(decodeFilm(key)!);
  }, [player, key]);

  const exporting = state === "exporting";
  const busy = exporting || !player;
  const estimate = estimateFromDraft({ selections: realFilmSelections(film), rushId: "none", travelMiles: 0 });
  const format = FORMATS.find((f) => f.id === film.format)!;

  const toggle = () => {
    setNotice("");
    if (state === "playing" || state === "loading") player?.stop();
    else player?.play().catch(() => {
      player.stop();
      setNotice("Your browser couldn't start the sound. Try pressing play again.");
    });
  };

  const download = async () => {
    if (!player) return;
    setNotice("");
    try {
      const file = await player.export();
      if (!file) return;
      const url = URL.createObjectURL(file.blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${fileStem(film.brand)}.${file.ext}`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      setNotice(
        file.choppy
          ? "Saved, but it may look choppy. Keep this window uncovered while it records, then save again."
          : "Saved. Check your downloads."
      );
    } catch (e) {
      console.error(e);
      setNotice("This browser couldn't save the video. The share link still works.");
    }
  };

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${key}`;
    window.history.replaceState(null, "", url);
    try {
      await navigator.clipboard.writeText(url);
      setNotice("Link copied. It opens on this exact trailer.");
    } catch {
      setNotice("The link is in your address bar, ready to copy.");
    }
  };

  const chooseSlot = (i: number) => {
    setSlot(i);
    player?.seek(i * SHOT_SECONDS + 1.6);
  };

  const requestReal = () => {
    saveDraft({ selections: realFilmSelections(film), rushId: "none", travelMiles: 0 });
    router.push("/#contact");
  };

  return (
    <div className="grid gap-12">
      <div className="grid lg:grid-cols-[1fr_340px] gap-8 lg:gap-10 items-start">
        {/* Screen */}
        <div className="min-w-0">
          <div className="grid place-items-center bg-black border border-rule rounded-lg overflow-hidden">
            <canvas
              ref={canvas}
              width={format.w}
              height={format.h}
              role="img"
              aria-label={`Trailer for ${film.brand.trim() || "your company"}. ${film.line}`}
              className="block max-w-full h-auto max-h-[72svh]"
            />
          </div>
          <div className="flex items-center gap-4 mt-4">
            <button type="button" onClick={toggle} disabled={busy} className={`${goldCls} min-w-28`}>
              {state === "playing" ? "Stop" : state === "loading" ? "Scoring" : "Play"}
            </button>
            <input
              ref={scrub}
              type="range"
              min={0}
              max={DURATION}
              step={0.01}
              defaultValue={POSTER_AT}
              disabled={busy}
              onChange={(e) => player?.seek(Number(e.target.value))}
              aria-label="Scrub through the trailer"
              className={`flex-1 min-w-0 accent-accent cursor-pointer ${focusRing}`}
            />
            <span ref={clock} className="text-muted text-[0.82rem] tabular-nums">
              {timecode(POSTER_AT)}
            </span>
            <button
              type="button"
              aria-pressed={muted}
              onClick={() => {
                setMuted(!muted);
                player?.setMuted(!muted);
              }}
              className={`text-[0.82rem] text-muted hover:text-ink cursor-pointer rounded-sm ${focusRing}`}
            >
              {muted ? "Sound off" : "Sound on"}
            </button>
          </div>
        </div>

        {/* Direction */}
        <fieldset disabled={exporting} className="grid gap-6 min-w-0">
          <legend className="sr-only">Direct your trailer</legend>
          <div className="grid gap-1.5">
            <label htmlFor="pr-brand" className={labelCls}>Company name</label>
            <input
              id="pr-brand"
              value={film.brand}
              maxLength={BRAND_MAX}
              autoComplete="organization"
              placeholder="Your name here"
              onFocus={() => state === "idle" && player?.seek(POSTER_AT)}
              onChange={(e) => edit({ brand: cleanText(e.target.value, BRAND_MAX) })}
              className={fieldCls}
            />
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="pr-line" className={labelCls}>The line</label>
            <input
              id="pr-line"
              value={film.line}
              maxLength={LINE_MAX}
              placeholder="What should they remember?"
              onFocus={() => state === "idle" && player?.seek(2 * SHOT_SECONDS + 1.6)}
              onChange={(e) => edit({ line: cleanText(e.target.value, LINE_MAX) })}
              className={fieldCls}
            />
          </div>
          <div className="grid gap-2" role="group" aria-labelledby="pr-mood">
            <span id="pr-mood" className={labelCls}>Grade and score</span>
            <div className="grid grid-cols-2 gap-2">
              {MOODS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={film.mood === m.id}
                  onClick={() => edit({ mood: m.id })}
                  className={`text-left rounded border p-2.5 text-[0.86rem] transition-colors cursor-pointer ${focusRing} ${
                    film.mood === m.id ? "border-accent text-ink" : "border-rule text-muted hover:text-ink"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="block h-5 rounded-sm mb-2"
                    style={{ background: `linear-gradient(90deg, ${css(m.shadow)}, ${css(m.mid)}, ${css(m.light)})` }}
                  />
                  {m.name}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-2" role="group" aria-labelledby="pr-format">
            <span id="pr-format" className={labelCls}>Frame</span>
            <div className="grid grid-cols-3 gap-2">
              {FORMATS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={film.format === f.id}
                  onClick={() => edit({ format: f.id })}
                  className={`rounded border px-1 py-2.5 text-[0.84rem] transition-colors cursor-pointer ${focusRing} ${
                    film.format === f.id ? "border-accent text-ink" : "border-rule text-muted hover:text-ink"
                  }`}
                >
                  {f.name}
                  <span className="block text-[0.75rem] text-muted">{f.ratio}</span>
                </button>
              ))}
            </div>
          </div>
        </fieldset>
      </div>

      {/* The cut */}
      <fieldset disabled={exporting} className="min-w-0">
        <legend className="font-display text-[1.3rem] font-semibold">The cut</legend>
        <p className="text-muted text-[0.94rem] mt-1.5">
          Pick a position in the timeline, then the shot that belongs there.
        </p>
        <div className="grid grid-cols-4 gap-1 mt-5">
          {film.shots.map((id, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={slot === i}
              aria-label={`Position ${i + 1}: ${SHOTS.find((s) => s.id === id)!.name}`}
              onClick={() => chooseSlot(i)}
              className={`relative rounded-sm overflow-hidden border-2 cursor-pointer transition-colors ${focusRing} ${
                slot === i ? "border-accent" : "border-transparent hover:border-rule"
              }`}
            >
              <Thumb player={player} shot={id} mood={film.mood} />
            </button>
          ))}
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mt-6 pt-6 border-t border-rule">
          {SHOTS.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={film.shots[slot] === s.id}
              onClick={() => {
                edit({ shots: film.shots.map((old, i) => (i === slot ? s.id : old)) });
                if (state === "idle") player?.seek(slot * SHOT_SECONDS + 1.6);
              }}
              className={`group text-left cursor-pointer rounded-sm ${focusRing}`}
            >
              <Thumb player={player} shot={s.id} mood={film.mood} />
              <span
                className={`block mt-1.5 text-[0.82rem] transition-colors ${
                  film.shots[slot] === s.id ? "text-accent" : "text-muted group-hover:text-ink"
                }`}
              >
                {s.name}
              </span>
            </button>
          ))}
        </div>
      </fieldset>

      {/* Take it away, or have it made */}
      <div className="grid md:grid-cols-2 gap-10 border-t border-rule pt-10">
        <div>
          <h2 className="font-display text-[1.3rem] font-semibold">Keep it</h2>
          <p className="text-muted text-[0.94rem] mt-1.5 max-w-[46ch]">
            Your video is rendered on your device, frame by frame, and never uploaded.
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            <button type="button" onClick={download} disabled={busy} className={ghostCls}>
              {exporting ? "Rendering" : "Save video"}
            </button>
            <button type="button" onClick={share} disabled={exporting} className={ghostCls}>
              Copy link
            </button>
          </div>
          <p role="status" aria-live="polite" className="text-[0.9rem] text-accent mt-4 min-h-[1.4em]">
            {notice}
          </p>
        </div>
        <div>
          <h2 className="font-display text-[1.3rem] font-semibold">Have us shoot the real one</h2>
          <ul className="mt-4">
            {estimate.items.map((item) => (
              <li key={item.id} className="flex justify-between gap-4 py-2 border-b border-rule text-[0.92rem]">
                <span className="text-ink/85">{item.name}</span>
                <span className="text-muted tabular-nums">{money(item.total)}</span>
              </li>
            ))}
            <li className="flex justify-between gap-4 pt-3 font-semibold">
              <span>Estimate</span>
              <span className="text-accent tabular-nums">{money(estimate.total)}</span>
            </li>
          </ul>
          <button type="button" onClick={requestReal} className={`${goldCls} mt-5`}>
            Request this quote
          </button>
        </div>
      </div>
    </div>
  );
}

function Thumb({ player, shot, mood }: { player: Player | null; shot: ShotId; mood: MoodId }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (ref.current) player?.thumbnail(ref.current, shot, mood);
  }, [player, shot, mood]);
  return (
    <canvas ref={ref} width={320} height={180} aria-hidden="true" className="block w-full h-auto rounded-sm bg-surface" />
  );
}

/** Seconds and frames at 24fps, the way an edit suite reads. */
function timecode(t: number): string {
  const s = Math.floor(t);
  const f = Math.floor((t - s) * 24);
  return `${String(s).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
}
