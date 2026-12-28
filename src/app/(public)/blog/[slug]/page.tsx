import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getBlogPost, type ArticleBlock } from "@/content/articles";
import { findLandingPage } from "@/content/pages";
import { landingHref } from "@/content/landing";
import { Container } from "@/components/sections";
import { ButtonGold, SectionTitle } from "@/components/Buttons";
import { Screen } from "@/components/Screen";
import { pageMedia } from "@/content/page-media";
import { Contents } from "./Contents";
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

const headingId = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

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
        <h2
          id={headingId(block.text)}
          className="font-display text-ink text-[clamp(1.6rem,3vw,2.2rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-balance mt-16 first:mt-0 scroll-mt-28"
        >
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
    case "table": {
      // Figures line up on the right; words read from the left.
      const figures = block.head.map((_, i) => i > 0 && block.rows.every((r) => /\d/.test(r[i] ?? "")));
      return (
        <div className="my-4 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <caption className="sr-only">{block.caption}</caption>
            <thead>
              <tr className="text-[0.92rem] font-semibold text-accent">
                {block.head.map((h, i) => (
                  <th
                    key={h}
                    scope="col"
                    className={`py-3 border-b border-rule ${i > 0 ? "pl-10" : ""} ${figures[i] ? "text-right" : ""}`}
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
                        i > 0 ? "pl-10 text-muted" : "text-ink/85"
                      } ${figures[i] ? "text-right whitespace-nowrap tabular-nums" : ""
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

  // The frame from whichever service this article supports, else a brand film.
  const media = pageMedia(related[0]?.slug ?? "", related.flatMap((r) => r.relatedWork ?? []));

  const contents = [
    { id: "answer", label: "The short answer" },
    ...post.blocks.flatMap((b) => (b.kind === "h2" ? [{ id: headingId(b.text), label: b.text }] : [])),
    { id: "questions", label: "Questions" },
  ];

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

      <div aria-hidden="true" className="read-progress fixed inset-x-0 top-0 z-[60] h-[3px] bg-accent" />

      <section className="pt-36 pb-20 overflow-clip">
        <Container className="grid lg:grid-cols-[1.3fr_1fr] gap-x-16 gap-y-12 items-center">
          <div>
            <p className="text-muted text-[0.95rem]">
              <Link href="/blog" className="underline decoration-rule underline-offset-4 transition-colors hover:text-accent">
                Articles
              </Link>{" "}
              / {post.category}
            </p>
            <h1 className="font-display font-semibold leading-[1.03] tracking-[-0.03em] text-balance text-[clamp(2.3rem,5.2vw,4.3rem)] mt-5">
              {post.title}
            </h1>
            <p className="text-muted text-[0.95rem] mt-6">
              {post.readMinutes} min read. Published {fmt(post.date)}
              {post.updated && post.updated !== post.date && <>, updated {fmt(post.updated)}</>}.
            </p>
          </div>
          <figure>
            <Screen media={media} glow priority className="aspect-4/3" />
            <figcaption className="relative text-muted text-[0.88rem] mt-3">{media.credit}</figcaption>
          </figure>
        </Container>
      </section>

      <section className="py-20 border-t border-rule">
        <Container className="grid lg:grid-cols-[1fr_2.6fr] gap-x-16 gap-y-12 items-start">
          <nav aria-label="In this article" className="hidden lg:block sticky top-28">
            <Contents items={contents} />
          </nav>

          <div className="max-w-[44rem]">
            {/* The answer, before the article. An assistant or a snippet reads the
                top of a page; a piece that buries its answer loses to a worse one
                that leads with it. */}
            <div id="answer" className="scroll-mt-28 pb-14 mb-14 border-b border-rule">
              <h2 className="article-question font-display text-accent text-[1.15rem] font-semibold leading-snug">
                {post.question}
              </h2>
              <p className="article-answer text-[clamp(1.2rem,2vw,1.45rem)] mt-4 leading-[1.55] tracking-[-0.005em] text-pretty">
                {post.answer}
              </p>
            </div>

            <div className="space-y-6 text-[1.08rem] leading-[1.8] text-ink/85">
              {post.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>

            {/* FAQs, with their own schema above. */}
            <div id="questions" className="scroll-mt-28 mt-20 pt-14 border-t border-rule">
              <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-[-0.02em]">Questions</h2>
              <div className="grid gap-9 mt-8">
                {post.faqs.map((f) => (
                  <div key={f.q}>
                    <h3 className="font-display text-[1.2rem] font-semibold leading-snug">{f.q}</h3>
                    <p className="text-muted text-[1.02rem] mt-2.5 leading-[1.75]">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Out to the money pages this article supports, which is the
          whole reason the article exists. */}
      {(related.length > 0 || further.length > 0) && (
        <section className="py-24 border-t border-rule">
          <Container className="grid lg:grid-cols-2 gap-x-20 gap-y-16">
            {[
              {
                title: "We can make this",
                links: related.map((r) => ({ href: landingHref(r), title: r.title, detail: "" })),
              },
              {
                title: "Keep reading",
                links: further.map((f) => ({ href: `/blog/${f.slug}`, title: f.title, detail: f.description })),
              },
            ]
              .filter((g) => g.links.length > 0)
              .map((g) => (
                <div key={g.title}>
                  <h2 className="font-display text-[clamp(1.7rem,3.2vw,2.4rem)] font-semibold tracking-[-0.02em]">{g.title}</h2>
                  <ul className="mt-6 border-t border-rule">
                    {g.links.map((l) => (
                      <li key={l.title} className="border-b border-rule">
                        <Link
                          href={l.href}
                          className="group block py-5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          <span className="font-display text-[1.2rem] font-semibold leading-snug tracking-[-0.01em] transition-colors group-hover:text-accent">
                            {l.title}
                          </span>
                          {l.detail && <span className="block text-muted text-[0.97rem] mt-1.5 leading-relaxed">{l.detail}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </Container>
        </section>
      )}

      <section className="py-24 border-t border-rule bg-[radial-gradient(60%_80%_at_50%_100%,var(--color-accent-soft),transparent_60%)]">
        <Container className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <SectionTitle className="max-w-[16ch]">Got a project like this in mind?</SectionTitle>
          <ButtonGold href="/#contact">Start a project</ButtonGold>
        </Container>
      </section>
    </article>
  );
}
