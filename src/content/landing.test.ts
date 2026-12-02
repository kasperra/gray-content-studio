import assert from "node:assert/strict";
import { ALL_LANDING_PAGES, HUB_GROUPS, landingPagesOf } from "./pages";
import { landingHref, type LandingKind } from "./landing";
import { BLOG_POSTS } from "./articles";
import { CASE_STUDIES } from "./case-studies";
import { INDUSTRIES } from "./site";
import { findService } from "../modules/pricing/data";

/* ============================================================
   Guards for the sixty-one landing pages and nineteen articles.

   These pages carry prices, cross-links and schema, and they are
   generated from data rather than hand-written, so the failure mode
   is not a broken build — it is a page that quietly advertises a
   rate the calculator no longer has, or links to a slug that no
   longer exists, and nobody notices for months. Nothing runs these
   in CI, so run `npm test` after touching the rate card, the case
   studies, the industries list, or any of the content/pages files.
   ============================================================ */

const KINDS: LandingKind[] = ["service", "audience", "location"];
const slugs = new Set(ALL_LANDING_PAGES.map((p) => p.slug));
const articleSlugs = new Set(BLOG_POSTS.map((p) => p.slug));
const caseSlugs = new Set(CASE_STUDIES.map((c) => c.slug));
const industrySlugs = new Set(INDUSTRIES.map((i) => i.slug));

const words = (s: string) => s.trim().split(/\s+/).length;

/* ---- 1. Identity ---- */

assert.equal(
  slugs.size,
  ALL_LANDING_PAGES.length,
  "landing slugs must be unique across all three families — they share one link resolver (findLandingPage), so a duplicate silently resolves to whichever family loads first",
);

for (const page of ALL_LANDING_PAGES) {
  const where = `${page.kind}/${page.slug}`;
  assert.match(
    page.slug,
    /^[a-z0-9]+(-[a-z0-9]+)*$/,
    `${where}: slug must be lowercase kebab-case — it becomes a URL`,
  );
  assert.equal(
    landingHref(page),
    `/${page.kind === "service" ? "services" : page.kind === "audience" ? "for" : "locations"}/${page.slug}`,
    `${where}: href must match its family's route`,
  );
}

const titles = ALL_LANDING_PAGES.map((p) => p.title);
assert.equal(
  new Set(titles).size,
  titles.length,
  "two landing pages share a <title>, which makes them compete for the same result instead of covering more ground",
);

/* ---- 2. The answer block, which is the whole AEO premise ---- */

for (const page of ALL_LANDING_PAGES) {
  const where = `${page.kind}/${page.slug}`;
  assert.ok(page.question.endsWith("?"), `${where}: question must be a question`);
  const n = words(page.answer);
  assert.ok(
    n >= 25 && n <= 110,
    `${where}: answer is ${n} words — aim for 40 to 70. Under 25 is not an answer; over 110 stops being liftable as one`,
  );
  assert.ok(page.facts.length >= 3, `${where}: needs at least 3 facts in the answer block`);
  assert.ok(
    page.description.length >= 70 && page.description.length <= 320,
    `${where}: meta description is ${page.description.length} characters`,
  );
}

/* ---- 3. Enough page to deserve indexing ---- */

for (const page of ALL_LANDING_PAGES) {
  const where = `${page.kind}/${page.slug}`;
  assert.ok(page.sections.length >= 3, `${where}: needs at least 3 body sections`);
  assert.ok(page.deliverables.length >= 3, `${where}: needs at least 3 deliverables`);
  assert.ok(page.faqs.length >= 3, `${where}: needs at least 3 FAQs`);
  for (const s of page.sections) {
    /* Weight counts the bullets too. A section that introduces a list in
       two sentences and then carries four specific bullets is not thin —
       it is the shape of the most useful sections on these pages. What is
       thin is a heading with a sentence under it and nothing else. */
    const weight = words(s.body) + words((s.bullets ?? []).join(" "));
    assert.ok(
      weight >= 45,
      `${where}: section "${s.heading}" is thin at ${weight} words including bullets`,
    );
  }
}

/* ---- 4. FAQs must not compete with each other.

        Every landing page emits its own FAQPage. Two pages asking the
        same question are two pages bidding for one answer slot, which
        is strictly worse than one page asking it and another asking
        something new. ---- */

const askedBy = new Map<string, string>();
for (const page of ALL_LANDING_PAGES) {
  for (const faq of page.faqs) {
    const key = faq.q.toLowerCase().replace(/[^a-z0-9 ]/g, "").trim();
    const prior = askedBy.get(key);
    assert.equal(
      prior,
      undefined,
      `duplicate FAQ question "${faq.q}" on ${page.kind}/${page.slug} — already asked on ${prior}`,
    );
    askedBy.set(key, `${page.kind}/${page.slug}`);
    assert.ok(
      words(faq.a) >= 15,
      `${page.kind}/${page.slug}: answer to "${faq.q}" is too short to be useful`,
    );
  }
}

/* ---- 5. Every cross-reference resolves.

        A dead slug does not throw — the renderer filters it out — so
        the page just quietly loses a link it was supposed to have. ---- */

for (const page of ALL_LANDING_PAGES) {
  const where = `${page.kind}/${page.slug}`;
  for (const slug of page.relatedPages ?? []) {
    assert.ok(slugs.has(slug), `${where}: relatedPages "${slug}" is not a landing page`);
    assert.notEqual(slug, page.slug, `${where}: relatedPages links to itself`);
  }
  for (const slug of page.relatedWork ?? []) {
    assert.ok(caseSlugs.has(slug), `${where}: relatedWork "${slug}" is not a case study`);
  }
  for (const slug of page.industries ?? []) {
    assert.ok(industrySlugs.has(slug), `${where}: industries "${slug}" is not an industry`);
  }
  for (const slug of page.articles ?? []) {
    assert.ok(articleSlugs.has(slug), `${where}: articles "${slug}" is not a blog post`);
  }
}

/* ---- 6. Every priced line item still exists on the rate card.

        This is the check that matters most. The price tables are
        rendered from modules/pricing/data.ts by id, so renaming or
        removing a rate-card line here removes a table row there with
        no error — the page simply shows fewer prices than it was
        written to show. ---- */

for (const page of ALL_LANDING_PAGES) {
  for (const id of page.rateIds ?? []) {
    assert.ok(
      findService(id),
      `${page.kind}/${page.slug}: rateId "${id}" is no longer on the rate card — the price table silently drops it`,
    );
  }
}

/* ---- 7. Location pages carry what makes them not a doorway page ---- */

for (const page of landingPagesOf("location")) {
  assert.ok(page.place, `locations/${page.slug}: needs a place`);
  assert.ok(page.region, `locations/${page.slug}: needs a region for areaServed and LocalBusiness`);
  const prose = [
    page.answer,
    ...page.sections.map((s) => `${s.heading} ${s.body} ${(s.bullets ?? []).join(" ")}`),
    ...page.faqs.map((f) => `${f.q} ${f.a}`),
  ].join(" ");
  /* Matched on the place's core name, because the copy reads "Henrico" where
     `place` is "Henrico County" — and asking for two mentions rather than one,
     since a single passing reference is exactly what a swapped-city template
     produces. A page that genuinely discusses its market mentions it
     repeatedly without trying. */
  const core = page.place!.replace(/ County$/, "").replace(/,.*$/, "");
  const mentions = prose.split(core).length - 1;
  assert.ok(
    mentions >= 2,
    `locations/${page.slug}: copy mentions ${core} ${mentions} time(s) — a local page that barely names its market is a doorway page`,
  );
}

/* ---- 8. Hub grouping covers every page exactly once ---- */

for (const kind of KINDS) {
  const pages = landingPagesOf(kind);
  const named = HUB_GROUPS[kind].flatMap((g) => g.slugs);
  assert.equal(
    new Set(named).size,
    named.length,
    `${kind} hub groups name a page twice, so it renders twice`,
  );
  for (const slug of named) {
    assert.ok(
      pages.some((p) => p.slug === slug),
      `${kind} hub group names "${slug}", which is not a ${kind} page`,
    );
  }
  for (const page of pages) {
    assert.ok(
      named.includes(page.slug),
      `${kind}/${page.slug} is in no hub group — it still renders in the leftovers, but under the wrong heading`,
    );
  }
}

/* ---- 9. Articles ---- */

assert.equal(
  articleSlugs.size,
  BLOG_POSTS.length,
  "two articles share a slug, so one of them is unreachable",
);

for (const post of BLOG_POSTS) {
  const where = `blog/${post.slug}`;
  assert.match(post.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, `${where}: slug must be kebab-case`);
  assert.ok(post.question.endsWith("?"), `${where}: question must be a question`);
  const n = words(post.answer);
  assert.ok(n >= 25 && n <= 110, `${where}: answer is ${n} words — aim for 40 to 70`);
  assert.ok(post.blocks.length >= 4, `${where}: needs at least 4 blocks`);
  assert.ok(post.faqs.length >= 3, `${where}: needs at least 3 FAQs`);
  assert.match(post.date, /^\d{4}-\d{2}-\d{2}$/, `${where}: date must be ISO`);
  if (post.updated) {
    assert.match(post.updated, /^\d{4}-\d{2}-\d{2}$/, `${where}: updated must be ISO`);
    assert.ok(
      post.updated >= post.date,
      `${where}: updated (${post.updated}) is before published (${post.date}), which would publish a dateModified in the past`,
    );
  }
  for (const slug of post.related ?? []) {
    assert.ok(slugs.has(slug), `${where}: related "${slug}" is not a landing page`);
  }
  for (const slug of post.articles ?? []) {
    assert.ok(articleSlugs.has(slug), `${where}: articles "${slug}" is not an article`);
    assert.notEqual(slug, post.slug, `${where}: links to itself as further reading`);
  }
  for (const block of post.blocks) {
    if (block.kind === "table") {
      for (const row of block.rows) {
        assert.equal(
          row.length,
          block.head.length,
          `${where}: table row [${row.join(", ")}] has ${row.length} cells against ${block.head.length} headers`,
        );
      }
    }
  }
}

/* ---- 10. Case studies point at the services that produced them.

        The sidebar renders these as links and filters out anything that
        does not resolve, so a renamed service page would quietly empty
        the card on a case study rather than break a build. ---- */

const serviceSlugs = new Set(landingPagesOf("service").map((p) => p.slug));
let casesWithServices = 0;
for (const cs of CASE_STUDIES) {
  if (!cs.services?.length) continue;
  casesWithServices += 1;
  assert.equal(
    new Set(cs.services).size,
    cs.services.length,
    `work/${cs.slug}: lists the same service twice`,
  );
  for (const slug of cs.services) {
    assert.ok(
      serviceSlugs.has(slug),
      `work/${cs.slug}: services "${slug}" is not a service page`,
    );
  }
}
assert.ok(
  casesWithServices >= CASE_STUDIES.length - 1,
  `only ${casesWithServices} of ${CASE_STUDIES.length} case studies name the services behind them — the ones that do not are a dead end for a visitor who liked the work`,
);

/* ---- 11. The link graph has no orphans.

        A page reachable only from its hub and the sitemap is the exact
        shape that gets crawled and left as discovered-but-not-indexed,
        which is what happened to five of the eight industry pages
        before /industries existed. Every landing page must be named by
        at least one other page or article. ---- */

const inbound = new Map<string, number>();
for (const slug of slugs) inbound.set(slug, 0);
const credit = (slug: string) => inbound.set(slug, (inbound.get(slug) ?? 0) + 1);
for (const page of ALL_LANDING_PAGES) for (const s of page.relatedPages ?? []) credit(s);
for (const post of BLOG_POSTS) for (const s of post.related ?? []) credit(s);

const orphans = [...inbound.entries()].filter(([, n]) => n === 0).map(([s]) => s);
assert.deepEqual(
  orphans,
  [],
  `these landing pages have no inbound link from any other page or article: ${orphans.join(", ")}`,
);

/* Articles get the same treatment, from pages and from each other. */
const articleInbound = new Map<string, number>();
for (const slug of articleSlugs) articleInbound.set(slug, 0);
for (const page of ALL_LANDING_PAGES)
  for (const s of page.articles ?? [])
    articleInbound.set(s, (articleInbound.get(s) ?? 0) + 1);
for (const post of BLOG_POSTS)
  for (const s of post.articles ?? [])
    articleInbound.set(s, (articleInbound.get(s) ?? 0) + 1);

const orphanArticles = [...articleInbound.entries()].filter(([, n]) => n === 0).map(([s]) => s);
assert.deepEqual(
  orphanArticles,
  [],
  `these articles are linked from nowhere but /blog: ${orphanArticles.join(", ")}`,
);

console.log(
  `landing: ${ALL_LANDING_PAGES.length} pages (${landingPagesOf("service").length} services, ${landingPagesOf("audience").length} audiences, ${landingPagesOf("location").length} locations), ${BLOG_POSTS.length} articles, ${askedBy.size} unique FAQs — all checks passed`,
);
