import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getBlogPost, type ArticleBlock } from "@/content/articles";
import { findLandingPage } from "@/content/pages";
import { landingHref } from "@/content/landing";
import { Container } from "@/components/sections";
import { Eyebrow, ButtonGold } from "@/components/Buttons";
import { SITE_URL as SITE } from "@/lib/site";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = getBlogPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${SITE}/blog/${post.slug}`,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
    },
  };
}

function fmt(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/* Blocks render as real HTML elements rather than styled divs, because the
   structure is the point: headings, lists and tables are how a crawler and
   an assistant navigate a long article, and a wall of <p> gives them
   nothing to navigate by. */
function Block({ block }: { block: ArticleBlock }) {
  switch (block.kind) {
    case "h2":
      return (
        <h2 className="font-display text-[clamp(1.4rem,2.8vw,1.95rem)] font-semibold leading-snug mt-12 first:mt-0">
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="font-display text-[1.15rem] font-semibold mt-9">{block.text}</h3>
      );
    case "p":
      return <p>{block.text}</p>;
    case "ul":
      return (
        <ul className="space-y-2.5 my-2">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="text-accent shrink-0" aria-hidden="true">
                —
              </span>
              <span className="text-muted">{item}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="space-y-3 my-2">
          {block.items.map((item, i) => (
            <li key={item} className="flex gap-4">
              <span className="font-display text-accent shrink-0" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-muted">{item}</span>
            </li>
          ))}
        </ol>
      );
    case "note":
      return (
        <aside className="rounded-lg border border-rule bg-surface p-6 text-muted text-[0.97rem] leading-relaxed my-4">
          {block.text}
        </aside>
      );
    case "table":
      return (
        <div className="my-4 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <caption className="sr-only">{block.caption}</caption>
            <thead>
              <tr className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-accent">
                {block.head.map((h, i) => (
                  <th
                    key={h}
                    scope="col"
                    className={`py-3 border-b border-rule ${i > 0 ? "text-right" : ""}`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")}>
                  {row.map((cell, i) => (
                    <td
                      key={`${row[0]}-${i}`}
                      className={`py-3.5 border-b border-rule text-[0.94rem] ${
                        i > 0 ? "text-muted text-right whitespace-nowrap" : "text-ink/85"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getBlogPost((await params).slug);
  if (!post) notFound();

  const related = (post.related ?? [])
    .map(findLandingPage)
    .filter((p): p is NonNullable<ReturnType<typeof findLandingPage>> => Boolean(p));

  const further = (post.articles ?? [])
    .map(getBlogPost)
    .filter((p): p is NonNullable<ReturnType<typeof getBlogPost>> => Boolean(p));

  /* Article plus FAQPage plus breadcrumbs in one graph. The Article node
     carries dateModified, which is what stops a pricing piece from being
     read as stale, and the FAQPage gives each article its own answer
     surface rather than leaning on /faq for all of them. */
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${SITE}/blog/${post.slug}`,
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        articleSection: post.category,
        author: { "@type": "Organization", name: "Gray Content Studio", url: SITE },
        publisher: { "@id": `${SITE}/#org` },
        mainEntityOfPage: `${SITE}/blog/${post.slug}`,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".article-question", ".article-answer"],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE}/blog/${post.slug}#faq`,
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `${SITE}/blog/${post.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-48 pb-10">
        <Container className="max-w-176">
          <Eyebrow>
            <Link href="/blog" className="hover:text-ink transition-colors">
              {post.category}
            </Link>{" "}
            · {post.readMinutes} min read
          </Eyebrow>
          <h1 className="font-display font-semibold leading-[1.1] tracking-[-0.015em] text-[clamp(2.1rem,5.2vw,3.8rem)] mt-4">
            {post.title}
          </h1>
          <p className="text-muted text-[0.86rem] mt-5">
            Published {fmt(post.date)}
            {post.updated && post.updated !== post.date && <> · Updated {fmt(post.updated)}</>}
          </p>
        </Container>
      </section>

      {/* The answer, before the article. An assistant or a snippet reads the
          top of a page; a piece that buries its answer loses to a worse one
          that leads with it. */}
      <section className="pb-12">
        <Container className="max-w-176">
          <div className="rounded-lg border border-accent/35 bg-accent-soft p-7 sm:p-8">
            <h2 className="article-question font-display text-[1.2rem] font-semibold leading-snug">
              {post.question}
            </h2>
            <p className="article-answer text-ink/90 text-[1.02rem] mt-3.5 leading-relaxed">
              {post.answer}
            </p>
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container className="max-w-176">
          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-ink/85">
            {post.blocks.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>

          {/* FAQs, with their own schema above. */}
          <div className="mt-16 pt-10 border-t border-rule">
            <Eyebrow>Questions</Eyebrow>
            <div className="grid gap-8 mt-6">
              {post.faqs.map((f) => (
                <div key={f.q}>
                  <h2 className="font-display text-[1.1rem] font-semibold leading-snug">{f.q}</h2>
                  <p className="text-muted text-[0.97rem] mt-2.5 leading-[1.75]">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Out to the money pages this article supports, which is the
              whole reason the article exists. */}
          {related.length > 0 && (
            <div className="mt-14 pt-10 border-t border-rule">
              <Eyebrow>Related services</Eyebrow>
              <ul className="mt-5 grid sm:grid-cols-2 gap-x-10 gap-y-3">
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={landingHref(p)}
                      className="text-[0.97rem] text-ink/85 hover:text-accent transition-colors"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {further.length > 0 && (
            <div className="mt-14 pt-10 border-t border-rule">
              <Eyebrow>Keep reading</Eyebrow>
              <ul className="mt-5 space-y-4">
                {further.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="group block">
                      <span className="font-display text-[1.08rem] font-semibold transition-colors group-hover:text-accent">
                        {p.title}
                      </span>
                      <span className="block text-muted text-[0.9rem] mt-1 leading-relaxed">
                        {p.description}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-14 pt-8 border-t border-rule flex flex-wrap items-center justify-between gap-6">
            <Link href="/blog" className="text-muted text-[0.9rem] hover:text-ink transition-colors">
              ← All articles
            </Link>
            <ButtonGold href="/#contact">Start a Project</ButtonGold>
          </div>
        </Container>
      </section>
    </article>
  );
}
