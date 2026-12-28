import type { Metadata } from "next";
import Image from "next/image";
import { EVENT_PACKAGES, FAQS } from "@/content/site";
import { Container } from "@/components/sections";
import { ButtonGold, SectionTitle, TextLink } from "@/components/Buttons";
import { Reveal } from "@/components/Reveal";
import { SITE_URL as SITE } from "@/lib/site";
import { EventPlanner } from "./EventPlanner";

export const metadata: Metadata = {
  title: "Event Photography & Video Coverage",
  description:
    "Professional event photography and video coverage from $450 — galas, conferences, fundraisers, awards programs, grand openings, and corporate events. Edited gallery, vertical recap video, and social-ready clips.",
  alternates: { canonical: "/event-coverage" },
  // Overrides the site-wide OG image — sharing an event page with a radio
  // network's logo on the card says nothing about event coverage.
  openGraph: {
    title: "Event Photography & Video Coverage — Gray Content Studio",
    description:
      "Event photography and video coverage from $450 — galas, conferences, fundraisers, awards programs, and corporate events.",
    images: [{ url: "/img/events/og.jpg", width: 1200, height: 630, alt: "Guests at an evening dinner event covered by Gray Content Studio" }],
  },
  twitter: { card: "summary_large_image", images: ["/img/events/og.jpg"] },
};


/* One Service entity per package, so each package's price and inclusions are
   eligible to surface on their own rather than as one undifferentiated blob. */
const EVENT_JSONLD = {
  "@context": "https://schema.org",
  "@graph": EVENT_PACKAGES.map((p) => ({
    "@type": "Service",
    name: `${p.name} — Event Coverage`,
    serviceType: "Event photography and video coverage",
    description: `${p.tagline} ${p.includes.join(". ")}.`,
    provider: { "@type": "Organization", name: "Gray Content Studio", url: SITE },
    areaServed: "United States",
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: p.price.replace(/[^0-9]/g, ""),
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "USD",
        minPrice: p.price.replace(/[^0-9]/g, ""),
        valueAddedTaxIncluded: false,
      },
      url: `${SITE}/event-coverage`,
    },
  })),
};

/* Pulled from the one FAQ list rather than restated, so an edit on /faq can't
   leave this page quietly contradicting it. */
const EVENT_FAQS = FAQS.filter((f) => /event/i.test(f.q));

const EVENT_TYPES = [
  "Corporate events",
  "Galas",
  "Fundraisers",
  "Conferences",
  "Networking events",
  "Awards programs",
  "Grand openings",
  "Brand activations",
  "Community events",
];

/* What every package covers, each beside a frame that shows it. All from one
   dinner; speaker coverage has no frame because that evening had no podium. */
const COVERED = [
  {
    title: "Guest candids and key moments",
    detail: "The room as it actually felt: arrivals, conversations, reactions, the moment the award is handed over.",
    src: "/img/events/guests.jpg",
    alt: "Two guests laughing together on a green velvet banquette",
  },
  {
    title: "Detail, décor, signage and branding",
    detail: "The work your team spent months on, photographed properly: table settings, staging, environmental graphics, step-and-repeats.",
    src: "/img/events/service.jpg",
    alt: "A server pouring wine beside a table centerpiece of red and orange florals",
  },
  {
    title: "Sponsor and partner visibility",
    detail: "Deliberate coverage of the logos and activations your sponsors paid for, the images that make renewal conversations easy.",
    src: "/img/events/signage.jpg",
    alt: "Guests posing beside event signage reading An Intimate Dinner in Honor of Women's History Month",
  },
  {
    title: "Speaker and award coverage",
    detail: "Podium, panel, and presentation moments captured where applicable, so the program itself is documented and not just the reception.",
  },
];

export default function EventCoveragePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(EVENT_JSONLD) }}
      />

      <section className="pt-36 pb-24 overflow-clip">
        <Container className="grid lg:grid-cols-[1fr_1.15fr] gap-x-16 gap-y-14 items-center">
          <div>
            <h1 className="font-display font-semibold leading-[1.02] tracking-[-0.03em] text-balance text-[clamp(2.5rem,5.6vw,4.7rem)]">
              Your event, documented like it mattered
            </h1>
            <p className="text-muted text-[1.08rem] max-w-136 mt-6 leading-relaxed">
              Professional photography and video coverage that captures the people, the energy, the
              details, and the story of your event. You get an edited gallery and, on the video
              packages, social-ready clips you can post while it&apos;s still news.
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-4 mt-9">
              <ButtonGold href="#plan">Plan your coverage</ButtonGold>
              <TextLink href="/#contact">Check your date</TextLink>
            </div>
          </div>
          <figure>
            <div className="relative pb-[18%] pr-[10%]">
              <div className="relative aspect-4/3 overflow-hidden rounded-md">
                <Image
                  src="/img/events/bar.jpg"
                  alt="A bartender shaking a cocktail behind a candlelit bar at an evening event"
                  fill
                  priority
                  sizes="(max-width: 1024px) 84vw, 48vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-[52%] aspect-3/2 overflow-hidden rounded-md outline-8 outline-bg">
                <Image
                  src="/img/events/room.jpg"
                  alt="Guests in conversation along a long dinner table set with candles and glassware"
                  fill
                  priority
                  sizes="(max-width: 1024px) 48vw, 27vw"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="text-muted text-[0.9rem] mt-4 max-w-[52ch] leading-relaxed">
              Walk Like Her × Secure, a dinner in honor of Women&apos;s History Month. Every frame on
              this page is from that one evening.
            </figcaption>
          </figure>
        </Container>
      </section>

      <section className="py-24 border-t border-rule">
        <Container>
          <SectionTitle>In every package</SectionTitle>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-14 mt-14">
            {COVERED.map((c, i) => (
              <Reveal key={c.title} delay={(i % 2) * 0.1} className={i % 2 ? "md:pt-20" : ""}>
                {c.src && (
                  <div className="relative aspect-16/9 overflow-hidden rounded-md bg-surface mb-6">
                    <Image
                      src={c.src}
                      alt={c.alt}
                      fill
                      sizes="(max-width: 768px) 92vw, 44vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <h3 className="font-display text-[1.5rem] font-semibold tracking-[-0.015em]">{c.title}</h3>
                <p className="text-muted text-[1rem] mt-2.5 leading-relaxed max-w-[52ch]">{c.detail}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="plan" className="py-24 border-t border-rule">
        <Container>
          <div className="mb-12">
            <SectionTitle>Plan your coverage</SectionTitle>
            <p className="text-muted text-[1.05rem] max-w-136 mt-5 leading-relaxed">
              Pick what you want to walk away with, set the hours, and see the starting price as you go.
            </p>
          </div>
          <EventPlanner />
        </Container>
      </section>

      <section className="py-24 border-t border-rule">
        <Container>
          <h2 className="text-muted text-[1.05rem]">Events we cover</h2>
          <ul className="flex flex-wrap gap-x-[0.24em] mt-4 font-display font-semibold tracking-[-0.025em] leading-[1.2] text-[clamp(1.7rem,4vw,3.1rem)]">
            {EVENT_TYPES.map((t, i) => (
              <li key={t}>
                {t}
                {i < EVENT_TYPES.length - 1 && <span className="text-accent">,</span>}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* The answers, not the schema: /faq already owns the FAQPage markup for
          these two, and duplicating it across pages competes with itself. */}
      {EVENT_FAQS.length > 0 && (
        <section className="py-24 border-t border-rule">
          <Container className="grid lg:grid-cols-[1fr_2.4fr] gap-x-16 gap-y-10 items-start">
            <div>
              <h2 className="font-display text-[clamp(1.7rem,3.2vw,2.4rem)] font-semibold tracking-[-0.02em]">
                Before you book
              </h2>
              <p className="mt-5">
                <TextLink href="/faq">All questions</TextLink>
              </p>
            </div>
            <div className="grid gap-10">
              {EVENT_FAQS.map((f) => (
                <div key={f.q}>
                  <h3 className="font-display text-[1.35rem] font-semibold tracking-[-0.01em]">{f.q}</h3>
                  <p className="text-muted text-[1rem] mt-3 leading-relaxed max-w-[68ch]">{f.a}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="py-28 border-t border-rule bg-[radial-gradient(60%_80%_at_50%_100%,var(--color-accent-soft),transparent_60%)]">
        <Container className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <div>
            <SectionTitle>Tell us the date</SectionTitle>
            <p className="text-muted text-[1.05rem] max-w-120 mt-5 leading-relaxed">
              Send us your event details and we&apos;ll confirm availability and a firm quote within
              one business day.
            </p>
          </div>
          <ButtonGold href="/#contact">Check your date</ButtonGold>
        </Container>
      </section>
    </>
  );
}
