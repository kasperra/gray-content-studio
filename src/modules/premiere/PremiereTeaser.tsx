"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Player, PlayerState } from "./player";
import { BRAND_MAX, DEFAULT_FILM, FORMATS, cleanText, encodeFilm, type Film } from "./premiere";

const SCOPE = FORMATS.find((f) => f.id === "scope")!;

/** Premiere on the home page: type a name, watch it land on the title card,
    press play. The renderer is only fetched once the section is close, so it
    costs a visitor who never scrolls here nothing. */
export function PremiereTeaser() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [player, setPlayer] = useState<Player | null>(null);
  const [state, setState] = useState<PlayerState>("idle");
  const [brand, setBrand] = useState("");
  const [notice, setNotice] = useState("");
  const film: Film = { ...DEFAULT_FILM, format: "scope", brand };

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let p: Player | null = null;
    let gone = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        import("./player")
          .then(({ Player }) => {
            if (gone) return;
            p = new Player(
              el,
              { ...DEFAULT_FILM, format: "scope" },
              { onTime: () => {}, onState: setState, onError: setNotice },
              false
            );
            setPlayer(p);
          })
          .catch(() => setNotice("This needs WebGL, which your browser has switched off or doesn't support."));
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => {
      gone = true;
      io.disconnect();
      p?.dispose();
    };
  }, []);

  useEffect(() => {
    player?.setFilm({ ...DEFAULT_FILM, format: "scope", brand });
  }, [player, brand]);

  const busy = state === "playing" || state === "loading";

  const toggle = () => {
    setNotice("");
    if (!player) return;
    if (busy) player.stop();
    else
      player.play().catch(() => {
        player.stop();
        setNotice("Your browser couldn't start the sound. Try pressing play again.");
      });
  };

  return (
    <div>
      <div className="overflow-hidden rounded-md bg-black shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)]">
        <canvas
          ref={canvas}
          width={SCOPE.w}
          height={SCOPE.h}
          role="img"
          aria-label={`Trailer for ${brand.trim() || "your company"}`}
          className="block w-full h-auto"
        />
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          toggle();
        }}
        className="flex flex-col sm:flex-row gap-3 mt-6"
      >
        <label htmlFor="teaser-brand" className="sr-only">
          Your company name
        </label>
        <input
          id="teaser-brand"
          value={brand}
          maxLength={BRAND_MAX}
          autoComplete="organization"
          placeholder="Type your company name"
          onChange={(e) => setBrand(cleanText(e.target.value, BRAND_MAX))}
          className="flex-1 min-w-0 font-body text-[1.05rem] text-ink bg-bg/70 border border-ink/25 rounded-full px-6 py-3 placeholder:text-ink/60 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-colors"
        />
        <button
          type="submit"
          disabled={!player}
          className="rounded-full bg-accent text-bg border border-accent font-semibold uppercase text-[0.88rem] tracking-[0.08em] px-8 py-3 min-w-44 transition-colors hover:bg-transparent hover:text-accent cursor-pointer disabled:opacity-60 disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          {state === "playing" ? "Stop" : state === "loading" ? "Scoring" : "Play trailer"}
        </button>
      </form>
      <p className="mt-4 text-[0.94rem] text-ink/75">
        <Link
          href={`/premiere#${encodeFilm(film)}`}
          className="font-semibold text-accent hover:underline underline-offset-4"
        >
          Choose the shots, change the mood, save the video
        </Link>
      </p>
      <p role="status" aria-live="polite" className="text-[0.9rem] text-accent mt-2 empty:hidden">
        {notice}
      </p>
    </div>
  );
}
