import type { LandingKind } from "../landing";

/* How each hub divides its family into sections.

   These live in the content layer rather than inside the three route
   files so content/landing.test.ts can check them: every slug named here
   must exist, and every page must be named exactly once. Left in the
   route files, a typo'd slug would silently drop a page into the
   leftovers bucket and a duplicate would render a page twice, and
   neither is visible without reading the rendered hub.

   LandingHub still appends anything unnamed under the last group, so a
   page added without touching this file stays reachable — the test is
   what turns that safety net into a reminder rather than a hiding place. */

export type HubGroup = { title: string; note: string; slugs: string[] };

export const HUB_GROUPS: Record<LandingKind, HubGroup[]> = {
  service: [
    {
      title: "Production",
      note: "Work that needs a crew, a camera, and a day — priced from a half day at $500.",
      slugs: [
        "video-production",
        "commercial-production",
        "brand-films",
        "corporate-video",
        "drone-video",
        "livestream-production",
      ],
    },
    {
      title: "Post-production",
      note: "Footage you already have, or footage we shot, turned into something finished.",
      slugs: ["video-editing", "motion-graphics", "podcast-production"],
    },
    {
      title: "Video by purpose",
      note: "The same craft, built around a specific job the video has to do.",
      slugs: [
        "explainer-videos",
        "product-videos",
        "testimonial-videos",
        "social-media-video",
        "recruitment-videos",
        "training-videos",
        "real-estate-video",
      ],
    },
    {
      title: "Photography and ongoing work",
      note: "Stills shot to match the motion, and the management that keeps a calendar full.",
      slugs: ["photography", "headshots", "product-photography", "social-media-management"],
    },
  ],
  audience: [
    {
      title: "Events and production",
      note: "People whose work is already a production, who need the content side covered.",
      slugs: ["wedding-planners", "event-coordinators", "photoshoot-producers", "venue-managers"],
    },
    {
      title: "Marketing and agencies",
      note: "Teams buying creative against a number, a calendar, or a client.",
      slugs: [
        "advertising-managers",
        "marketing-directors",
        "ad-agencies",
        "pr-firms",
        "franchise-marketers",
        "corporate-communications",
      ],
    },
    {
      title: "Property, people and place",
      note: "Businesses that sell a location, a team, or a local reputation.",
      slugs: ["realtors", "property-managers", "hr-recruiting", "restaurant-owners", "gyms-studios"],
    },
    {
      title: "Regulated and professional",
      note: "Work where a reviewer, a release or a safety rule shapes the shoot before the camera does.",
      slugs: ["law-firms", "financial-firms", "senior-living", "schools-colleges", "associations"],
    },
    {
      title: "Makers and builders",
      note: "Businesses whose best proof is the work itself, often only filmable at one moment.",
      slugs: ["manufacturers", "home-builders", "breweries-wineries"],
    },
    {
      title: "Products and software",
      note: "Creative judged on conversion, and product video that has to survive a roadmap.",
      slugs: ["ecommerce-brands", "amazon-sellers", "startup-founders", "saas-marketers"],
    },
    {
      title: "Creators, causes and campaigns",
      note: "Work with a publishing schedule, a mission, or an election date attached.",
      slugs: [
        "podcasters",
        "youtubers-creators",
        "authors-speakers",
        "course-creators",
        "nonprofit-directors",
        "political-campaigns",
      ],
    },
  ],
  location: [
    {
      title: "Metro Richmond",
      note: "Inside or close to the included travel radius — effectively a local shoot.",
      slugs: [
        "richmond-va",
        "henrico-va",
        "chesterfield-va",
        "short-pump-va",
        "glen-allen-va",
        "midlothian-va",
        "ashland-va",
        "petersburg-va",
      ],
    },
    {
      title: "Central and coastal Virginia",
      note: "An hour to two hours out, where a full day absorbs the travel far better than a half.",
      slugs: [
        "williamsburg-va",
        "charlottesville-va",
        "fredericksburg-va",
        "virginia-beach-va",
        "norfolk-va",
        "hampton-roads",
      ],
    },
    {
      title: "The DC corridor",
      note: "Where the airspace rules genuinely change what is possible — read these before planning an aerial.",
      slugs: ["northern-virginia", "washington-dc"],
    },
  ],
};
