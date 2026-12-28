"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PROCESS_STEPS } from "@/content/site";

const CLIP = "/video/process-shot.mp4";
const DIR = "/img/process";

const layer = (on: boolean) =>
  `absolute inset-0 transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0 pointer-events-none"}`;

/** The production process told on a single shot. The frame stays put while the
    steps scroll past it, and each step does its work to the picture. */
export function OneShot() {
  const [step, setStep] = useState(0);
  const [grade, setGrade] = useState(50);
  const steps = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = steps.current?.children;
    if (!items) return;
    // A hairline across the lower-middle of the window: whichever step crosses it is on.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-62% 0px -37% 0px" }
    );
    Array.from(items).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)] gap-x-12">
      <div className="sticky top-19 before:absolute before:inset-x-0 before:bottom-full before:h-19 before:bg-bg lg:before:hidden lg:top-[calc(50svh-150px)] z-10 self-start bg-bg pb-4 lg:pb-0 pt-2 lg:pt-0">
        <div className="relative aspect-[1280/536] overflow-hidden rounded-md bg-surface">
          {/* 1. Discovery: nothing shot, only a question. */}
          <div className={`${layer(step === 0)} grid place-items-center bg-surface p-6`}>
            <Guides />
            <p className="font-display font-semibold text-center leading-tight tracking-[-0.02em] text-[clamp(1.1rem,2.6vw,2.2rem)] max-w-[18ch]">
              No picture yet. Who is this for?
            </p>
          </div>
          <Stage src="blocking" on={step === 1} alt="The shot roughed out as flat blocks of light and dark" />
          <Stage src="sketch" on={step === 2} alt="The shot as a storyboard drawing: a man playing guitar on a dock" />
          <div className={layer(step === 3 || step === 4)}>
            <Image src={`${DIR}/flat.jpg`} alt="The shot as it leaves the camera, flat and grey" fill sizes="(max-width: 1024px) 92vw, 60vw" className="object-cover" />
            {step === 3 && <Guides rec />}
          </div>
          {/* 5. Editing: the visitor holds the grade. */}
          <div className={layer(step === 4)}>
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - grade}% 0 0)` }}>
              <Image src={`${DIR}/graded.jpg`} alt="The same shot after color grading" fill sizes="(max-width: 1024px) 92vw, 60vw" className="object-cover" />
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={grade}
              disabled={step !== 4}
              onChange={(e) => setGrade(Number(e.target.value))}
              aria-label="Drag the color grade across the shot"
              className="reel-range peer absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
            />
            <span
              aria-hidden="true"
              style={{ left: `${grade}%` }}
              className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-accent peer-focus-visible:w-1"
            >
              <span className="absolute top-1/2 left-1/2 grid h-10 w-10 -translate-1/2 place-items-center rounded-full bg-accent text-bg">
                <svg viewBox="0 0 20 12" width="20" height="12" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 1 1 6l5 5M14 1l5 5-5 5" />
                </svg>
              </span>
            </span>
          </div>
          {/* 6. Delivery: one master, every crop marked on it. */}
          <div className={layer(step === 5)}>
            <Image src={`${DIR}/graded.jpg`} alt="" fill sizes="(max-width: 1024px) 92vw, 60vw" className="object-cover brightness-50" />
            {[
              { r: "16/9", l: "16:9" },
              { r: "1/1", l: "1:1" },
              { r: "9/16", l: "9:16" },
            ].map((c) => (
              <span
                key={c.l}
                style={{ aspectRatio: c.r }}
                className="absolute inset-y-3 left-[33%] -translate-x-1/2 max-w-full rounded-[2px] border-2 border-accent"
              >
                <span className="absolute right-1.5 bottom-1 text-[0.8rem] font-semibold text-accent [text-shadow:0_1px_4px_black]">{c.l}</span>
              </span>
            ))}
          </div>
          {/* 7. Distribution: the same shot, out in the world. */}
          <div className={`${layer(step === 6)} flex items-center justify-center gap-[3%] bg-bg p-[3%]`}>
            {step === 6 && (
              <>
                <Playing className="aspect-video w-[50%]" position="33% 50%" />
                <Playing className="aspect-square w-[24%]" position="26% 50%" />
                <Playing className="aspect-9/16 h-full" position="27% 50%" />
              </>
            )}
          </div>
        </div>
        <p className="text-muted text-[0.84rem] mt-3">
          One shot from our Dominion Energy film. The early stages are recreated from it for illustration.
        </p>
      </div>

      <ol ref={steps} className="pt-[6svh] lg:pt-0">
        {PROCESS_STEPS.map((s, i) => (
          <li
            key={s.title}
            data-step={i}
            className={`flex min-h-[46svh] lg:min-h-[78svh] flex-col justify-center transition-opacity duration-500 ${
              i === step ? "opacity-100" : "opacity-55"
            }`}
          >
            <h2 className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em]">
              <span className={`tabular-nums mr-3 transition-colors ${i === step ? "text-accent" : "text-muted"}`}>{i + 1}</span>
              {s.title}
            </h2>
            <p className="text-ink/80 text-[1.02rem] mt-3 leading-relaxed max-w-[42ch]">{s.text}</p>
            {i === 4 && <p className="text-accent text-[0.94rem] mt-3">Drag across the frame to grade it yourself.</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Stage({ src, on, alt }: { src: string; on: boolean; alt: string }) {
  return (
    <div className={layer(on)}>
      <Image src={`${DIR}/${src}.jpg`} alt={alt} fill sizes="(max-width: 1024px) 92vw, 60vw" className="object-cover" />
    </div>
  );
}

/** Framing guides: thirds, and a record light when the camera is running. */
function Guides({ rec = false }: { rec?: boolean }) {
  return (
    <span aria-hidden="true" className="absolute inset-0">
      <span className="absolute inset-y-0 left-1/3 right-1/3 border-x border-ink/20" />
      <span className="absolute inset-x-0 top-1/3 bottom-1/3 border-y border-ink/20" />
      {rec && <span className="absolute top-4 right-4 h-3 w-3 rounded-full bg-[#e5484d]" />}
    </span>
  );
}

function Playing({ className, position }: { className: string; position: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ref.current?.play().catch(() => {});
  }, []);
  return (
    <video
      ref={ref}
      src={CLIP}
      poster={`${DIR}/graded.jpg`}
      muted
      loop
      playsInline
      aria-hidden="true"
      style={{ objectPosition: position }}
      className={`rounded-[4px] object-cover ${className}`}
    />
  );
}
