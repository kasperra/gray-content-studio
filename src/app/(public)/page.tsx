import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { ButtonGold, ButtonGhost, Eyebrow, SectionTitle } from "@/components/Buttons";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { HeroVideo } from "@/components/HeroVideo";
import { Container, TrustedBy, WorkCard, MeetFounder, SectionHead } from "@/components/sections";
import { SERVICES, PROCESS_STEPS, INDUSTRIES, PACKAGES, FAQS } from "@/content/site";
import { CASE_STUDIES } from "@/content/case-studies";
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
      logo: `${SITE_URL}/img/iheart.jpg`,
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
  const featured = CASE_STUDIES.filter((c) => c.featured).slice(0, 3);
  const [campaigns, sale] = await Promise.all([getCampaigns(), getSaleSettings()]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }}
      />

      {/* Hero — silent looping reel snippet; poster shows for reduced-motion visitors */}
      <section className="relative min-h-svh flex items-center overflow-hidden">
        <div className="absolute inset-0 -z-20">
          <HeroVideo
            src="/video/hero-rctv.mp4"
            poster="/img/iheart.jpg"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(11,11,12,0.92)_0%,rgba(11,11,12,0.55)_55%,rgba(11,11,12,0.25)_100%),linear-gradient(to_top,var(--color-bg)_0%,transparent_35%)]" />
        <Container className="py-36">
          <Eyebrow>Video Production · Editing · Animation</Eyebrow>
          <h1 className="font-display font-semibold leading-[1.08] tracking-[-0.015em] text-[clamp(2.8rem,8vw,6.2rem)] max-w-[11ch] mt-6">
            Stories that <em className="italic font-normal text-accent">move.</em> Brands that stick.
          </h1>
          <p className="text-muted text-[clamp(1rem,1.6vw,1.18rem)] max-w-120 mt-6">
            Gray Content Studio turns raw footage into cinematic campaigns — for Fortune 500
            boardrooms, national political stages, and brands that demand to be watched.
          </p>
          <div className="flex items-center gap-6 flex-wrap mt-10">
            <ButtonGold href="/#contact">Get a Quote</ButtonGold>
            <ButtonGhost href="/work">View Portfolio</ButtonGhost>
          </div>
        </Container>
      </section>

      <TrustedBy />

      {/* Services */}
      <section className="py-28" id="services">
        <Container>
          <SectionHead
            eyebrow="What We Do"
            title="Services built around business outcomes"
            lede="Every service exists to do a job for your business — win the listing, fill the class, close the enterprise deal."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={(i % 4) * 0.1}>
                <Link
                  href={s.href}
                  className="group relative block border-t border-rule pt-6 h-full before:content-[''] before:absolute before:-top-px before:left-0 before:w-12 before:h-px before:bg-accent"
                >
                  <span className="font-display italic text-accent text-[0.95rem]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-[1.3rem] font-semibold mt-2 transition-colors group-hover:text-accent">
                    {s.title}
                  </h3>
                  <p className="text-muted text-[0.94rem] mt-3">{s.outcome}</p>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link
              href="/services"
              className="text-accent text-[0.9rem] font-semibold hover:underline underline-offset-4"
            >
              All twenty services, with prices →
            </Link>
          </Reveal>
        </Container>
      </section>

      {/* Process */}
      <section className="py-28 border-t border-rule bg-[radial-gradient(70%_60%_at_20%_0%,var(--color-accent-soft),transparent_55%)]">
        <Container>
          <SectionHead
            eyebrow="How We Work"
            title="A production process you can see coming"
            lede="No mystery, no scope creep — seven steps from first conversation to content in the wild."
          />
          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.title} delay={(i % 4) * 0.08} as="li">
                <div className="h-full bg-surface border border-rule rounded-lg p-6">
                  <span className="font-display italic text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-[1.15rem] font-semibold mt-1.5">{step.title}</h3>
                  <p className="text-muted text-[0.9rem] mt-2.5">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-10 text-center">
            <Link href="/process" className="text-accent text-[0.9rem] font-semibold hover:underline underline-offset-4">
              See the full process →
            </Link>
          </Reveal>
        </Container>
      </section>

      {/* The sale — renders nothing when one isn't running */}
      <SalePromo settings={sale} serverNow={nowMs()} />

      {/* Seasonal campaign — renders nothing when no season is running */}
      <CampaignPromo campaign={campaigns.find((c) => c.published) ?? null} />

      {/* Featured work */}
      <section className="py-28">
        <Container>
          <SectionHead eyebrow="Featured Work" title="Recent selected projects" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((cs, i) => (
              <WorkCard key={cs.slug} cs={cs} delay={i * 0.12} />
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <ButtonGhost href="/work">See more of our work</ButtonGhost>
          </Reveal>
        </Container>
      </section>

      {/* Industries */}
      <section className="py-28 border-t border-rule">
        <Container>
          <SectionHead
            eyebrow="Industries"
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
            <Link
              href="/industries"
              className="text-accent text-[0.9rem] font-semibold hover:underline underline-offset-4"
            >
              Compare all eight industries →
            </Link>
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
              <Eyebrow>Who We Work With</Eyebrow>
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
                <Link
                  href="/for"
                  className="text-accent text-[0.9rem] font-semibold hover:underline underline-offset-4"
                >
                  See all twenty-five →
                </Link>
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <Eyebrow>Service Areas</Eyebrow>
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
                <Link
                  href="/locations"
                  className="text-accent text-[0.9rem] font-semibold hover:underline underline-offset-4"
                >
                  Every area, with travel costs →
                </Link>
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Meet the founder */}
      <section className="py-28 border-t border-rule">
        <Container>
          <SectionHead eyebrow="Meet the Founder" title="The person behind the lens" />
          <MeetFounder />
        </Container>
      </section>

      {/* Diagnostic — the lead magnet, placed just before pricing so a visitor
          who isn't sure what they need has a route other than bouncing. */}
      <section className="py-24 border-t border-rule bg-[radial-gradient(70%_60%_at_30%_0%,var(--color-accent-soft),transparent_55%)]">
        <Container>
          <div className="grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-16 items-center">
            <Reveal>
              <Eyebrow>Free Diagnostic</Eyebrow>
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

      {/* Packages teaser */}
      <section className="py-28 border-t border-rule">
        <Container>
          <SectionHead
            eyebrow="Pricing"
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

      {/* FAQ preview */}
      <section className="py-28 border-t border-rule">
        <Container>
          <SectionHead eyebrow="Questions" title="Answers before you ask" />
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-8 max-w-236">
            {FAQS.slice(0, 4).map((f, i) => (
              <Reveal key={f.q} delay={(i % 2) * 0.1}>
                <h3 className="font-display text-[1.1rem] font-semibold">{f.q}</h3>
                <p className="text-muted text-[0.92rem] mt-2 line-clamp-3">{f.a}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <Link href="/faq" className="text-accent text-[0.9rem] font-semibold hover:underline underline-offset-4">
              Browse all FAQs →
            </Link>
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
              <Eyebrow>Start a Project</Eyebrow>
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
