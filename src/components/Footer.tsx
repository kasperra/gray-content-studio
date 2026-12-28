import Link from "next/link";
import { Wordmark } from "./Nav";
import { CAMPAIGNS } from "@/modules/campaigns/campaigns";

/* Running seasonal promotions, listed above the anchor links so the real pages
   stay together.

   Read from the code defaults rather than the config store, which keeps the
   footer a pure function — it renders on every public page, and most of those
   are fully static, so a database read here would buy nothing and risk making
   them dynamic. The tradeoff: switching a season off in Admin → Campaigns 404s
   the page immediately but leaves this link until the next deploy, so ending a
   season means setting `promoted: false` in campaigns.ts too. */
const campaignLinks = CAMPAIGNS.filter((c) => c.published && c.promoted).map((c) => ({
  href: `/${c.slug}`,
  label: c.title,
}));

const cols = [
  {
    title: "Studio",
    links: [
      /* The services hub, not the home page's #services anchor. Twenty
         service pages need a crawlable path from every public page, and an
         in-page anchor gives them none. */
      { href: "/services", label: "Services" },
      { href: "/work", label: "Work" },
      { href: "/process", label: "Process" },
      { href: "/pricing", label: "Pricing" },
      { href: "/event-coverage", label: "Event Coverage" },
      ...campaignLinks,
    ],
  },
  {
    title: "Explore",
    links: [
      { href: "/for", label: "Who We Work With" },
      { href: "/industries", label: "Industries" },
      { href: "/locations", label: "Service Areas" },
      { href: "/blog", label: "Articles" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/diagnostic", label: "Content Diagnostic" },
      { href: "/premiere", label: "Make a Trailer" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Clients",
    links: [
      { href: "/portal", label: "Client Portal" },
      { href: "/#contact", label: "Start a Project" },
    ],
  },
];

const legal = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
  { href: "/offer-terms", label: "Coupon Terms" },
];

export function Footer() {
  return (
    <footer className="border-t border-rule py-12">
      <div className="w-[min(1200px,92vw)] mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div>
            <Wordmark />
            <p className="text-muted text-[0.85rem] mt-3 max-w-[26rem]">
              Cinematic video production, editing, and animation for brands that demand to be watched.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-10">
            {cols.map((col) => (
              <div key={col.title}>
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-accent mb-3">{col.title}</p>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    /* Label first, with a space. `l.href + l.label` built keys
                       like "/pricingPricing", and a React key is serialised
                       into the flight payload in the HTML, where Googlebot
                       reads it as a URL and crawls it: Search Console logged
                       /pricingPricing as a 404 found on the site. Anything
                       path-shaped here becomes a real request. */
                    <li key={`${l.label} ${l.href}`}>
                      <Link href={l.href} className="text-[0.85rem] text-muted hover:text-ink transition-colors">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-10 pt-6 border-t border-rule">
          <p className="text-[0.8rem] text-muted">
            © {new Date().getFullYear()} Gray Content Studio. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-[0.8rem] text-muted hover:text-ink transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
