"use client";

import Link from "next/link";
import { useState } from "react";
import { FAQS } from "@/content/site";

const CATEGORIES = [...new Set(FAQS.map((f) => f.category))];
const slug = (c: string) => c.toLowerCase().replace(/\W+/g, "-");

/** The matched word, lit up where it appears. */
function Lit({ text, q }: { text: string; q: string }) {
  if (!q) return text;
  const out: React.ReactNode[] = [];
  const hay = text.toLowerCase();
  let at = 0;
  for (let i = hay.indexOf(q); i !== -1; i = hay.indexOf(q, at)) {
    out.push(text.slice(at, i), <mark key={i} className="rounded-xs bg-accent text-bg">{text.slice(i, i + q.length)}</mark>);
    at = i + q.length;
  }
  return [...out, text.slice(at)];
}

export function FaqList() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const visible = FAQS.filter((f) => !q || `${f.q}\n${f.a}\n${f.category}`.toLowerCase().includes(q));

  return (
    <div className="grid lg:grid-cols-[1fr_2.4fr] gap-x-16 gap-y-12 items-start">
      <div className="lg:sticky lg:top-28">
        <label htmlFor="faq-search" className="block text-[0.98rem]">
          Search the answers
        </label>
        <input
          id="faq-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try revisions or travel"
          className="mt-2.5 w-full font-body text-base text-ink bg-surface border border-rule rounded-md px-4 py-3.5 placeholder:text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-colors"
        />
        <p role="status" className="text-muted text-[0.92rem] mt-3 min-h-[1.5em]">
          {q && `${visible.length} of ${FAQS.length} answers`}
        </p>
        {!q && (
          <nav aria-label="Question topics" className="mt-3 flex flex-wrap gap-x-6 lg:grid">
            {CATEGORIES.map((c) => (
              <a
                key={c}
                href={`#${slug(c)}`}
                className="py-1.5 text-[1rem] text-muted transition-colors hover:text-accent rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {c}
              </a>
            ))}
          </nav>
        )}
      </div>

      <div className="grid gap-16">
        {visible.length === 0 && (
          <p className="text-muted text-[1.05rem]">
            Nothing matches that. Try a different word, or{" "}
            <Link href="/#contact" className="text-accent underline underline-offset-4">
              ask us directly
            </Link>
            .
          </p>
        )}
        {CATEGORIES.filter((c) => visible.some((f) => f.category === c)).map((c) => (
          <section key={c} id={slug(c)} className="scroll-mt-28">
            <h2 className="font-display text-[clamp(1.7rem,3.2vw,2.4rem)] font-semibold tracking-[-0.02em] mb-5">{c}</h2>
            <div className="border-t border-rule">
              {visible
                .filter((f) => f.category === c)
                .map((f) => (
                  /* Remounted when a search starts or ends, so matches open
                     themselves and the visitor can still close them. */
                  <details key={`${f.q}${q ? " open" : ""}`} open={q ? true : undefined} className="group border-b border-rule">
                    <summary className="flex items-start justify-between gap-6 cursor-pointer list-none py-5 rounded-sm transition-colors hover:text-accent [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                      <h3 className="font-display text-[1.22rem] font-semibold leading-snug tracking-[-0.01em]">
                        <Lit text={f.q} q={q} />
                      </h3>
                      <svg viewBox="0 0 14 14" width="14" height="14" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="mt-2 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45">
                        <path d="M7 0v14M0 7h14" />
                      </svg>
                    </summary>
                    <p className="pb-7 pr-10 text-muted text-[1.02rem] leading-relaxed max-w-[68ch]">
                      <Lit text={f.a} q={q} />
                    </p>
                  </details>
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
