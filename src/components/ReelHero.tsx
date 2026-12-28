"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ButtonGhost, ButtonGold } from "./Buttons";
import { useAmbient } from "./useAmbient";
import { CLIP_SECONDS, REEL, REEL_SECONDS } from "@/content/reel";

const clipAt = (t: number) => Math.min(REEL.length - 1, Math.max(0, Math.floor(t / CLIP_SECONDS)));

/** The home page opens on the studio's own timeline. It plays by itself, and
    the visitor can take hold of the playhead and run the reel by hand.

    The control is a native range input stretched invisibly over the clips, so
    dragging, touch and the arrow keys all come from the browser. */
export function ReelHero() {
  const video = useRef<HTMLVideoElement>(null);
  const glow = useRef<HTMLCanvasElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  /** Where the hand wants to be. Seeks are slower than pointer events, so only
      the latest target is kept and the video catches up when it can. */
  const target = useRef<number | null>(null);
  const wantsPlay = useRef(false);
  const [clip, setClip] = useState(0);
  const [playing, setPlaying] = useState(false);

  useAmbient(video, glow);

  const show = useCallback((t: number) => {
    if (head.current) head.current.style.left = `${(t / REEL_SECONDS) * 100}%`;
    if (range.current) range.current.value = String(t);
    setClip(clipAt(t));
  }, []);

  const play = useCallback(() => {
    wantsPlay.current = true;
    // Autoplay can be refused (Low Power Mode, for one); the poster stays up.
    video.current?.play().catch(() => {});
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    let raf = 0;
    const tick = () => {
      if (target.current === null) show(v.currentTime);
      if (!v.paused) raf = requestAnimationFrame(tick);
    };
    const onPlay = () => {
      setPlaying(true);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    const onPause = () => setPlaying(false);
    const onSeeked = () => {
      const t = target.current;
      if (t !== null && Math.abs(v.currentTime - t) > 0.03) v.currentTime = t;
    };
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("seeked", onSeeked);

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) play();
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause();
      else if (wantsPlay.current && target.current === null) play();
    });
    io.observe(v);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("seeked", onSeeked);
    };
  }, [play, show]);

  const scrub = (t: number) => {
    const v = video.current;
    if (!v) return;
    v.pause();
    target.current = t;
    show(t);
    if (!v.seeking) v.currentTime = t;
  };

  const release = () => {
    if (target.current === null) return;
    target.current = null;
    if (wantsPlay.current) play();
  };

  const toggle = () => {
    if (playing) {
      wantsPlay.current = false;
      video.current?.pause();
    } else play();
  };

  const now = REEL[clip];

  return (
    <section className="relative isolate overflow-clip pt-26 sm:pt-30 pb-14 lg:pb-16">
      <canvas
        ref={glow}
        width={48}
        height={20}
        aria-hidden="true"
        className="absolute -inset-x-[10%] -top-[10%] -z-10 h-[115%] w-[120%] opacity-50 blur-[70px] saturate-150 [mask-image:linear-gradient(to_bottom,black_45%,transparent)]"
      />
      <div className="w-[min(1200px,92vw)] mx-auto">
        <h1 className="font-display font-semibold leading-[0.98] tracking-[-0.035em] text-[clamp(2.75rem,8.6vw,7.1rem)]">
          <span className="block">Stories that move.</span>
          <span className="block">Brands that stick.</span>
        </h1>

        <div className="grid lg:grid-cols-[minmax(0,2.15fr)_minmax(0,1fr)] gap-x-10 gap-y-7 mt-7 lg:mt-9 items-end">
          <div className="relative overflow-hidden rounded-md bg-black shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)]">
            <video
              ref={video}
              poster="/img/reel/poster.jpg"
              muted
              loop
              playsInline
              preload="auto"
              aria-label="Silent reel of recent client films"
              className="block w-full aspect-[1280/536] object-cover"
            >
              <source src="/video/reel-sm.mp4" type="video/mp4" media="(max-width: 767px)" />
              <source src="/video/reel.mp4" type="video/mp4" />
            </video>
          </div>

          <div className="order-last lg:order-none">
            <p className="text-ink/80 text-[1.02rem] leading-relaxed max-w-[44ch]">
              Gray Content Studio turns raw footage into cinematic campaigns for Fortune 500
              boardrooms, national political stages, and brands that demand to be watched.
            </p>
            <div className="flex items-center gap-4 flex-wrap mt-6">
              <ButtonGold href="/#contact">Get a Quote</ButtonGold>
              <ButtonGhost href="/work">See the work</ButtonGhost>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-3 text-[0.92rem]">
              <button
                type="button"
                onClick={toggle}
                aria-label={playing ? "Pause the reel" : "Play the reel"}
                className="grid h-11 w-11 -ml-2 shrink-0 place-items-center rounded-full text-ink hover:text-accent transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
                  {playing ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M3.5 1.8v12.4L14 8z" />}
                </svg>
              </button>
              <p className="min-w-0 truncate">
                <Link
                  href={`/work/${now.slug}`}
                  className="font-semibold underline decoration-ink/30 underline-offset-4 hover:text-accent hover:decoration-accent transition-colors"
                >
                  {now.client}
                </Link>
                <span className="text-ink/70 ml-3">{now.what}</span>
              </p>
              <p className="hidden sm:block ml-auto text-ink/70">Drag the playhead</p>
            </div>

            <div className="relative">
              <input
                ref={range}
                type="range"
                min={0}
                max={REEL_SECONDS - 0.05}
                step={0.04}
                defaultValue={0}
                aria-label="Scrub through the reel"
                aria-valuetext={`${now.client}, ${now.what}`}
                onChange={(e) => scrub(Number(e.target.value))}
                onPointerUp={release}
                onPointerCancel={release}
                onKeyUp={release}
                onBlur={release}
                className="reel-range peer absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
              />
              <div className="grid grid-cols-8 gap-[3px] rounded-md peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent">
                {REEL.map((c, i) => (
                  <div key={i} className="min-w-0">
                    {/* eslint-disable-next-line @next/next/no-img-element -- 10KB frames, already sized */}
                    <img
                      src={`/img/reel/clip-${i}.jpg`}
                      alt=""
                      width={400}
                      height={168}
                      draggable={false}
                      className={`block h-13 sm:h-16 w-full object-cover rounded-[3px] transition-opacity duration-300 ${
                        i === clip ? "opacity-100" : "opacity-45"
                      }`}
                    />
                  </div>
                ))}
              </div>
              <div
                ref={head}
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -bottom-2 left-0 z-10 w-0.5 -translate-x-1/2 bg-accent before:absolute before:-top-1 before:left-1/2 before:h-3 before:w-3 before:-translate-x-1/2 before:rounded-[3px] before:bg-accent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
