import { useEffect, type RefObject } from "react";

/** Spills a video's own colour onto the page: samples it into a tiny canvas a
    few times a second, which CSS then blows up and blurs. Runs only while the
    video is actually moving, plus once per seek so scrubbing relights too. */
export function useAmbient(video: RefObject<HTMLVideoElement | null>, canvas: RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const v = video.current;
    const ctx = canvas.current?.getContext("2d");
    if (!v || !ctx) return;
    let raf = 0;
    let last = 0;
    const paint = () => {
      if (v.readyState >= 2) ctx.drawImage(v, 0, 0, ctx.canvas.width, ctx.canvas.height);
    };
    const loop = (now: number) => {
      if (now - last > 80) {
        last = now;
        paint();
      }
      if (!v.paused && !v.ended) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };
    v.addEventListener("play", start);
    v.addEventListener("seeked", paint);
    v.addEventListener("loadeddata", paint);
    if (!v.paused) start();
    else paint();
    return () => {
      cancelAnimationFrame(raf);
      v.removeEventListener("play", start);
      v.removeEventListener("seeked", paint);
      v.removeEventListener("loadeddata", paint);
    };
  }, [video, canvas]);
}
