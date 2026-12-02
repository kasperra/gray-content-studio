/* ============================================================
   SITE CONTENT — EDIT ME
   Services, process, industries, testimonials, packages, FAQ.
   Testimonials marked `placeholder: true` should be replaced
   with real client quotes before launch marketing pushes.
   ============================================================ */

/* Marquee entries — every one carries a logo (transparent PNG, white artwork
   on the dark bg). Text-only entries were dropped: a bare name reads as a
   placeholder next to real logos. Add a logo file to add a client back. */
export const CLIENTS: { name: string; logo: string }[] = [
  { name: "ExxonMobil", logo: "/img/trusted/exxonmobil.png" },
  { name: "Anthem", logo: "/img/trusted/anthem.png" },
  { name: "Dominion Energy", logo: "/img/trusted/dominion-energy.png" },
  { name: "iHeartRadio", logo: "/img/trusted/iheartradio.png" },
  { name: "LL Flooring", logo: "/img/trusted/ll-flooring.png" },
  { name: "1MD Nutrition", logo: "/img/trusted/1md.png" },
  { name: "Hair La Vie", logo: "/img/trusted/hair-la-vie.png" },
  { name: "VPAP", logo: "/img/trusted/vpap.png" },
  { name: "Essential Elements", logo: "/img/trusted/essential-elements.png" },
  { name: "Gigantic", logo: "/img/trusted/gigantic.png" },
  { name: "CCWA", logo: "/img/trusted/ccwa.png" },
];

/* The nine headline services on the home page. `href` points each card at
   the page that sells it — /services/<slug> for the twenty service pages,
   or /event-coverage, which already owns event intent with real packages.
   Before these were links, the home page described nine services and
   offered no route into any of them. */
export const SERVICES: { title: string; outcome: string; href: string }[] = [
  {
    title: "Commercial Production",
    outcome: "TV and digital spots that sell — from a 30-second broadcast commercial to platform-native ad creative.",
    href: "/services/commercial-production",
  },
  {
    title: "Brand Films",
    outcome: "The story of your company, told cinematically — the video that makes prospects choose you before the first call.",
    href: "/services/brand-films",
  },
  {
    title: "Photography",
    outcome: "Headshots, products, events, and real estate — imagery consistent with your brand across every channel.",
    href: "/services/photography",
  },
  {
    title: "Drone Services",
    outcome: "Licensed aerial and FPV cinematography that gives properties, venues, and campaigns undeniable production value.",
    href: "/services/drone-video",
  },
  {
    title: "Editing & Post-Production",
    outcome: "A decade of cutting for platforms and audiences — color, sound, and pacing engineered to hold attention.",
    href: "/services/video-editing",
  },
  {
    title: "Motion Graphics & Animation",
    outcome: "2D animation and kinetic graphics that make complex ideas land in seconds.",
    href: "/services/motion-graphics",
  },
  {
    title: "Podcast Production",
    outcome: "Network-grade podcast editing — the same pipeline trusted for daily celebrity shows at iHeartRadio.",
    href: "/services/podcast-production",
  },
  {
    title: "Monthly Content Packages",
    outcome: "A always-on content engine: reels, shorts, and social video delivered on a monthly cadence.",
    href: "/services/social-media-video",
  },
  {
    title: "Event Coverage",
    outcome: "Photography and video that capture the people, energy, and detail of galas, conferences, fundraisers, and launches — delivered as a gallery and social-ready clips.",
    href: "/event-coverage",
  },
];

export const PROCESS_STEPS = [
  {
    title: "Discovery",
    text: "A conversation about your business, audience, and goals — what success actually looks like for you.",
  },
  {
    title: "Strategy",
    text: "We translate goals into a creative plan: concepts, platforms, formats, and a measurable definition of done.",
  },
  {
    title: "Pre-Production",
    text: "Scripts, storyboards, locations, talent, permits, and schedules — everything locked before a camera rolls.",
  },
  {
    title: "Production",
    text: "Broadcast-grade cameras, lighting, audio, and direction — on location or in studio.",
  },
  {
    title: "Editing",
    text: "The cut, color, sound design, and graphics that turn footage into a finished story.",
  },
  {
    title: "Delivery",
    text: "Review, revisions, and final masters in every format you need — 4K, vertical, captioned, platform-ready.",
  },
  {
    title: "Content Distribution",
    text: "Versioning and optimization for the channels where your audience actually watches.",
  },
];

export type Industry = {
  slug: string;
  name: string;
  headline: string;
  pain: string;
  approach: string;
  services: string[];
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "contractors",
    name: "Contractors & Home Services",
    headline: "Turn finished jobs into your best salesperson",
    pain: "Your best marketing asset — the quality of your work — disappears the day you hand over the keys. Word of mouth doesn't scale.",
    approach: "Before/after project films, customer testimonial videos, and drone footage that make your craftsmanship impossible to scroll past. One shoot per job site becomes a month of proof-of-work content.",
    services: ["Project showcase films", "Customer testimonials", "Drone footage", "Monthly social content"],
  },
  {
    slug: "restaurants",
    name: "Restaurants & Hospitality",
    headline: "Make them hungry before they arrive",
    pain: "Diners decide with their eyes — on Instagram, TikTok, and Google — hours before they choose a table.",
    approach: "Signature-dish films, kitchen culture stories, and short-form social content shot to make food look the way it tastes. Content calendars timed to menus, seasons, and events.",
    services: ["Food & menu films", "Short-form social reels", "Chef and story features", "Event coverage"],
  },
  {
    slug: "medical",
    name: "Medical & Healthcare",
    headline: "Build patient trust before the first appointment",
    pain: "Patients choose providers they feel they already know. Stock photos and text pages don't build that trust.",
    approach: "Provider introduction videos, patient journey stories, and procedure explainers — produced with the compliance discipline we bring to national health-insurance clients like Anthem.",
    services: ["Provider intro videos", "Patient testimonials", "Procedure explainers", "Practice brand films"],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    headline: "Listings that sell themselves",
    pain: "Every listing competes with hundreds of others on the same portals. Photos alone no longer clear the bar buyers expect.",
    approach: "Cinematic property tours, licensed drone aerials, agent brand films, and vertical reels for social — the full package that wins listings appointments, not just views.",
    services: ["Property tour films", "Drone aerials & FPV", "Agent brand videos", "Real estate photography"],
  },
  {
    slug: "automotive",
    name: "Automotive",
    headline: "Inventory that moves because people saw it move",
    pain: "Static inventory photos can't communicate what makes a vehicle — or a dealership — worth the drive.",
    approach: "Vehicle walkaround films, dealership brand videos, promotion spots, and social-first reels that put buyers in the driver's seat before they arrive.",
    services: ["Vehicle showcase videos", "Dealership brand films", "Promo commercials", "Social content packages"],
  },
  {
    slug: "gyms",
    name: "Gyms & Fitness",
    headline: "Sell the transformation, not the treadmill",
    pain: "Memberships are sold on identity and community — things a facility photo tour can't show.",
    approach: "Member transformation stories, coach features, class-energy reels, and challenge campaign content that make joining feel inevitable.",
    services: ["Transformation stories", "Coach & community features", "Class highlight reels", "Challenge campaigns"],
  },
  {
    slug: "saas",
    name: "SaaS & Technology",
    headline: "Explain the product in the time it takes to lose them",
    pain: "You have seconds to communicate what your product does and why it matters — before the visitor bounces to a competitor's demo.",
    approach: "Product demo videos, animated explainers, founder story films, and customer case-study videos — the same clarity we brought to Web3 and AI education content for Gigantic.",
    services: ["Product demos", "Animated explainers", "Founder stories", "Customer case studies"],
  },
  {
    slug: "ecommerce",
    name: "E-commerce & DTC",
    headline: "Creative engineered around the first three seconds",
    pain: "Paid social performance lives and dies on creative. Ad fatigue burns through static assets in days.",
    approach: "Conversion-focused product videos, UGC-style testimonials, and platform-native ad variants — the playbook behind campaigns for 1MD Nutrition, Hair La Vie, and Essential Elements.",
    services: ["Product & demo videos", "Testimonial ads", "PPC creative variants", "Amazon content"],
  },
];

export const FOUNDER = {
  name: "Laila Gray",
  role: "Founder & Creative Director",
  image: "/img/laila-centered.jpg",
  alt: "Laila Gray, Founder and Creative Director of Gray Content Studio",
  bio: [
    "Laila Gray is the Founder & Creative Director of Gray Content Studio, where she helps brands tell authentic stories through strategic photo, video, and digital content. She founded the studio with the belief that great content should do more than look good — it should build trust, create meaningful connections, and drive results.",
    "Laila brings a thoughtful blend of creative direction, visual storytelling, and marketing strategy to every project, guiding clients from concept to final delivery. Her collaborative approach and attention to detail ensure every piece of content reflects each brand's unique voice while helping businesses grow with confidence.",
  ],
};

export type Package = {
  name: string;
  price: string;
  tagline: string;
  includes: string[];
  note: string;
  /** Matching preset in modules/pricing/bundles.ts — loads this package into
      the public calculator and the admin proposal builder. */
  bundleId: string;
};

/* Package examples guide visitors into the calculator — prices assembled from the real rate card. */
export const PACKAGES: Package[] = [
  {
    name: "Social Starter",
    price: "from $1,400",
    tagline: "A month of scroll-stopping short-form content.",
    includes: [
      "Half-day videography shoot",
      "4–8 platform-native reels or shorts",
      "Micro-content repurposed from 4 reels",
      "Captions + vertical versions",
      "Thumbnail design",
    ],
    note: "Ideal for restaurants, gyms, and local brands building presence.",
    bundleId: "social-starter",
  },
  {
    name: "Brand Builder",
    price: "from $3,800",
    tagline: "The film that defines how customers see you.",
    includes: [
      "Everything in Social Starter",
      "Brand story video (2–3 min)",
      "Full-day production with lighting & audio",
      "Advanced editing, color grade, motion graphics",
      "4–8 Cutdowns for social + 4K masters",
    ],
    note: "Ideal for companies ready to look like the market leader.",
    bundleId: "brand-builder",
  },
  {
    name: "Campaign Engine",
    price: "from $6,500",
    tagline: "A full commercial campaign, concept to distribution.",
    includes: [
      "Everything in Brand Builder",
      "30–60 sec commercial",
      "Creative strategy + script + storyboard",
      "Multi-day production incl. drone",
      "Advanced editing, color grade, and motion graphics",
      "Platform variants, testimonial cutdowns, ad versions",
    ],
    note: "Ideal for product launches, seasonal pushes, and paid media.",
    bundleId: "campaign-engine",
  },
];

/* One-time event coverage — a separate ladder from the packages above. These
   are alternatives sized to the event, not tiers that stack, so they get their
   own array rather than being appended to PACKAGES (which renders as a
   three-column grid on both the home page and /pricing). */
export const EVENT_PACKAGES: Package[] = [
  {
    name: "Event Essentials",
    price: "from $450",
    tagline: "Polished photography for smaller events and gatherings.",
    includes: [
      "Up to 2 hours of coverage",
      "40+ professionally edited photographs",
      "Guest candids and key moments",
      "Detail, décor, signage, and branding",
      "Online gallery — 5–7 business days",
    ],
    note: "Best for networking events, business breakfasts, panels, grand openings, and intimate fundraisers.",
    bundleId: "event-essentials",
  },
  {
    name: "Event Story",
    price: "from $850",
    tagline: "Photo and video together — documented and ready to post.",
    includes: [
      "Up to 4 hours of coverage",
      "75+ professionally edited photographs",
      "30–45 second vertical event recap",
      "2 vertical micro-content clips",
      "Pre-event shot-list planning",
      "Online gallery — 4–6 business days",
    ],
    note: "Best for corporate events, fundraisers, brand activations, awards programs, and medium-sized galas.",
    bundleId: "event-story",
  },
  {
    name: "Event Spotlight",
    price: "from $1,400",
    tagline: "A full content library from a major event.",
    includes: [
      "Up to 6 hours of coverage",
      "125+ professionally edited photographs",
      "60–90 second cinematic recap",
      "3–4 vertical micro-content clips",
      "Intentional sponsor and partner coverage",
      "Full pre-event coverage planning",
      "Online gallery — 3–5 business days",
    ],
    note: "Best for galas, conferences, major fundraisers, awards ceremonies, and large corporate events.",
    bundleId: "event-spotlight",
  },
];

/** À la carte upgrades on any event package. Mirrors the Event Coverage lines
    in modules/pricing/data.ts — the calculator is the source of truth for the
    priced ones; speaker recording is quoted per event and has no fixed rate. */
export const EVENT_UPGRADES: { name: string; price: string }[] = [
  { name: "Additional coverage", price: "+$125/hour" },
  { name: "Additional photographer", price: "from $300" },
  { name: "Additional videographer", price: "from $400" },
  { name: "24–48 hour photo selects", price: "+$150" },
  { name: "Same-day social selects", price: "+$200" },
  { name: "Additional vertical reel", price: "$175" },
  { name: "On-site headshots", price: "from $250" },
  { name: "Drone coverage", price: "from $250, where permitted" },
  { name: "Full speaker / presentation recording", price: "Custom quote" },
  { name: "Travel", price: "First 25 round-trip miles included, then $0.75/mile" },
];

export type Faq = { q: string; a: string; category: string };

export const FAQS: Faq[] = [
  {
    q: "Do you cover events?",
    a: "Yes — event coverage is a one-time service with three packages: Event Essentials from $450 (up to 2 hours, 40+ edited photos), Event Story from $850 (up to 4 hours, 75+ photos, a vertical recap video and 2 social clips), and Event Spotlight from $1,400 (up to 6 hours, 125+ photos, a cinematic recap and 3–4 clips). Every package includes guest, speaker, sponsor, detail and branding coverage plus an online gallery. We cover corporate events, galas, fundraisers, conferences, networking events, awards programs, grand openings, and community events.",
    category: "Pricing",
  },
  {
    q: "How quickly do we get our event photos?",
    a: "Standard turnaround is 5–7 business days for Event Essentials, 4–6 for Event Story, and 3–5 for Event Spotlight, all delivered to an online gallery. If you need images sooner, 24–48 hour photo selects are +$150 and same-day social selects are +$200 — worth adding when the event is part of a campaign that needs to post while it is still news.",
    category: "Process",
  },
  {
    q: "How much does a video project cost?",
    a: "Projects are quoted from a transparent rate card — most social content packages start around $1,400/month, brand films around $3,800, and full commercial campaigns from $6,500. Use the pricing calculator on our Pricing page to build a real-time estimate for your exact scope, or submit an inquiry for a custom quote within one business day.",
    category: "Pricing",
  },
  {
    q: "How long does production take?",
    a: "A typical social content package delivers within 1–2 weeks of the shoot. Brand films run 3–4 weeks including revisions. Commercials with full pre-production typically take 4–6 weeks. Rush delivery (48-hour) and same-day options are available for time-sensitive work.",
    category: "Process",
  },
  {
    q: "What happens after I submit an inquiry?",
    a: "You'll get a personal reply within one business day. We'll schedule a short discovery call to understand your goals, then send a written proposal with scope, timeline, and pricing. A deposit books your production dates; the balance is due on delivery.",
    category: "Process",
  },
  {
    q: "How many revisions are included?",
    a: "Every project includes a revision round after the first cut. Additional revision rounds are available at a flat rate ($75/round) so scope stays predictable for both of us.",
    category: "Process",
  },
  {
    q: "Do you travel for shoots?",
    a: "Yes. The first 25 round-trip miles are always free, then travel bills at $0.75/mile. Overnight travel is available for multi-day or distant productions.",
    category: "Logistics",
  },
  {
    q: "Who owns the final videos?",
    a: "You do. Final deliverables are yours to use across your channels. Raw footage delivery and long-term project archiving are available as add-ons if you want everything.",
    category: "Logistics",
  },
  {
    q: "What industries do you work with?",
    a: "Our portfolio spans Fortune 500 corporate (ExxonMobil, Anthem, Dominion Energy), media (iHeartRadio), political campaigns, nonprofits, e-commerce, real estate, and more. We build industry-specific approaches — see our Industries pages for how we work in yours.",
    category: "Studio",
  },
  {
    q: "Do you handle social media posting too?",
    a: "We offer social media management services — strategy, scheduling, uploads, community management, and analytics reporting — as monthly add-ons to content packages.",
    category: "Studio",
  },
  {
    q: "Can you produce podcasts?",
    a: "Yes — podcast editing is a core service. Our editor has cut daily and overnight celebrity podcasts for iHeartRadio, including shows distributed on Spotify, Apple Music, and Amazon.",
    category: "Studio",
  },
  {
    q: "What equipment do you use?",
    a: "Broadcast-grade cameras, professional lighting and audio packages, gimbals, teleprompters, and licensed drone operation (including FPV). Post-production runs on Premiere Pro, After Effects, and DaVinci Resolve Studio.",
    category: "Studio",
  },
];

/* Articles live in content/articles.ts, which owns the BlogPost type and
   every post. They moved there when posts gained structure — headings,
   lists, tables, an extractable answer and their own FAQs — because that
   is a lot of data to keep in the middle of the site's other content, and
   because articles.ts imports nothing, which keeps the dependency
   one-directional (site → articles) and a cycle impossible.

   Re-exported here so every existing `from "@/content/site"` import of
   BLOG_POSTS, BlogPost or getBlogPost keeps working unchanged. */
export type { BlogPost, ArticleBlock } from "./articles";
export { BLOG_POSTS, getBlogPost } from "./articles";

export function getIndustry(slug: string) {
  return INDUSTRIES.find((i) => i.slug === slug);
}
