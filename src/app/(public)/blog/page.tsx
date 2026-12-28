import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/content/articles";
import { Container } from "@/components/sections";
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

      <section className="pt-40 pb-10">
        <Container>
          <h1 className="font-display font-semibold leading-[1.02] tracking-[-0.03em] text-[clamp(2.6rem,7vw,5.5rem)]">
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
          <section key={category} className="py-16 border-t border-rule">
            <Container className="grid lg:grid-cols-[1fr_2.4fr] gap-x-16 gap-y-7 items-start">
              <h2 className="lg:sticky lg:top-28 font-display text-[clamp(1.7rem,3.2vw,2.4rem)] font-semibold tracking-[-0.02em]">
                {category}
              </h2>
              <ul className="border-t border-rule">
                {inCategory.map((p) => (
                  <li key={p.slug} className="border-b border-rule">
                    <Link
                      href={`/blog/${p.slug}`}
                      className="group grid sm:grid-cols-[1fr_auto] gap-x-10 gap-y-2 py-6 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <h3 className="font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.01em] text-balance transition-colors group-hover:text-accent">
                        {p.title}
                      </h3>
                      <span className="text-muted text-[0.9rem] sm:text-right sm:pt-1">{p.readMinutes} min read</span>
                      <p className="text-muted text-[0.97rem] leading-relaxed max-w-[62ch]">{p.description}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        );
      })}
    </>
  );
}
