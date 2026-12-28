"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SERVICES } from "@/content/site";
import { SERVICE_MEDIA } from "@/content/reel";
import { Screen } from "./Screen";

/** The services as a list, with one screen that shows whichever is under the
    pointer. On a phone each row carries its own frame instead. */
export function ServiceScreen() {
  const [active, setActive] = useState(0);
  const media = SERVICE_MEDIA[SERVICES[active].href];

  return (
    <div className="grid lg:grid-cols-[1fr_1.05fr] gap-16 items-start">
      <ul>
        {SERVICES.map((s, i) => {
          const m = SERVICE_MEDIA[s.href];
          const on = i === active;
          return (
            <li key={s.href} className="border-b border-rule first:border-t">
              <Link
                href={s.href}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group flex items-center gap-5 py-5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Image
                  src={m.still}
                  alt=""
                  width={176}
                  height={176}
                  className="lg:hidden h-22 w-22 shrink-0 rounded object-cover"
                />
                <span className="block">
                  <span
                    className={`block font-display text-[1.25rem] lg:text-[1.55rem] font-semibold leading-tight tracking-[-0.015em] transition-colors group-hover:text-accent ${
                      on ? "lg:text-accent" : ""
                    }`}
                  >
                    {s.title}
                  </span>
                  {/* Every outcome stays in the page; on desktop only the active one is open. */}
                  <span
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out-expo ${
                      on ? "lg:grid-rows-[1fr] lg:opacity-100" : "lg:grid-rows-[0fr] lg:opacity-0"
                    }`}
                  >
                    <span className="overflow-hidden text-muted text-[0.94rem] leading-relaxed">
                      <span className="block pt-2 max-w-[52ch]">{s.outcome}</span>
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <figure className="hidden lg:block sticky top-28">
        <Screen media={media} />
        <figcaption className="text-muted text-[0.88rem] mt-3">{media.credit}</figcaption>
      </figure>
    </div>
  );
}
