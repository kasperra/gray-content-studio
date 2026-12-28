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

/** A silent clip and its still, cut by scripts/build-reel.sh. */
const clip = (name: string, credit: string): Media => ({
  still: `/img/reel/${name}.jpg`,
  video: `/video/preview/${name}.mp4`,
  credit,
});

const DOMINION = "Dominion Energy";
const CCWA = "Community College Workforce Alliance";
const LL = "LL Flooring";
const ESSENTIAL = "Essential Elements";
const HAIR = "Hair La Vie";
const GIGANTIC = "Gigantic";

/** Pages that would otherwise repeat a neighbour's footage. The hubs list them
    side by side, so within a section every row shows a different shot
    (checked in reel.test.ts). */
const OWN_SHOT: Record<string, Media> = {
  // Services
  "video-production": clip("dominion-boat", DOMINION),
  "corporate-video": clip("ccwa-walk", CCWA),
  "livestream-production": clip("gigantic", GIGANTIC),
  "explainer-videos": clip("essential-lab", ESSENTIAL),
  "product-videos": clip("essential-pouch", ESSENTIAL),
  "testimonial-videos": clip("ccwa-interview", CCWA),
  "recruitment-videos": clip("ccwa-meeting", CCWA),
  "training-videos": clip("ccwa-training", CCWA),
  "real-estate-video": clip("ll-home", LL),
  headshots: clip("gigantic-portrait", GIGANTIC),
  "product-photography": clip("hair-product", HAIR),
  "social-media-management": clip("blake-street", "Michael Blake for Congress"),
  // Who we work with
  "franchise-marketers": clip("ll-home", LL),
  realtors: clip("ll-home", LL),
  "senior-living": clip("1md-hikers", "1MD Nutrition"),
  "schools-colleges": clip("ccwa-training", CCWA),
  "ecommerce-brands": clip("hair-product", HAIR),
  "amazon-sellers": clip("essential-pouch", ESSENTIAL),
  "saas-marketers": SERVICE_MEDIA["/services/motion-graphics"],
  podcasters: SERVICE_MEDIA["/services/podcast-production"],
  "course-creators": clip("gigantic-portrait", GIGANTIC),
  // Service areas
  "chesterfield-va": clip("ll-home", LL),
  "glen-allen-va": clip("ccwa-walk", CCWA),
  "midlothian-va": clip("dominion-boat", DOMINION),
  "petersburg-va": clip("ccwa-training", CCWA),
  "virginia-beach-va": clip("dominion-boat", DOMINION),
  "hampton-roads": clip("dominion-truck", DOMINION),
  // Industries
  "real-estate": clip("ll-home", LL),
  automotive: clip("dominion-truck", DOMINION),
};

/** The frame that opens a page: its own if it has one, else the first film
    among the projects it cites, else that project's still. Always credited to
    the real client, so it never passes for a job we didn't do. */
export function pageMedia(slug: string, work: string[] = []): Media {
  const own = SERVICE_MEDIA[`/services/${slug}`] ?? OWN_SHOT[slug] ?? EVENT_MEDIA[slug];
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
