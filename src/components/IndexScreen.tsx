"use client";

import Link from "next/link";
import { useState } from "react";
import type { Media } from "@/content/reel";
import { Screen } from "./Screen";

export type IndexGroup = {
  title?: string;
  note?: string;
  items: { href: string; title: string; text: string; aside?: string; media: Media }[];
};

/** A long list of pages beside one screen, which shows our footage for
    whichever row is under the pointer or holds focus. */
export function IndexScreen({ groups }: { groups: IndexGroup[] }) {
  const [media, setMedia] = useState(groups[0].items[0].media);
  return (
    <div className="grid lg:grid-cols-[1.35fr_1fr] gap-x-16 items-start">
      <div className="space-y-20">
        {groups.map((g, i) => {
          const Title = g.title ? "h3" : "h2";
          return (
            <section key={g.title ?? i}>
              {g.title && (
                <>
                  <h2 className="font-display text-[clamp(1.7rem,3.2vw,2.4rem)] font-semibold tracking-[-0.02em]">
                    {g.title}
                  </h2>
                  <p className="text-muted text-[1rem] max-w-136 mt-2 mb-7 leading-relaxed">{g.note}</p>
                </>
              )}
              <ul className="border-t border-rule">
                {g.items.map((item) => (
                  <li key={item.href} className="border-b border-rule">
                    <Link
                      href={item.href}
                      onPointerEnter={() => setMedia(item.media)}
                      onFocus={() => setMedia(item.media)}
                      className="group grid sm:grid-cols-[1fr_auto] gap-x-8 gap-y-1 py-6 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <Title className="font-display text-[1.3rem] font-semibold leading-tight tracking-[-0.01em] transition-colors group-hover:text-accent">
                        {item.title}
                      </Title>
                      {item.aside && (
                        <span className="text-accent text-[0.98rem] tabular-nums sm:text-right">{item.aside}</span>
                      )}
                      <p className="text-muted text-[0.95rem] leading-relaxed mt-1 max-w-[62ch] sm:col-start-1">
                        {item.text}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <figure className="hidden lg:block sticky top-28">
        <Screen key={media.still} media={media} glow className="aspect-4/5 max-h-[calc(100svh-11rem)] w-full" sizes="40vw" />
        <figcaption className="relative text-muted text-[0.88rem] mt-3">{media.credit}</figcaption>
      </figure>
    </div>
  );
}
