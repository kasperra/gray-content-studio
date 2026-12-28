import type { Metadata } from "next";
import Link from "next/link";
import { DiagnosticFrame, Wordmark } from "../DiagnosticFrame";
import { track } from "@/modules/diagnostic/actions";
import { STAGES } from "@/modules/diagnostic/content";
import { QUESTIONS } from "@/modules/diagnostic/questions";

const TITLE = "Content Growth Diagnostic — Find Your Content Bottleneck";
const DESCRIPTION =
  "A free 2-minute content marketing assessment. Identify the bottleneck limiting your content's business results, see your content growth stage, and get a personalized roadmap.";
const URL = "https://diagnostic.graycontentstudio.co";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Gray Content Studio",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Content Growth Diagnostic",
  applicationCategory: "BusinessApplication",
  url: URL,
  description: DESCRIPTION,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  provider: {
    "@type": "Organization",
    name: "Gray Content Studio",
    url: "https://www.graycontentstudio.co",
  },
};

const DELIVERABLES = [
  { title: "Your growth stage", detail: "Where your content operation currently stands." },
  { title: "Your biggest bottleneck", detail: "The single issue most likely limiting your growth." },
  { title: "Your secondary bottlenecks", detail: "Additional weaknesses affecting performance." },
  { title: "Your next stage", detail: "What you need to accomplish to move forward." },
  { title: "Your personalized roadmap", detail: "The specific areas you should focus on next." },
];

/* The opening question, asked right here. Answering it is starting. */
const FIRST = QUESTIONS[0];

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

export default async function DiagnosticLanding() {
  // Funnel entry point. Best-effort and never blocks the render.
  void track("view");

  return (
    <DiagnosticFrame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSONLD) }} />

      <header className="w-[min(1080px,92vw)] mx-auto pt-8 pb-4">
        <Wordmark />
      </header>

      <main>
        <section className="w-[min(1080px,92vw)] mx-auto pt-12 pb-24 sm:pt-20 grid lg:grid-cols-[1.1fr_1fr] gap-x-16 gap-y-12 items-center">
          <div>
            <h1 className="font-display font-semibold leading-[1.02] tracking-[-0.03em] text-balance text-[clamp(2.5rem,6vw,4.6rem)]">
              What&apos;s really holding your content back?
            </h1>
            <p className="text-muted text-[1.08rem] leading-relaxed max-w-[52ch] mt-7">
              Answer a few strategic questions about your business, content, audience, and marketing.
              We&apos;ll identify your biggest content-growth bottleneck and build a roadmap showing
              you what to focus on next.
            </p>
            <p className="text-[1rem] mt-6">Free. Takes about 2–3 minutes. No email needed to see your result.</p>
          </div>

          <div className="rounded-lg border border-rule bg-surface p-6 sm:p-8">
            <h2 className="font-display text-[1.35rem] font-semibold leading-snug">{FIRST.prompt}</h2>
            <p className="text-muted text-[0.95rem] mt-1.5">Pick one to begin.</p>
            <ul className="grid gap-2 mt-5">
              {FIRST.options.map((o) => (
                <li key={o.id}>
                  <Link
                    href={`/diagnostic/start?business_type=${o.id}`}
                    className={`group flex min-h-12 items-center justify-between gap-4 rounded-md border border-rule bg-bg px-4 py-2.5 text-[0.98rem] leading-snug transition-colors hover:border-accent hover:bg-accent-soft ${FOCUS}`}
                  >
                    {o.label}
                    <span
                      aria-hidden="true"
                      className="text-accent opacity-0 -translate-x-1.5 transition group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* The five stages, climbing, so the framework is legible before starting. */}
        <section className="border-y border-rule bg-surface/40">
          <div className="w-[min(1080px,92vw)] mx-auto py-20">
            <h2 className="font-display font-semibold text-[clamp(1.8rem,3.8vw,2.8rem)] tracking-[-0.02em] max-w-[18ch] leading-[1.08]">
              Every business lands in one of five stages
            </h2>
            <ol className="grid md:grid-cols-5 gap-x-3 gap-y-3 mt-12 md:-mt-6 md:items-end">
              {STAGES.map((st, i) => (
                <li
                  key={st.id}
                  style={{ "--rise": `${11 + i * 3.6}rem`, "--fill": `${6 + i * 7}%` } as React.CSSProperties}
                  className="md:min-h-(--rise) rounded-md border-t-2 border-accent bg-[color-mix(in_srgb,var(--color-accent)_var(--fill),var(--color-bg))] p-5"
                >
                  <span className="block font-display text-[1.2rem] font-semibold">{st.name}</span>
                  <span className="block text-ink/80 text-[0.93rem] mt-2 leading-relaxed">{st.positioning}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="w-[min(1080px,92vw)] mx-auto py-24 grid lg:grid-cols-[1fr_1.5fr] gap-x-16 gap-y-10 items-start">
          <div className="lg:sticky lg:top-16">
            <h2 className="font-display font-semibold text-[clamp(1.8rem,3.8vw,2.8rem)] tracking-[-0.02em] leading-[1.08]">
              What you&apos;ll find out
            </h2>
            <Link
              href="/diagnostic/start"
              className={`inline-block mt-8 rounded-full bg-accent text-bg border border-accent font-semibold px-8 py-3.5 transition-colors hover:bg-transparent hover:text-accent ${FOCUS}`}
            >
              Start my diagnostic
            </Link>
          </div>
          <dl className="border-t border-rule">
            {DELIVERABLES.map((d) => (
              <div key={d.title} className="border-b border-rule py-6">
                <dt className="font-display text-[1.35rem] font-semibold tracking-[-0.01em]">{d.title}</dt>
                <dd className="text-muted text-[1rem] mt-1.5 leading-relaxed">{d.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-t border-rule">
          <div className="w-[min(1080px,92vw)] mx-auto py-14">
            <p className="text-muted text-[0.95rem] leading-relaxed max-w-[62ch]">
              You don&apos;t necessarily need more content. You need to understand what&apos;s
              preventing your existing content from creating more business. This diagnostic was built
              by{" "}
              <a
                href="https://www.graycontentstudio.co"
                className="text-accent hover:underline underline-offset-4"
              >
                Gray Content Studio
              </a>{" "}
              to find that out.
            </p>
          </div>
        </section>
      </main>
    </DiagnosticFrame>
  );
}
