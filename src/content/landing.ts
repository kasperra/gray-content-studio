/* ============================================================
   LANDING PAGE CONTRACT — the shape behind every money page.

   Three families of search-intent pages all render through one
   layout (components/LandingPage.tsx), the same way every
   seasonal campaign renders through CampaignPage.tsx:

     service   → /services/<slug>        "video production company"
     audience  → /for/<slug>             "videographer for wedding planners"
     location  → /locations/<slug>       "video production richmond va"

   The file is pure and import-free on purpose. The data arrays in
   content/pages/* import these types; nothing here imports them,
   so there is no cycle and a page can be type-checked without
   pulling the whole content set in.

   Writing rules, because these pages exist to be *answers*:

   - `answer` is the AEO/GEO payload: 40–70 words, no preamble, no
     "we believe", written so an assistant or a featured snippet can
     lift it verbatim and be correct. It must name a real number
     wherever a number exists, because an answer without one loses
     to an answer with one.
   - `question` is the literal query the page is built to win. It is
     rendered as a heading above `answer`, which is what makes the
     pair extractable rather than just prose.
   - `facts` are the hard specifics (price floor, turnaround, radius).
     They render as a definition list and become the page's
     structured data, so vague entries are worse than none.
   - Every page needs at least three `faqs` that no other page in the
     set asks, since each landing page emits its own FAQPage and
     identical questions across pages compete with each other.
   ============================================================ */

/** One expandable block of real copy. `bullets` render under `body`. */
export type LandingSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

/** A named deliverable — what physically arrives, not a benefit. */
export type LandingDeliverable = {
  name: string;
  detail: string;
};

/** A hard fact rendered as a <dt>/<dd> pair and reused in JSON-LD. */
export type LandingFact = {
  label: string;
  value: string;
};

export type LandingFaq = {
  q: string;
  a: string;
};

/** An ordered step, rendered as a list and emitted as HowTo schema. */
export type LandingStep = {
  name: string;
  text: string;
};

export type LandingKind = "service" | "audience" | "location";

export type LandingPage = {
  slug: string;
  kind: LandingKind;

  /* ---- Search metadata ---- */
  /** <title>, minus the " — Gray Content Studio" template suffix. */
  title: string;
  /** Meta description. Lead with the offer and a price where one exists. */
  description: string;

  /* ---- Above the fold ---- */
  eyebrow: string;
  h1: string;
  lede: string;
  /** Hero button label. Defaults to "Get a Quote" when omitted. */
  ctaLabel?: string;

  /* ---- The answer block ---- */
  question: string;
  answer: string;
  facts: LandingFact[];

  /* ---- The body ---- */
  sections: LandingSection[];
  deliverables: LandingDeliverable[];
  steps?: LandingStep[];

  /** Rate-card service ids (modules/pricing/data.ts) to price in a table.
      Reading ids rather than restating prices means the page can never
      advertise a rate the calculator and the proposal builder disagree with. */
  rateIds?: string[];
  /** Headline price, e.g. "from $1,400". Shown in the hero and in Offer schema. */
  priceFrom?: string;

  /* ---- Internal link mesh ---- */
  /** Case-study slugs from content/case-studies.ts. */
  relatedWork?: string[];
  /** Slugs of other pages in the whole landing set, any family. */
  relatedPages?: string[];
  /** Industry slugs from content/site.ts INDUSTRIES. */
  industries?: string[];
  /** Blog slugs from content/articles.ts. */
  articles?: string[];

  /* ---- The page's own FAQPage block ---- */
  /** At least three questions no other page in the set asks. Each landing
      page emits its own FAQPage schema, so repeating a question across pages
      makes them compete for the same answer slot instead of covering more
      ground. content/landing.test.ts fails on a duplicate. */
  faqs: LandingFaq[];

  /* ---- Location-only ---- */
  /** City/region named in areaServed and in the local copy. */
  place?: string;
  /** "Richmond, VA" style — used in the LocalBusiness/Service schema. */
  region?: string;
};

/** The public URL for a landing page, by family. One place, so the
    sitemap, the breadcrumbs, the JSON-LD and every internal link can
    never drift apart. */
export function landingHref(page: Pick<LandingPage, "kind" | "slug">): string {
  switch (page.kind) {
    case "service":
      return `/services/${page.slug}`;
    case "audience":
      return `/for/${page.slug}`;
    case "location":
      return `/locations/${page.slug}`;
  }
}

/** Hub URL for a family, used by breadcrumbs and the "see all" links. */
export function landingHubHref(kind: LandingKind): string {
  return kind === "service" ? "/services" : kind === "audience" ? "/for" : "/locations";
}

export const LANDING_HUB_LABEL: Record<LandingKind, string> = {
  service: "Services",
  audience: "Who We Work With",
  location: "Service Areas",
};
