import type { Metadata } from "next";
import { FAQS } from "@/content/site";
import { Container } from "@/components/sections";
import { ButtonGold, SectionTitle } from "@/components/Buttons";
import { FaqList } from "./FaqList";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Pricing, process, timelines, revisions, travel, ownership — answers to the questions clients ask Gray Content Studio most.",
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="pt-40 pb-16">
        <Container>
          <h1 className="font-display font-semibold leading-[1.02] tracking-[-0.03em] text-[clamp(2.6rem,7vw,5.5rem)]">
            Answers, upfront
          </h1>
        </Container>
      </section>
      <section className="pb-28">
        <Container>
          <FaqList />
        </Container>
      </section>
      <section className="py-24 border-t border-rule bg-[radial-gradient(60%_80%_at_50%_100%,var(--color-accent-soft),transparent_60%)]">
        <Container className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <div>
            <SectionTitle>Something we didn&apos;t answer?</SectionTitle>
            <p className="text-muted text-[1.05rem] max-w-120 mt-5 leading-relaxed">
              Ask it with a line about your project and we&apos;ll reply within one business day.
            </p>
          </div>
          <ButtonGold href="/#contact">Ask us</ButtonGold>
        </Container>
      </section>
    </>
  );
}
