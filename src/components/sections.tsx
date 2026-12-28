import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { Eyebrow, SectionTitle } from "./Buttons";
import { FilmPreview } from "./FilmPreview";
import { CLIENTS, FOUNDER } from "@/content/site";
import { FILMS } from "@/content/reel";
import type { CaseStudy } from "@/content/case-studies";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`w-[min(1200px,92vw)] mx-auto ${className}`}>{children}</div>;
}

/** Auto-scrolling trusted-by marquee (pauses on hover). */
export function TrustedBy() {
  const marks = [...CLIENTS, ...CLIENTS]; // duplicated for seamless loop
  return (
    <section aria-label="Clients we have worked with" className="py-12 border-y border-rule">
      <h2 className="sr-only">Trusted by</h2>
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] group">
        <div className="flex items-center gap-[4.5rem] w-max animate-marquee group-hover:[animation-play-state:paused]">
          {marks.map((c, i) => (
            <Image
              key={i}
              src={c.logo}
              alt={i >= CLIENTS.length ? "" : `${c.name} logo`}
              aria-hidden={i >= CLIENTS.length}
              width={240}
              height={120}
              /* Flattened to one white: in grey, dark brand colours all but vanish. */
              className="h-9 w-auto shrink-0 brightness-0 invert opacity-80 hover:opacity-100 transition-opacity"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/** A project, shown as its frame. Ones with a finished film play it on hover. */
export function WorkCard({
  cs,
  delay = 0,
  className = "",
  sizes = "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw",
  heightCls = "aspect-16/10",
}: {
  cs: CaseStudy;
  delay?: number;
  className?: string;
  sizes?: string;
  /** Mosaic rows pass a fixed height so unequal widths still line up. */
  heightCls?: string;
}) {
  const film = FILMS.has(cs.slug);
  return (
    <Reveal delay={delay} className={className}>
      <Link
        href={`/work/${cs.slug}`}
        className="group block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <ViewTransition name={`film-${cs.slug}`} share="film" default="none">
          <div className={`relative overflow-hidden rounded-md bg-surface ${heightCls}`}>
            {cs.image && (
              <Image
                src={cs.image}
                alt={`${cs.client}: ${cs.title}`}
                fill
                sizes={sizes}
                className="object-cover object-[50%_30%] transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
              />
            )}
            {film && <FilmPreview src={`/video/preview/${cs.slug}.mp4`} />}
          </div>
        </ViewTransition>
        <div className="flex items-baseline justify-between gap-4 mt-4">
          <h3 className="font-display text-[1.25rem] font-semibold tracking-[-0.01em] leading-tight transition-colors group-hover:text-accent">
            {cs.client}
          </h3>
          <span className="shrink-0 text-muted text-[0.86rem]">
            {cs.categoryLabel}
            {film && ", film"}
          </span>
        </div>
        <p className="text-muted text-[0.94rem] mt-1">{cs.title}</p>
      </Link>
    </Reveal>
  );
}

/** Alternating wide and narrow pairs, the way a contact sheet gets marked up. */
export function WorkMosaic({ items }: { items: CaseStudy[] }) {
  return (
    <div className="grid lg:grid-cols-12 gap-x-6 gap-y-14">
      {items.map((cs, i) => {
        const last = i === items.length - 1 && i % 2 === 0;
        const wide = i % 4 === 0 || i % 4 === 3;
        return (
          <WorkCard
            key={cs.slug}
            cs={cs}
            delay={i % 2 ? 0.12 : 0}
            className={last ? "lg:col-span-12" : wide ? "lg:col-span-7" : "lg:col-span-5"}
            heightCls="aspect-16/10 lg:aspect-auto lg:h-[clamp(300px,30vw,400px)]"
            sizes={last ? "92vw" : "(max-width: 1024px) 92vw, 56vw"}
          />
        );
      })}
    </div>
  );
}

export function MeetFounder() {
  return (
    <div className="grid lg:grid-cols-[0.85fr_1fr] gap-10 lg:gap-16 items-center">
      <Reveal>
        <div className="relative aspect-4/5 overflow-hidden rounded-lg bg-surface">
          <Image
            src={FOUNDER.image}
            alt={FOUNDER.alt}
            fill
            sizes="(max-width: 1024px) 92vw, 40vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/45 to-transparent" />
        </div>
      </Reveal>

      <Reveal delay={0.12}>
        <p className="font-display text-[1.6rem] font-semibold">{FOUNDER.name}</p>
        <p className="text-accent text-[0.78rem] font-semibold uppercase tracking-[0.24em] mt-1.5">
          {FOUNDER.role}
        </p>
        <div className="mt-6 space-y-4">
          {FOUNDER.bio.map((para) => (
            <p key={para} className="text-muted text-[1rem] leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      </Reveal>
    </div>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lede,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
}) {
  return (
    <Reveal className="mb-14">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <SectionTitle>{title}</SectionTitle>
      {lede && <p className="text-muted text-[1.06rem] max-w-136 mt-4">{lede}</p>}
    </Reveal>
  );
}
