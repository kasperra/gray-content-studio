import type { Metadata } from "next";
import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CASE_STUDIES, getCaseStudy, type CaseStudy } from "@/content/case-studies";
import { FILMS, VERTICAL_FILMS } from "@/content/reel";
import { CaseFilm } from "@/components/CaseFilm";
import { Container, WorkCard } from "@/components/sections";
import { Eyebrow, ButtonGold } from "@/components/Buttons";
import { Reveal } from "@/components/Reveal";
import { getLandingPage } from "@/content/pages";
import { landingHref } from "@/content/landing";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

/* Three sibling case studies for the "More work" rail.

   Every case study used to be a leaf: its only inbound link was the /work grid,
   so the thinner ones (ccwa, teddy) sat at a single internal link and Search
   Console left them crawled-but-not-indexed. Walking the array from the current
   entry — same category first, then straight on round the ring — gives each of
   the fifteen several inbound links from its siblings, and is deterministic, so
   the static HTML stays stable between builds. */
function relatedCaseStudies(slug: string) {
  const here = CASE_STUDIES.findIndex((c) => c.slug === slug);
  if (here < 0) return [];
  const ring = Array.from(
    { length: CASE_STUDIES.length - 1 },
    (_, n) => CASE_STUDIES[(here + 1 + n) % CASE_STUDIES.length],
  );
  const category = CASE_STUDIES[here].category;
  const sameCategory = ring.filter((c) => c.category === category);
  const rest = ring.filter((c) => c.category !== category);
  return [...sameCategory, ...rest].slice(0, 3);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const cs = getCaseStudy((await params).slug);
  if (!cs) return {};
  return {
    title: `${cs.client} — Case Study`,
    description: cs.summary,
    openGraph: cs.image ? { images: [cs.image] } : undefined,
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const cs = getCaseStudy((await params).slug);
  if (!cs) notFound();

  const related = relatedCaseStudies(cs.slug);

  const videoSrc = FILMS.has(cs.slug) ? `/video/${cs.slug}.mp4` : null;

  /* The service pages behind this work. A dead slug resolves to undefined
     and is filtered out rather than throwing, so content/landing.test.ts
     is what actually catches one. */
  const services = (cs.services ?? [])
    .map((slug) => getLandingPage("service", slug))
    .filter((p): p is NonNullable<ReturnType<typeof getLandingPage>> => Boolean(p));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${cs.client}: ${cs.title}`,
    description: cs.summary,
    author: { "@type": "Organization", name: "Gray Content Studio" },
    ...(cs.image ? { image: cs.image } : {}),
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* A project with a finished film opens on the film. The rest open on
          their still. Either way the frame clicked in the grid lands here. */}
      {videoSrc ? (
        <section className="pt-32 pb-20 overflow-clip">
          <Container
            className={
              VERTICAL_FILMS.has(cs.slug) ? "grid lg:grid-cols-[1.4fr_1fr] gap-x-14 gap-y-10 items-center" : "grid gap-10"
            }
          >
            <div>
              <CaseHeading cs={cs} />
            </div>
            <div>
              <ViewTransition name={`film-${cs.slug}`} share="film" default="none">
                <CaseFilm
                  src={videoSrc}
                  poster={cs.image}
                  title={`${cs.client}: ${cs.title}`}
                  vertical={VERTICAL_FILMS.has(cs.slug)}
                />
              </ViewTransition>
            </div>
          </Container>
        </section>
      ) : (
        <section className="relative isolate flex min-h-[92svh] items-end pt-44 pb-16 mb-16 overflow-hidden">
          {cs.image && (
            <>
              <ViewTransition name={`film-${cs.slug}`} share="film" default="none">
                <div className="absolute inset-0 -z-20">
                  <Image src={cs.image} alt="" fill priority sizes="100vw" className="object-cover object-[50%_15%]" />
                </div>
              </ViewTransition>
              <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(11,11,12,0.55),rgba(11,11,12,0.25)_35%,rgba(11,11,12,0.86)_78%,var(--color-bg)_100%)]" />
            </>
          )}
          <Container>
            <CaseHeading cs={cs} />
          </Container>
        </section>
      )}

      <section className="pb-24">
        <Container className="grid lg:grid-cols-[1.4fr_1fr] gap-14">
          <div className="space-y-12">
            <Reveal>
              <h2 className="font-display text-[1.6rem] font-semibold">The Challenge</h2>
              <p className="text-ink/85 mt-3 leading-relaxed">{cs.challenge}</p>
            </Reveal>
            <Reveal>
              <h2 className="font-display text-[1.6rem] font-semibold">The Solution</h2>
              <p className="text-ink/85 mt-3 leading-relaxed">{cs.solution}</p>
            </Reveal>
            {cs.gallery.length > 0 && (
              <Reveal>
                <h2 className="font-display text-[1.6rem] font-semibold">Gallery</h2>
                <div className="grid sm:grid-cols-2 gap-4 mt-4">
                  {cs.gallery.map((src) => (
                    <div key={src} className="relative aspect-video rounded-md overflow-hidden">
                      <Image src={src} alt={`${cs.client} project imagery`} fill sizes="(max-width:640px) 92vw, 40vw" className="object-cover" />
                    </div>
                  ))}
                </div>
              </Reveal>
            )}
          </div>

          <aside className="space-y-8 lg:pt-2">
            <Reveal className="bg-surface border border-rule rounded-lg p-7">
              <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-accent">Deliverables</h2>
              <ul className="mt-4 space-y-2.5">
                {cs.deliverables.map((d) => (
                  <li key={d} className="flex gap-2.5 text-[0.92rem] text-ink/85">
                    <span className="text-accent shrink-0">—</span>
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="bg-surface border border-rule rounded-lg p-7">
              <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-accent">Results</h2>
              <ul className="mt-4 space-y-2.5">
                {cs.results.map((r) => (
                  <li key={r} className="flex gap-2.5 text-[0.92rem] text-ink/85">
                    <span className="text-accent shrink-0">✓</span>
                    {r}
                  </li>
                ))}
              </ul>
            </Reveal>
            {services.length > 0 && (
              <Reveal className="bg-surface border border-rule rounded-lg p-7">
                <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-accent">
                  Services behind this
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {services.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={landingHref(p)}
                        className="flex gap-2.5 text-[0.92rem] text-ink/85 hover:text-accent transition-colors"
                      >
                        <span className="text-accent shrink-0" aria-hidden="true">
                          →
                        </span>
                        {p.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
            <Reveal className="bg-accent-soft border border-accent/40 rounded-lg p-7 text-center">
              <p className="font-display text-[1.2rem] font-semibold">Want results like this?</p>
              <ButtonGold href="/#contact" className="mt-5">Start a Project</ButtonGold>
            </Reveal>
          </aside>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="py-20 border-t border-rule">
          <Container>
            <Reveal>
              <Eyebrow>More Work</Eyebrow>
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {related.map((r, i) => (
                <WorkCard key={r.slug} cs={r} delay={i * 0.08} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="py-10 border-t border-rule">
        <Container className="flex justify-between items-center">
          <Link href="/work" className="text-muted text-[0.9rem] hover:text-ink transition-colors">
            ← All case studies
          </Link>
          <span className="flex flex-wrap gap-x-6 gap-y-2 justify-end">
            <Link href="/services" className="text-muted text-[0.9rem] hover:text-ink transition-colors">
              All services →
            </Link>
            <Link href="/industries" className="text-muted text-[0.9rem] hover:text-ink transition-colors">
              Video for your industry →
            </Link>
          </span>
        </Container>
      </section>
    </article>
  );
}

function CaseHeading({ cs }: { cs: CaseStudy }) {
  return (
    <>
      <h1 className="font-display font-semibold leading-[1.02] tracking-[-0.03em] text-[clamp(2.4rem,6vw,4.8rem)] max-w-[18ch]">
        {cs.title}
      </h1>
      <p className="text-[1.1rem] mt-5">
        <span className="font-semibold text-accent">{cs.client}</span>
        <span className="text-ink/75 ml-4">
          {cs.categoryLabel}, {cs.year}
        </span>
      </p>
    </>
  );
}
