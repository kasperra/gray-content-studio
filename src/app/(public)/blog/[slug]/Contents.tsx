"use client";

import { useEffect, useState } from "react";

/** The article's sections, with the one being read marked. */
export function Contents({ items }: { items: { id: string; label: string }[] }) {
  const [here, setHere] = useState(items[0]?.id);

  useEffect(() => {
    const heads = items.map((i) => document.getElementById(i.id)).filter((e) => e !== null);
    // The current section is the last heading above the upper third of the screen.
    const mark = () => {
      const line = window.innerHeight / 3;
      const passed = heads.filter((h) => h.getBoundingClientRect().top < line);
      setHere((passed.at(-1) ?? heads[0])?.id);
    };
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    return () => window.removeEventListener("scroll", mark);
  }, [items]);

  return (
    <ol className="grid gap-0.5 text-[0.95rem] leading-snug">
      {items.map((i) => (
        <li key={i.id}>
          <a
            href={`#${i.id}`}
            aria-current={here === i.id ? "location" : undefined}
            className="block rounded-sm py-1.5 text-muted transition-colors hover:text-ink aria-[current]:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {i.label}
          </a>
        </li>
      ))}
    </ol>
  );
}
