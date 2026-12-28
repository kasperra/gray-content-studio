import Image from "next/image";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { ButtonGold, SectionTitle, TextLink } from "@/components/Buttons";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { ReelHero } from "@/components/ReelHero";
import { ServiceScreen } from "@/components/ServiceScreen";
import { PremiereTeaser } from "@/modules/premiere/PremiereTeaser";
import { Container, TrustedBy, WorkMosaic, MeetFounder, SectionHead } from "@/components/sections";
import { SERVICES, PROCESS_STEPS, INDUSTRIES, PACKAGES, FAQS } from "@/content/site";
import { getCaseStudy } from "@/content/case-studies";
import { HOME_WORK } from "@/content/reel";
import { LEGAL } from "@/content/legal";
import { CampaignPromo } from "@/modules/campaigns/CampaignPromo";
import { getCampaigns } from "@/modules/campaigns/actions";
import { SalePromo } from "@/modules/sale/SalePromo";
import { getSaleSettings } from "@/modules/sale/actions";
import { nowMs } from "@/modules/sale/sale";

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: "Gray Content Studio",
      url: SITE_URL,
      description:
        "Video production, editing, and 2D animation studio for Fortune 500 brands, campaigns, and creators.",
      logo: `${SITE_URL}/icon.png`,
    },
    {
      /* A LocalBusiness with no address is the most common reason a local
         page never earns a map or local-pack placement. The parts come
         from content/legal.ts, which is the one place the studio's real
         address lives, so this can never drift from the legal pages. */
      "@type": "LocalBusiness",
      name: "Gray Content Studio",
      "@id": `${SITE_URL}/#business`,
      url: SITE_URL,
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
      areaServed: [
        "Richmond, Virginia",
        "Henrico County, Virginia",
        "Chesterfield County, Virginia",
        "Hampton Roads, Virginia",
        "Northern Virginia",
        "Washington, DC",
        "United States",
      ],
    },
    // Every service, not a slice — a slice silently drops anything added later
    // out of the structured data.
    ...SERVICES.map((s) => ({
      "@type": "Service",
      name: s.title,
      description: s.outcome,
      provider: { "@id": `${SITE_URL}/#org` },
    })),
  ],
};

/* The running campaign's price and copy are editable from Admin → Campaigns, so
   the home page is regenerated periodically rather than pinned at build time.
   Matches the campaign page's own window — a home page advertising one price
   while the landing page shows another is worse than either being a few minutes
   stale. */
export const revalidate = 300;

export default async function HomePage() {
  const work = HOME_WORK.flatMap((slug) => getCaseStudy(slug) ?? []);
  const [campaigns, sale] = await Promise.all([getCampaigns(), getSaleSettings()]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }}
      />

      <ReelHero />

      <TrustedBy />

      {/* The work, straight after the reel. Hovering a film plays it. */}
      <section className="py-24 lg:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 mb-12">
            <SectionTitle>Recent work</SectionTitle>
            <TextLink href="/work">All fifteen projects</TextLink>
          </div>
          <WorkMosaic items={work} />
        </Container>
      </section>

      <section className="py-24 lg:py-28 border-t border-rule" id="services">
        <Container>
          <SectionHead
            title="Services built around business outcomes"
            lede="Every service exists to do a job for your business: win the listing, fill the class, close the enterprise deal."
          />
          <ServiceScreen />
          <p className="mt-10">
            <TextLink href="/services">All twenty services, with prices</TextLink>
          </p>
        </Container>
      </section>

      {/* The sale — renders nothing when one isn't running */}
      <SalePromo settings={sale} serverNow={nowMs()} />

      {/* Premiere: the studio's pitch, made out of the visitor's own name. */}
      <section className="relative isolate overflow-clip py-24 lg:py-32 bg-[radial-gradient(80%_70%_at_50%_100%,var(--color-mahogany),transparent_72%)]">
        <Container className="max-w-[1000px]">
          <Reveal className="text-center mb-10">
            <SectionTitle>Now see your name up there</SectionTitle>
            <p className="text-ink/80 text-[1.06rem] max-w-[52ch] mx-auto mt-4">
              Type it in and press play. The trailer is drawn and scored live in your browser, for
              free.
            </p>
          </Reveal>
          <PremiereTeaser />
        </Container>
      </section>

      {/* One frame cut into four stages of its own making. */}
      <section className="py-24 lg:py-28 border-t border-rule">
        <Container>
          <SectionHead
            title="A production process you can see coming"
            lede="No mystery, no scope creep. Seven steps from first conversation to content in the wild."
          />
          <Link
            href="/process"
            aria-label="Walk through the full process on one real shot"
            className="group block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <div className="grid grid-cols-4 overflow-hidden rounded-md">
              {["blocking", "sketch", "flat", "graded"].map((stage, i) => (
                <div key={stage} className="relative h-[clamp(170px,42vw,503px)] overflow-hidden">
                  <Image
                    src={`/img/process/${stage}.jpg`}
                    alt=""
                    width={1280}
                    height={536}
                    sizes="(max-width: 1200px) 92vw, 1200px"
                    className="absolute top-0 h-full w-[400%] max-w-none object-cover"
                    style={{ left: `${i * -100}%` }}
                  />
                </div>
              ))}
            </div>
          </Link>
          <ol className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-x-6 gap-y-4 mt-7">
            {PROCESS_STEPS.map((step, i) => (
              <li key={step.title} className="text-[0.98rem] font-semibold leading-snug">
                <span className="text-accent tabular-nums mr-2">{i + 1}</span>
                {step.title}
              </li>
            ))}
          </ol>
          <p className="mt-10">
            <TextLink href="/process">Follow one shot through all seven</TextLink>
          </p>
        </Container>
      </section>

      {/* Packages teaser */}
      <section className="py-28 border-t border-rule">
        <Container>
          <SectionHead
            title="Transparent packages, real-time estimates"
            lede="Start from a package or build your exact scope in the calculator — our rate card is public."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {PACKAGES.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <div className={`h-full rounded-lg p-7 border ${i === 1 ? "border-accent bg-accent-soft" : "border-rule bg-surface"}`}>
                  <h3 className="font-display text-[1.35rem] font-semibold">{p.name}</h3>
                  <p className="font-display text-accent text-[1.6rem] mt-1">{p.price}</p>
                  <p className="text-muted text-[0.92rem] mt-2">{p.tagline}</p>
                  <ul className="mt-5 space-y-2">
                    {p.includes.map((line) => (
                      <li key={line} className="flex gap-2.5 text-[0.9rem] text-ink/85">
                        <span className="text-accent shrink-0">—</span>
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <ButtonGold href="/pricing">Build Your Estimate</ButtonGold>
            <p className="mt-6">
              <Link
                href="/event-coverage"
                className="text-muted text-[0.9rem] hover:text-ink transition-colors"
              >
                Covering a one-time event? Event packages from $450 →
              </Link>
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Seasonal campaign — renders nothing when no season is running */}
      <CampaignPromo campaign={campaigns.find((c) => c.published && c.promoted) ?? null} />

      {/* Diagnostic — the lead magnet, placed just before pricing so a visitor
          who isn't sure what they need has a route other than bouncing. */}
      <section className="py-24 border-t border-rule bg-[radial-gradient(70%_60%_at_30%_0%,var(--color-accent-soft),transparent_55%)]">
        <Container>
          <div className="grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-16 items-center">
            <Reveal>
              <SectionTitle>Not sure what your content actually needs?</SectionTitle>
              <p className="text-muted text-[1.02rem] leading-relaxed max-w-[56ch] mt-5">
                Answer a few strategic questions and we&apos;ll identify the single bottleneck
                limiting your content&apos;s business results — plus a personalized roadmap for
                what to fix first. Free, and takes about two minutes.
              </p>
              <div className="flex flex-wrap items-center gap-6 mt-9">
                <ButtonGold href="/diagnostic">Diagnose My Content</ButtonGold>
                <span className="text-muted text-[0.88rem]">No email required to see your result.</span>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-1 gap-x-8 gap-y-4">
                {[
                  "Your content growth stage",
                  "Your biggest bottleneck",
                  "What's blocking the next stage",
                  "A 30-day plan built from your answers",
                ].map((line, i) => (
                  <li key={line} className="flex gap-3.5 items-baseline text-[0.95rem] text-ink/85 border-t border-rule pt-3">
                    <span className="font-display italic text-accent shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {line}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Meet the founder */}
      <section className="py-28 border-t border-rule">
        <Container>
          <SectionHead title="The person behind the lens" />
          <MeetFounder />
        </Container>
      </section>

      {/* Industries */}
      <section className="py-28 border-t border-rule">
        <Container>
          <SectionHead
            title="We speak your market's language"
            lede="Video strategy tuned to how customers in your industry actually decide."
          />
          <div className="flex flex-wrap gap-3">
            {INDUSTRIES.map((ind, i) => (
              <Reveal key={ind.slug} delay={(i % 8) * 0.05}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="inline-block border border-rule rounded-full px-6 py-2.5 text-[0.9rem] text-muted hover:text-accent hover:border-accent transition-colors"
                >
                  {ind.name}
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="mt-8">
            <TextLink href="/industries">Compare all eight industries</TextLink>
          </p>
        </Container>
      </section>

      {/* Audiences and service areas.

          Forty-one pages — twenty-five role pages and sixteen location
          pages — need a path from the site's highest-authority page, not
          only from the footer. This section is that path, and it also does
          a job for visitors: most people arriving here identify by their
          role or their city before they identify by a service name. */}
      <section className="py-24 border-t border-rule">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <Reveal>
              <SectionTitle className="text-[clamp(1.6rem,3.2vw,2.3rem)]">
                Built for your job, not just your industry
              </SectionTitle>
              <p className="text-muted text-[1rem] mt-4 leading-relaxed">
                A wedding planner needs different footage from an ad manager, who needs something
                different again from a development director. Twenty-five pages covering what the
                engagement actually looks like from where you are sitting.
              </p>
              <div className="flex flex-wrap gap-2.5 mt-7">
                {[
                  { slug: "wedding-planners", label: "Wedding planners" },
                  { slug: "event-coordinators", label: "Event coordinators" },
                  { slug: "advertising-managers", label: "Ad managers" },
                  { slug: "marketing-directors", label: "Marketing directors" },
                  { slug: "realtors", label: "Realtors" },
                  { slug: "nonprofit-directors", label: "Nonprofits" },
                ].map((a) => (
                  <Link
                    key={a.slug}
                    href={`/for/${a.slug}`}
                    className="inline-block border border-rule rounded-full px-5 py-2 text-[0.85rem] text-muted hover:text-accent hover:border-accent transition-colors"
                  >
                    {a.label}
                  </Link>
                ))}
              </div>
              <p className="mt-7">
                <TextLink href="/for">See all twenty-five</TextLink>
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <SectionTitle className="text-[clamp(1.6rem,3.2vw,2.3rem)]">
                Richmond-based, and honest about the drive
              </SectionTitle>
              <p className="text-muted text-[1rem] mt-4 leading-relaxed">
                The first 25 round-trip miles are included and the rest bills at 75 cents a mile, so
                every service-area page publishes the actual travel figure instead of hiding it in a
                quote.
              </p>
              <div className="flex flex-wrap gap-2.5 mt-7">
                {[
                  { slug: "richmond-va", label: "Richmond" },
                  { slug: "henrico-va", label: "Henrico" },
                  { slug: "chesterfield-va", label: "Chesterfield" },
                  { slug: "charlottesville-va", label: "Charlottesville" },
                  { slug: "hampton-roads", label: "Hampton Roads" },
                  { slug: "northern-virginia", label: "Northern Virginia" },
                ].map((l) => (
                  <Link
                    key={l.slug}
                    href={`/locations/${l.slug}`}
                    className="inline-block border border-rule rounded-full px-5 py-2 text-[0.85rem] text-muted hover:text-accent hover:border-accent transition-colors"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
              <p className="mt-7">
                <TextLink href="/locations">Every area, with travel costs</TextLink>
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* FAQ preview */}
      <section className="py-28 border-t border-rule">
        <Container>
          <SectionHead title="Answers before you ask" />
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-8 max-w-236">
            {FAQS.slice(0, 4).map((f, i) => (
              <Reveal key={f.q} delay={(i % 2) * 0.1}>
                <h3 className="font-display text-[1.1rem] font-semibold">{f.q}</h3>
                <p className="text-muted text-[0.92rem] mt-2 line-clamp-3">{f.a}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <TextLink href="/faq">Browse all FAQs</TextLink>
          </Reveal>
        </Container>
      </section>

      {/* Contact — the single opt-in */}
      <section
        id="contact"
        className="py-28 border-t border-rule bg-[radial-gradient(70%_60%_at_80%_0%,var(--color-accent-soft),transparent_55%)]"
      >
        <Container>
          <div className="grid lg:grid-cols-[1fr_1.15fr] gap-14 lg:gap-20 items-start">
            <Reveal>
              <SectionTitle>Let&apos;s make something worth watching</SectionTitle>
              <p className="text-muted mt-5 max-w-104">
                Tell us what you&apos;re building and we&apos;ll come back with a plan — scope,
                timeline, and a point of view. No pressure, no boilerplate.
              </p>
              <ul className="mt-9 space-y-4">
                {[
                  "A personal reply within one business day",
                  "A short discovery call to understand your goals",
                  "A written proposal with scope, timeline, and pricing",
                  "A deposit books your dates — balance on delivery",
                ].map((step, i) => (
                  <li key={step} className="flex gap-3.5 items-baseline text-[0.95rem] text-muted">
                    <span className="font-display italic text-accent shrink-0">{i + 1}.</span>
                    {step}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.12}>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
