import Link from "next/link";
import {
  LANDING_HUB_LABEL,
  landingHref,
  landingHubHref,
  type LandingKind,
  type LandingPage,
} from "@/content/landing";
import { SITE_URL as SITE } from "@/lib/site";
import { Container } from "@/components/sections";
import { Eyebrow, ButtonGold } from "@/components/Buttons";
import { Reveal } from "@/components/Reveal";

/* The hub each landing family needs.

   Not decoration: a family of leaf pages whose only inbound link is a
   sitemap entry is the classic way a set of pages gets crawled and
   left as discovered-but-not-indexed. /industries was rebuilt as a hub
   for exactly this reason — three of its eight pages were indexed
   before it existed. Each hub gives every page in its family a
   crawlable path from the footer of every public page, and gives the
   set a page of its own to rank for the category query. */

export function LandingHub({
  kind,
  eyebrow,
  h1,
  lede,
  question,
  answer,
  pages,
  groups,
}: {
  kind: LandingKind;
  eyebrow: string;
  h1: string;
  lede: string;
  question: string;
  answer: string;
  pages: LandingPage[];
  /** Optional grouping, so a 25-page family does not render as one wall
      of identical cards. Any page not named in a group is appended under
      the last one, which keeps a newly added page visible rather than
      silently dropping it off the hub. */
  groups?: { title: string; note: string; slugs: string[] }[];
}) {
  const hub = landingHubHref(kind);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: h1,
        description: lede,
        url: `${SITE}${hub}`,
        hasPart: pages.map((p) => ({
          "@type": "WebPage",
          name: p.title,
          description: p.description,
          url: `${SITE}${landingHref(p)}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: LANDING_HUB_LABEL[kind], item: `${SITE}${hub}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } },
        ],
      },
    ],
  };

  const grouped = (() => {
    if (!groups) return [{ title: "", note: "", items: pages }];
    const claimed = new Set(groups.flatMap((g) => g.slugs));
    const leftovers = pages.filter((p) => !claimed.has(p.slug));
    return groups.map((g, i) => ({
      title: g.title,
      note: g.note,
      items: [
        ...g.slugs
          .map((s) => pages.find((p) => p.slug === s))
          .filter((p): p is LandingPage => Boolean(p)),
        ...(i === groups.length - 1 ? leftovers : []),
      ],
    }));
  })();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-48 pb-12">
        <Container>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="font-display font-semibold leading-[1.08] tracking-[-0.015em] text-[clamp(2.5rem,6.5vw,5rem)] mt-4 max-w-[17ch]">
            {h1}
          </h1>
          <p className="text-muted text-[1.06rem] max-w-136 mt-6 leading-relaxed">{lede}</p>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="rounded-lg border border-accent/35 bg-accent-soft p-7 sm:p-9 max-w-[75ch]">
            <h2 className="landing-question font-display text-[clamp(1.2rem,2.3vw,1.6rem)] font-semibold leading-snug">
              {question}
            </h2>
            <p className="landing-answer text-ink/90 text-[1.03rem] mt-4 leading-relaxed">{answer}</p>
          </div>
        </Container>
      </section>

      {grouped.map((group, gi) => (
        <section key={group.title || gi} className="py-16 border-t border-rule">
          <Container>
            {group.title && (
              <Reveal className="mb-9">
                <h2 className="font-display text-[clamp(1.5rem,3vw,2.1rem)] font-semibold">
                  {group.title}
                </h2>
                <p className="text-muted text-[0.98rem] max-w-136 mt-3 leading-relaxed">
                  {group.note}
                </p>
              </Reveal>
            )}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {group.items.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 3) * 0.07}>
                  <Link
                    href={landingHref(p)}
                    className="group flex h-full flex-col rounded-lg border border-rule bg-surface p-7 transition-colors hover:border-accent/50"
                  >
                    <h3 className="font-display text-[1.18rem] font-semibold leading-snug transition-colors group-hover:text-accent">
                      {p.title}
                    </h3>
                    {p.priceFrom && (
                      <p className="font-display text-accent text-[1.05rem] mt-2">{p.priceFrom}</p>
                    )}
                    <p className="text-muted text-[0.9rem] mt-3.5 leading-relaxed grow">{p.lede}</p>
                    <span className="text-accent text-[0.84rem] font-semibold mt-6 pt-5 border-t border-rule">
                      Read the detail →
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ))}

      <section className="text-center py-24 border-t border-rule bg-[radial-gradient(60%_80%_at_50%_100%,var(--color-accent-soft),transparent_60%)]">
        <Container>
          <h2 className="font-display font-semibold text-[clamp(2rem,4.5vw,3.2rem)]">
            Not sure which one you need?
          </h2>
          <p className="text-muted text-[1rem] max-w-120 mx-auto mt-5">
            Describe the outcome you are after and we will tell you what it takes and what it costs
            — within one business day, with a real number.
          </p>
          <ButtonGold href="/#contact" className="mt-9">
            Get a Quote
          </ButtonGold>
          <p className="mt-6">
            <Link href="/pricing" className="text-muted text-[0.9rem] hover:text-ink transition-colors">
              or build your own estimate →
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
