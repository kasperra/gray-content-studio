import type { Metadata } from "next";
import Link from "next/link";
import { INDUSTRIES } from "@/content/site";
import { Container } from "@/components/sections";
import { ButtonGold } from "@/components/Buttons";
import { IndexScreen } from "@/components/IndexScreen";
import { INDUSTRY_WORK, pageMedia } from "@/content/page-media";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industries We Shoot For",
  description:
    "Video production built around how each industry actually sells — contractors, restaurants, medical, real estate, automotive, gyms, SaaS, and ecommerce.",
};

/* The hub the eight /industries/[slug] pages were missing.

   Each vertical page used to carry exactly one inbound link (a card on the home
   page), with the footer's "Industries" entry pointing at /industries/real-estate
   alone. Search Console indexed three of the eight and left the rest as
   discovered-but-not-indexed. A hub gives every vertical a crawlable path from
   the footer of all ~36 public pages, and gives the set a page of its own to
   rank for the category query. */
export default function IndustriesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Industries We Shoot For",
    url: `${SITE_URL}/industries`,
    hasPart: INDUSTRIES.map((i) => ({
      "@type": "WebPage",
      name: `Video Production for ${i.name}`,
      url: `${SITE_URL}/industries/${i.slug}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-40 pb-16">
        <Container>
          <h1 className="font-display font-semibold leading-[1.02] tracking-[-0.03em] text-[clamp(2.6rem,7vw,5.5rem)] max-w-[15ch]">
            Every industry sells differently
          </h1>
          <p className="text-muted text-[1.06rem] max-w-136 mt-5">
            A contractor&apos;s best asset is finished work. A restaurant&apos;s is appetite. A
            clinic&apos;s is trust. We shoot to the way your market actually decides — here is what
            that looks like in eight of them.
          </p>
        </Container>
      </section>

      <section className="pb-28">
        <Container>
          <IndexScreen
            groups={[
              {
                items: INDUSTRIES.map((ind) => ({
                  href: `/industries/${ind.slug}`,
                  title: ind.name,
                  text: `${ind.headline}. ${ind.pain}`,
                  media: pageMedia(ind.slug, INDUSTRY_WORK[ind.slug]),
                })),
              },
            ]}
          />
        </Container>
      </section>

      <section className="text-center py-24 border-t border-rule bg-[radial-gradient(60%_80%_at_50%_100%,var(--color-accent-soft),transparent_60%)]">
        <Container>
          <h2 className="font-display font-semibold text-[clamp(2rem,4.5vw,3.2rem)] mt-2">
            We have probably shot something close
          </h2>
          <p className="text-muted text-[1rem] max-w-120 mx-auto mt-5">
            Fifteen case studies span energy, healthcare, politics, nonprofits, ecommerce, and
            media. Tell us the market and we will show you the closest thing we have made.
          </p>
          <ButtonGold href="/#contact" className="mt-9">Start a Project</ButtonGold>
          <p className="mt-6">
            <Link href="/work" className="text-muted text-[0.9rem] hover:text-ink transition-colors">
              or browse selected work →
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
