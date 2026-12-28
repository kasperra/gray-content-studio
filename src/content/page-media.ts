import { CASE_STUDIES } from "./case-studies";
import { FILMS, SERVICE_MEDIA, type Media } from "./reel";

/* Kept apart from reel.ts, which client components import: this needs every
   case study, and the browser doesn't. */

/** Pages our event stills suit better than any film. */
const EVENT_MEDIA: Record<string, Media> = {
  "event-coordinators": { still: "/img/events/room.jpg", credit: "Dinner event coverage" },
  "venue-managers": { still: "/img/events/bar.jpg", credit: "Dinner event coverage" },
  "wedding-planners": { still: "/img/events/service.jpg", credit: "Dinner event coverage" },
  "restaurant-owners": { still: "/img/events/plating.jpg", credit: "Dinner event coverage" },
  "breweries-wineries": { still: "/img/events/bar.jpg", credit: "Dinner event coverage" },
  restaurants: { still: "/img/events/plating.jpg", credit: "Dinner event coverage" },
};

/** The frame that opens a page: its own if it has one, else the first film
    among the projects it cites, else that project's still. Always credited to
    the real client, so it never passes for a job we didn't do. */
export function pageMedia(slug: string, work: string[] = []): Media {
  const own = SERVICE_MEDIA[`/services/${slug}`] ?? EVENT_MEDIA[slug];
  if (own) return own;
  const cs = CASE_STUDIES.find((c) => c.slug === (work.find((w) => FILMS.has(w)) ?? work[0]));
  if (!cs?.image) return SERVICE_MEDIA["/services/brand-films"];
  if (!FILMS.has(cs.slug)) return { still: cs.image, credit: cs.client };
  return { still: `/img/reel/${cs.slug}.jpg`, video: `/video/preview/${cs.slug}.mp4`, credit: cs.client };
}

/** The closest work we have for each industry. */
export const INDUSTRY_WORK: Record<string, string[]> = {
  contractors: ["ll-flooring", "dominion-energy"],
  restaurants: ["visit-tappahannock", "essential-elements"],
  medical: ["anthem", "1md-nutrition"],
  "real-estate": ["ll-flooring", "visit-tappahannock"],
  automotive: ["exxonmobil", "ll-flooring"],
  gyms: ["essential-elements", "1md-nutrition"],
  saas: ["gigantic", "vpap"],
  ecommerce: ["hair-la-vie", "1md-nutrition"],
};
