"use client";

import { useEffect, useRef } from "react";

/** A silent clip laid over a card's still. It plays while the surrounding link
    is hovered or focused; on touch screens, while the card is on stage. Nothing
    downloads until then. */
export function FilmPreview({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    const link = v?.closest("a");
    if (!v || !link) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const on = () => {
      v.play().then(() => (v.style.opacity = "1"), () => {});
    };
    const off = () => {
      v.style.opacity = "0";
      v.pause();
    };

    if (window.matchMedia("(hover: none)").matches) {
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? on() : off()), {
        rootMargin: "-30% 0px -30% 0px",
      });
      io.observe(link);
      return () => io.disconnect();
    }
    link.addEventListener("pointerenter", on);
    link.addEventListener("pointerleave", off);
    link.addEventListener("focus", on);
    link.addEventListener("blur", off);
    return () => {
      link.removeEventListener("pointerenter", on);
      link.removeEventListener("pointerleave", off);
      link.removeEventListener("focus", on);
      link.removeEventListener("blur", off);
    };
  }, [src]);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500"
    />
  );
}
