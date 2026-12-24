import type { LandingKind, LandingPage } from "../landing";
import { SERVICE_PAGES } from "./services";
import { AUDIENCE_PAGES as CORE_AUDIENCE_PAGES } from "./audiences";
import { LOCAL_AUDIENCE_PAGES } from "./audiences-local";
import { LOCATION_PAGES } from "./locations";

/* The one place the three landing families are joined.

   Everything downstream — the three route files, the three hubs, the
   sitemap, the related-link resolver and the content test — reads from
   here, so adding a page means adding one object to one array and
   nothing else. The data files never import this module, which keeps
   the dependency one-directional and the cycle impossible. */

const AUDIENCE_PAGES: LandingPage[] = [...CORE_AUDIENCE_PAGES, ...LOCAL_AUDIENCE_PAGES];

export { SERVICE_PAGES, AUDIENCE_PAGES, LOCATION_PAGES };
export { HUB_GROUPS, type HubGroup } from "./groups";

export const ALL_LANDING_PAGES: LandingPage[] = [
  ...SERVICE_PAGES,
  ...AUDIENCE_PAGES,
  ...LOCATION_PAGES,
];

const BY_KIND: Record<LandingKind, LandingPage[]> = {
  service: SERVICE_PAGES,
  audience: AUDIENCE_PAGES,
  location: LOCATION_PAGES,
};

/** Slug lookup inside one family. Slugs are unique across all three
    (the content test enforces it), but the routes are separate, so a
    lookup is scoped to the family whose route is asking. */
export function getLandingPage(kind: LandingKind, slug: string): LandingPage | undefined {
  return BY_KIND[kind].find((p) => p.slug === slug);
}

/** Resolve a `relatedPages` slug from any family — which is what lets a
    service page link to a location page and back without either file
    knowing the other exists. */
export function findLandingPage(slug: string): LandingPage | undefined {
  return ALL_LANDING_PAGES.find((p) => p.slug === slug);
}

export function landingPagesOf(kind: LandingKind): LandingPage[] {
  return BY_KIND[kind];
}
