import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { INDUSTRIES, getIndustry } from "@/content/site";
import { CASE_STUDIES } from "@/content/case-studies";
import { Container, WorkCard } from "@/components/sections";
import { ButtonGold, SectionTitle } from "@/components/Buttons";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";
import { INDUSTRY_WORK, pageMedia } from "@/content/page-media";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const ind = getIndustry((await params).slug);
  if (!ind) return {};
  return {
    title: `Video Production for ${ind.name}`,
    description: `${ind.headline}. ${ind.approach}`,
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const ind = getIndustry((await params).slug);
  if (!ind) notFound();

  const related = (INDUSTRY_WORK[ind.slug] ?? [])
    .map((slug) => CASE_STUDIES.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <>
      <PageHero
        crumb={{ href: "/industries", label: "Industries" }}
        here={ind.name}
        title={ind.headline}
        lede={ind.pain}
        media={pageMedia(ind.slug, INDUSTRY_WORK[ind.slug])}
      >
        <ButtonGold href="/#contact">Get a Quote</ButtonGold>
        <Link href="/pricing" className="text-muted text-[0.95rem] hover:text-ink transition-colors">
          or build your own estimate →
        </Link>
      </PageHero>

      <section className="py-20 border-t border-rule">
        <Container className="grid lg:grid-cols-[1fr_1.3fr] gap-x-16 gap-y-10 items-start">
          <div>
            <SectionTitle className="text-[clamp(1.8rem,3.6vw,2.7rem)]">
              What we build for {ind.name.toLowerCase()}
            </SectionTitle>
            <p className="text-muted text-[1.04rem] mt-5 leading-relaxed">{ind.approach}</p>
          </div>
          <ul className="border-t border-rule">
            {ind.services.map((s) => (
              <li key={s} className="border-b border-rule py-5 font-display text-[1.35rem] font-semibold tracking-[-0.01em]">
                {s}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="py-20 border-t border-rule">
          <Container>
            <Reveal>
              <SectionTitle className="text-[clamp(1.8rem,3.6vw,2.7rem)]">The closest work we have</SectionTitle>
            </Reveal>
            <div className="grid sm:grid-cols-2 gap-6 mt-8">
              {related.map((cs, i) => (
                <WorkCard key={cs.slug} cs={cs} delay={i * 0.1} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Sibling verticals. Each industry page used to be a leaf with one
          inbound link, so most never got indexed; this makes the eight a mesh
          that a crawler can walk in either direction. */}
      <section className="py-20 border-t border-rule">
        <Container>
          <Reveal>
            <h2 className="font-display text-[1.35rem] font-semibold">Other industries</h2>
          </Reveal>
          <div className="flex flex-wrap gap-3 mt-7">
            {INDUSTRIES.filter((i) => i.slug !== ind.slug).map((i, n) => (
              <Reveal key={i.slug} delay={(n % 7) * 0.05}>
                <Link
                  href={`/industries/${i.slug}`}
                  className="inline-block border border-rule rounded-full px-6 py-2.5 text-[0.9rem] text-muted hover:text-accent hover:border-accent transition-colors"
                >
                  {i.name}
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="mt-8">
            <Link
              href="/industries"
              className="text-accent text-[0.9rem] font-semibold hover:underline underline-offset-4"
            >
              Compare all eight →
            </Link>
          </p>
        </Container>
      </section>

      <section className="text-center py-24 border-t border-rule bg-[radial-gradient(60%_80%_at_50%_100%,var(--color-accent-soft),transparent_60%)]">
        <Container>
          <h2 className="font-display font-semibold text-[clamp(2rem,4.5vw,3.2rem)]">
            Ready to own your market&apos;s attention?
          </h2>
          <ButtonGold href="/#contact" className="mt-9">Get a Quote</ButtonGold>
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
