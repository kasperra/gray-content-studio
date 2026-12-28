"use client";

import { useRef } from "react";
import { useAmbient } from "./useAmbient";

/** The finished film, lit by its own picture. */
export function CaseFilm({
  src,
  poster,
  title,
  vertical = false,
}: {
  src: string;
  poster?: string;
  title: string;
  vertical?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const glow = useRef<HTMLCanvasElement>(null);
  useAmbient(video, glow);

  return (
    <div className={`relative isolate ${vertical ? "max-w-[min(100%,46svh)] lg:ml-auto" : "max-w-[min(100%,calc(78svh*16/9))]"}`}>
      <canvas
        ref={glow}
        width={32}
        height={18}
        aria-hidden="true"
        className="absolute -inset-[7%] -z-10 h-[114%] w-[114%] opacity-60 blur-[60px] saturate-150"
      />
      <video
        ref={video}
        controls
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={title}
        className={`block w-full rounded-md bg-black ${vertical ? "aspect-9/16" : "aspect-video"} object-cover`}
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}
