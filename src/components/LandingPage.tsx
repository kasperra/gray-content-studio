import Link from "next/link";
import type { Metadata } from "next";
import {
  LANDING_HUB_LABEL,
  landingHref,
  landingHubHref,
  type LandingPage as LandingPageData,
} from "@/content/landing";
import { findLandingPage } from "@/content/pages";
import { CASE_STUDIES } from "@/content/case-studies";
import { BLOG_POSTS, getIndustry } from "@/content/site";
import { findService } from "@/modules/pricing/data";
import { LEGAL } from "@/content/legal";
import { SITE_URL as SITE } from "@/lib/site";
import { Container, WorkCard } from "@/components/sections";
import { ButtonGold, SectionTitle, TextLink } from "@/components/Buttons";
import { PageHero } from "@/components/PageHero";
import { RatePicker } from "@/components/RatePicker";
import { pageMedia } from "@/content/page-media";
import { Reveal } from "@/components/Reveal";

/* ============================================================
   ONE LAYOUT FOR EVERY MONEY PAGE

   /services/<slug>, /for/<slug> and /locations/<slug> all render
   through this component, the way every seasonal campaign renders
   through CampaignPage.tsx. Every page sharing one layout
   means a structural improvement — a schema fix, a new internal
   link block, a better answer treatment — lands on all of them at
   once instead of page by page.

   The page order is deliberate and is the AEO part:

     1. H1 and lede
     2. THE ANSWER — the page's target question as an <h2>, then a
        40–70 word extractable answer, then the hard facts as a
        definition list. An assistant or a snippet reads the top of
        a page; burying the answer under three scroll-lengths of
        brand copy is how a page with the right information loses
        to a worse one that leads with it.
     3. Depth — sections, deliverables, real prices, process
     4. Proof — case studies
     5. FAQs, which emit their own FAQPage
     6. The internal link mesh, then the CTA

   Prices come from the rate card by id rather than being written
   into the copy, so a page can never advertise a number the
   calculator disagrees with.
   ============================================================ */

/** Shared metadata builder — every landing route calls this so the
    canonical, OG and Twitter tags are identical in shape across all
    three families. */
export function landingMetadata(page: LandingPageData): Metadata {
  const url = `${SITE}${landingHref(page)}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: landingHref(page) },
    openGraph: {
      type: "article",
      title: `${page.title} — Gray Content Studio`,
      description: page.description,
      url,
    },
    twitter: { card: "summary_large_image" },
  };
}

function jsonLdFor(page: LandingPageData) {
  const path = landingHref(page);
  const url = `${SITE}${path}`;
  const hub = landingHubHref(page.kind);

  const priceNumber = page.priceFrom?.replace(/[^0-9]/g, "");

  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        {
          "@type": "ListItem",
          position: 2,
          name: LANDING_HUB_LABEL[page.kind],
          item: `${SITE}${hub}`,
        },
        { "@type": "ListItem", position: 3, name: page.title, item: url },
      ],
    },
    {
      "@type": "WebPage",
      "@id": url,
      url,
      name: page.title,
      description: page.description,
      /* Names the question-and-answer pair at the top of the page as the
         part worth reading aloud, which is the same pair we want lifted
         into an answer box or a generated summary. */
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [".landing-question", ".landing-answer"],
      },
      primaryImageOfPage: undefined,
    },
    {
      "@type": "Service",
      name: page.title,
      description: page.answer,
      serviceType: page.title,
      provider: { "@id": `${SITE}/#org` },
      areaServed: page.region ?? "United States",
      url,
      ...(priceNumber
        ? {
            offers: {
              "@type": "Offer",
              priceCurrency: "USD",
              price: priceNumber,
              priceSpecification: {
                "@type": "PriceSpecification",
                priceCurrency: "USD",
                minPrice: priceNumber,
                valueAddedTaxIncluded: false,
              },
              url,
            },
          }
        : {}),
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  if (page.steps?.length) {
    graph.push({
      "@type": "HowTo",
      name: `How ${page.title.toLowerCase()} works`,
      step: page.steps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.name,
        text: s.text,
      })),
    });
  }

  /* Location pages carry the studio's real address. A LocalBusiness
     without one is the single most common reason a local page fails to
     earn a map or local pack placement. */
  if (page.kind === "location") {
    graph.push({
      "@type": "LocalBusiness",
      "@id": `${SITE}/#business`,
      name: "Gray Content Studio",
      url: SITE,
      email: LEGAL.email,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: LEGAL.street,
        addressLocality: LEGAL.city,
        addressRegion: LEGAL.state,
        postalCode: LEGAL.zip,
        addressCountry: LEGAL.country,
      },
      areaServed: page.region ?? page.place,
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function LandingPageView({ page }: { page: LandingPageData }) {
  const hub = landingHubHref(page.kind);
  const hubLabel = LANDING_HUB_LABEL[page.kind];

  const work = (page.relatedWork ?? [])
    .map((slug) => CASE_STUDIES.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const related = (page.relatedPages ?? [])
    .map(findLandingPage)
    .filter((p): p is LandingPageData => Boolean(p));

  const industries = (page.industries ?? [])
    .map(getIndustry)
    .filter((i): i is NonNullable<ReturnType<typeof getIndustry>> => Boolean(i));

  const articles = (page.articles ?? [])
    .map((slug) => BLOG_POSTS.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const rates = (page.rateIds ?? [])
    .map(findService)
    .filter((s): s is NonNullable<ReturnType<typeof findService>> => Boolean(s));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFor(page)) }}
      />

      {/* ---- Hero ---- */}
      <PageHero
        crumb={{ href: hub, label: hubLabel }}
        here={page.eyebrow === hubLabel ? undefined : page.eyebrow}
        title={page.h1}
        lede={page.lede}
        media={pageMedia(page.slug, page.relatedWork)}
      >
        <ButtonGold href="/#contact">{page.ctaLabel ?? "Get a Quote"}</ButtonGold>
        {page.priceFrom && <span className="font-display text-accent text-[1.35rem]">{page.priceFrom}</span>}
        <Link
          href={rates.length > 0 ? "#rates" : "/pricing"}
          className="text-muted text-[0.95rem] hover:text-ink transition-colors"
        >
          or price it yourself
        </Link>
      </PageHero>

      {/* ---- The answer block. First thing after the hero, on purpose. ---- */}
      <section className="pb-16">
        <Container>
          <div className="grid lg:grid-cols-[1.35fr_1fr] gap-x-16 gap-y-9 rounded-lg border border-accent/35 bg-accent-soft p-7 sm:p-10">
            <div>
              <h2 className="landing-question font-display text-[clamp(1.4rem,2.6vw,2rem)] font-semibold leading-[1.15] tracking-[-0.015em]">
                {page.question}
              </h2>
              <p className="landing-answer text-ink/90 text-[1.06rem] mt-5 leading-relaxed">{page.answer}</p>
            </div>
            <dl className="self-center divide-y divide-accent/25">
              {page.facts.map((f) => (
                <div key={f.label} className="grid sm:grid-cols-[9.5rem_1fr] gap-x-5 gap-y-1 py-3.5">
                  <dt className="text-accent text-[0.95rem] font-semibold">{f.label}</dt>
                  <dd className="text-ink/90 text-[0.97rem] leading-snug">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* ---- Depth ---- */}
      <section className="py-18 border-t border-rule">
        <Container>
          <div className="divide-y divide-rule">
            {page.sections.map((s) => (
              <Reveal
                key={s.heading}
                className="grid lg:grid-cols-[1fr_1.35fr] gap-x-16 gap-y-4 py-12 first:pt-0 last:pb-0"
              >
                <h2 className="font-display text-[clamp(1.5rem,2.7vw,2.1rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-balance">
                  {s.heading}
                </h2>
                <div>
                  <p className="text-ink/85 text-[1.05rem] leading-[1.75]">{s.body}</p>
                  {s.bullets && (
                    <ul className="mt-5 space-y-2.5 list-disc pl-5 marker:text-accent">
                      {s.bullets.map((b) => (
                        <li key={b} className="pl-1 text-[1rem] text-muted leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---- Deliverables ---- */}
      <section className="py-20 border-t border-rule">
        <Container>
          <Reveal className="mb-10">
            <SectionTitle className="text-[clamp(1.8rem,3.6vw,2.7rem)]">
              The deliverables
            </SectionTitle>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-x-12 gap-y-8">
            {page.deliverables.map((d, i) => (
              <Reveal key={d.name} delay={(i % 2) * 0.08}>
                <h3 className="font-display text-[1.08rem] font-semibold">{d.name}</h3>
                <p className="text-muted text-[0.94rem] mt-2 leading-relaxed">{d.detail}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---- Real prices, read from the rate card ---- */}
      {rates.length > 0 && (
        <section id="rates" className="py-20 border-t border-rule scroll-mt-16">
          <Container>
            <Reveal className="mb-9">
              <SectionTitle className="text-[clamp(1.8rem,3.6vw,2.7rem)]">What the line items cost</SectionTitle>
            </Reveal>
            <RatePicker rates={rates} />
          </Container>
        </section>
      )}

      {/* ---- Process, when the page defines one ---- */}
      {page.steps && page.steps.length > 0 && (
        <section className="py-20 border-t border-rule">
          <Container>
            <Reveal className="mb-10">
              <SectionTitle className="text-[clamp(1.8rem,3.6vw,2.7rem)]">
                Start to delivery
              </SectionTitle>
            </Reveal>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 max-w-5xl">
              {page.steps.map((s, i) => (
                <Reveal key={s.name} delay={(i % 3) * 0.07} className="flex gap-4">
                  <span className="font-display text-accent text-[1.5rem] leading-none shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <strong className="block font-display text-[1.05rem] font-semibold">
                      {s.name}
                    </strong>
                    <span className="block text-muted text-[0.92rem] mt-1.5 leading-relaxed">
                      {s.text}
                    </span>
                  </span>
                </Reveal>
              ))}
            </ol>
          </Container>
        </section>
      )}

      {/* ---- Proof ---- */}
      {work.length > 0 && (
        <section className="py-20 border-t border-rule">
          <Container>
            <Reveal className="mb-8">
              <SectionTitle className="text-[clamp(1.8rem,3.6vw,2.7rem)]">
                We have shot this before
              </SectionTitle>
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {work.map((cs, i) => (
                <WorkCard key={cs.slug} cs={cs} delay={i * 0.08} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ---- FAQs ---- */}
      <section className="py-20 border-t border-rule">
        <Container className="grid lg:grid-cols-[1fr_1.35fr] gap-x-16 gap-y-10 items-start">
          <div className="lg:sticky lg:top-28">
            <SectionTitle className="text-[clamp(1.8rem,3.6vw,2.7rem)] mb-6">Asked and answered</SectionTitle>
            <TextLink href="/faq">All questions</TextLink>
          </div>
          <div className="divide-y divide-rule border-y border-rule">
            {page.faqs.map((f) => (
              <Reveal key={f.q} className="py-7">
                <h3 className="font-display text-[1.2rem] font-semibold leading-snug">{f.q}</h3>
                <p className="text-muted text-[1rem] mt-2.5 leading-[1.7]">{f.a}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---- Internal link mesh. Sixty-one leaf pages with one inbound
              link each is how a set of pages stays unindexed; this makes
              them a graph a crawler can walk in either direction. ---- */}
      {(related.length > 0 || industries.length > 0 || articles.length > 0) && (
        <section className="py-20 border-t border-rule">
          <Container>
            <div className="grid lg:grid-cols-3 gap-12">
              {related.length > 0 && (
                <div>
                  <h2 className="font-display text-[1.25rem] font-semibold">Keep exploring</h2>
                  <ul className="mt-5 space-y-3">
                    {related.map((p) => (
                      <li key={p.slug}>
                        <Link href={landingHref(p)} className="group block">
                          <span className="text-[0.97rem] text-ink/85 transition-colors group-hover:text-accent">
                            {p.title}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5">
                    <Link
                      href={hub}
                      className="text-muted text-[0.85rem] hover:text-ink transition-colors"
                    >
                      All {hubLabel.toLowerCase()} →
                    </Link>
                  </p>
                </div>
              )}
              {industries.length > 0 && (
                <div>
                  <h2 className="font-display text-[1.25rem] font-semibold">By industry</h2>
                  <ul className="mt-5 space-y-3">
                    {industries.map((ind) => (
                      <li key={ind.slug}>
                        <Link
                          href={`/industries/${ind.slug}`}
                          className="text-[0.97rem] text-ink/85 hover:text-accent transition-colors"
                        >
                          Video for {ind.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5">
                    <Link
                      href="/industries"
                      className="text-muted text-[0.85rem] hover:text-ink transition-colors"
                    >
                      All industries →
                    </Link>
                  </p>
                </div>
              )}
              {articles.length > 0 && (
                <div>
                  <h2 className="font-display text-[1.25rem] font-semibold">Read next</h2>
                  <ul className="mt-5 space-y-3">
                    {articles.map((a) => (
                      <li key={a.slug}>
                        <Link
                          href={`/blog/${a.slug}`}
                          className="text-[0.97rem] text-ink/85 hover:text-accent transition-colors"
                        >
                          {a.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5">
                    <Link
                      href="/blog"
                      className="text-muted text-[0.85rem] hover:text-ink transition-colors"
                    >
                      All articles →
                    </Link>
                  </p>
                </div>
              )}
            </div>
          </Container>
        </section>
      )}

      {/* ---- CTA ---- */}
      <section className="text-center py-24 border-t border-rule bg-[radial-gradient(60%_80%_at_50%_100%,var(--color-accent-soft),transparent_60%)]">
        <Container>
          <h2 className="font-display font-semibold text-[clamp(2rem,4.5vw,3.2rem)]">
            Tell us what you are building
          </h2>
          <p className="text-muted text-[1rem] max-w-120 mx-auto mt-5">
            Send the scope and the deadline. You will get a personal reply with a real number within
            one business day — no discovery call required first.
          </p>
          <ButtonGold href="/#contact" className="mt-9">
            {page.ctaLabel ?? "Get a Quote"}
          </ButtonGold>
          <p className="mt-6">
            <Link href="/pricing" className="text-muted text-[0.9rem] hover:text-ink transition-colors">
              or build your own estimate first →
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
