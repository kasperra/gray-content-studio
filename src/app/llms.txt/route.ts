import { LEGAL } from "@/content/legal";
import { landingHref, LANDING_HUB_LABEL, type LandingKind } from "@/content/landing";
import { landingPagesOf } from "@/content/pages";
import { BLOG_POSTS } from "@/content/articles";
import { CASE_STUDIES } from "@/content/case-studies";
import { EVENT_PACKAGES, PACKAGES } from "@/content/site";
import { SITE_URL } from "@/lib/site";

/* /llms.txt — a plain-text map of the site for AI assistants.

   A convention some assistants and agents read, not a ranking signal;
   Google does not use it. It is generated from the same data as the
   pages, so it costs nothing to keep accurate. */

export const dynamic = "force-static";

const KINDS: LandingKind[] = ["service", "audience", "location"];

export function GET() {
  const link = (title: string, path: string, note: string) =>
    `- [${title}](${SITE_URL}${path}): ${note}`;

  const body = [
    "# Gray Content Studio",
    "",
    `> Video production, photography and editing studio at ${LEGAL.street}, ${LEGAL.city}, ${LEGAL.state} ${LEGAL.zip}. Serves Virginia and Washington, DC on site, and edits remotely for clients anywhere. Rates are published. Contact: ${LEGAL.email}`,
    "",
    "## Packages",
    ...[...PACKAGES, ...EVENT_PACKAGES].map((p) => `- ${p.name}, ${p.price}: ${p.tagline}`),
    "",
    "## Start here",
    link("Pricing calculator", "/pricing", "build an itemized estimate from the full rate card"),
    link("Event coverage", "/event-coverage", "event photo and video packages"),
    link("Process", "/process", "how a project runs"),
    link("FAQ", "/faq", "turnaround, revisions, ownership and travel"),
    ...KINDS.flatMap((kind) => [
      "",
      `## ${LANDING_HUB_LABEL[kind]}`,
      ...landingPagesOf(kind).map((p) => link(p.title, landingHref(p), p.description)),
    ]),
    "",
    "## Guides",
    ...BLOG_POSTS.map((p) => link(p.title, `/blog/${p.slug}`, p.question)),
    "",
    "## Case studies",
    ...CASE_STUDIES.map((c) => link(`${c.client}: ${c.title}`, `/work/${c.slug}`, c.summary)),
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
