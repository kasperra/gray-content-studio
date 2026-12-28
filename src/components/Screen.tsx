"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Media } from "@/content/reel";
import { useAmbient } from "./useAmbient";

/** One of our frames, moving where the shot has film. Plays silently while on
    screen; holds on the still for reduced motion or if the clip won't load. */
export function Screen({
  media,
  glow = false,
  priority = false,
  sizes = "(max-width: 1024px) 92vw, 50vw",
  className = "aspect-4/3",
}: {
  media: Media;
  /** Let the picture light the page around it. */
  glow?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useAmbient(video, canvas);

  useEffect(() => {
    const v = video.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [media.video]);

  return (
    <div className="relative isolate">
      {glow && (
        <canvas
          ref={canvas}
          width={32}
          height={24}
          aria-hidden="true"
          className="absolute -inset-[8%] -z-10 h-[116%] w-[116%] opacity-45 blur-[60px] saturate-150"
        />
      )}
      <div className={`relative overflow-hidden rounded-md bg-surface ${className}`}>
        <Image key={media.still} src={media.still} alt="" fill sizes={sizes} priority={priority} className="object-cover" />
        {media.video && (
          <video
            key={media.video}
            ref={video}
            src={media.video}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
      </div>
    </div>
  );
}
