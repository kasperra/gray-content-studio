import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/content/articles";
import { Container } from "@/components/sections";
import { Eyebrow } from "@/components/Buttons";
import { Reveal } from "@/components/Reveal";
import { SITE_URL as SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Articles — Video Production Guides, Pricing & Strategy",
  description:
    "Straight answers on video production costs, process, and strategy — pricing breakdowns, format guides, and the playbooks behind the work, from Gray Content Studio.",
  alternates: { canonical: "/blog" },
};

/* Ordered so the index reads as a library rather than a feed. Categories
   not listed here still render, appended under the last group, so a new
   category never disappears from the index. */
const CATEGORY_ORDER = ["Hiring", "Pricing", "Strategy", "Process", "Events", "Local", "Social Media"];

export default function BlogIndexPage() {
  const posts = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));

  const seen = new Set<string>();
  const categories = [
    ...CATEGORY_ORDER.filter((c) => posts.some((p) => p.category === c)),
    ...posts.map((p) => p.category).filter((c) => !CATEGORY_ORDER.includes(c)),
  ].filter((c) => (seen.has(c) ? false : seen.add(c)));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Gray Content Studio Articles",
    url: `${SITE}/blog`,
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.description,
      datePublished: p.date,
      dateModified: p.updated ?? p.date,
      url: `${SITE}/blog/${p.slug}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-48 pb-10">
        <Container>
          <Eyebrow>Articles</Eyebrow>
          <h1 className="font-display font-semibold leading-[1.08] tracking-[-0.015em] text-[clamp(2.6rem,7vw,5.5rem)] mt-4">
            Straight answers
          </h1>
          <p className="text-muted text-[1.06rem] max-w-136 mt-6 leading-relaxed">
            What things cost, how the process runs, and what actually works — written to answer the
            question rather than to rank for it. Every price quoted comes from the same published
            rate card as the calculator.
          </p>
        </Container>
      </section>

      {categories.map((category) => {
        const inCategory = posts.filter((p) => p.category === category);
        return (
          <section key={category} className="py-14 border-t border-rule">
            <Container>
              <h2 className="font-display text-[clamp(1.4rem,3vw,2rem)] font-semibold">{category}</h2>
              <div className="grid lg:grid-cols-2 gap-6 mt-8">
                {inCategory.map((p, i) => (
                  <Reveal key={p.slug} delay={(i % 2) * 0.07}>
                    <Link
                      href={`/blog/${p.slug}`}
                      className="group flex h-full flex-col bg-surface border border-rule rounded-lg p-7 hover:border-accent/60 transition-colors"
                    >
                      <div className="flex items-center gap-3 text-[0.72rem] text-muted">
                        <span>{p.readMinutes} min read</span>
                        {p.updated && p.updated !== p.date && (
                          <span className="text-accent font-semibold uppercase tracking-[0.16em]">
                            Updated
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-[1.3rem] font-semibold mt-2.5 leading-snug transition-colors group-hover:text-accent">
                        {p.title}
                      </h3>
                      <p className="text-muted text-[0.94rem] mt-3 leading-relaxed grow">
                        {p.description}
                      </p>
                      <span className="text-accent text-[0.84rem] font-semibold mt-6 pt-5 border-t border-rule">
                        Read the answer →
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </Container>
          </section>
        );
      })}
    </>
  );
}
