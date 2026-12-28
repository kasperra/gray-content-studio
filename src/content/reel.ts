/* What plays where. The files are cut from the finished films by
   scripts/build-reel.sh; clip order and length here must match it. */

/** Every clip in /video/reel.mp4 runs exactly this long. */
export const CLIP_SECONDS = 2;

export const REEL: { client: string; slug: string; what: string }[] = [
  { client: "Dominion Energy", slug: "dominion-energy", what: "Employee spotlight" },
  { client: "LL Flooring", slug: "ll-flooring", what: "Retail campaign" },
  { client: "Hair La Vie", slug: "hair-la-vie", what: "Product tutorial" },
  { client: "Michael Blake", slug: "michael-blake", what: "Campaign social" },
  { client: "Gigantic", slug: "gigantic", what: "Launch film" },
  { client: "Essential Elements", slug: "essential-elements", what: "Product spot" },
  { client: "CCWA", slug: "ccwa", what: "Student story" },
  { client: "Dominion Energy", slug: "dominion-energy", what: "Employee spotlight" },
];

export const REEL_SECONDS = REEL.length * CLIP_SECONDS;

/** Case studies with a finished film at /video/<slug>.mp4 and a silent hover
    preview at /video/preview/<slug>.mp4. */
export const FILMS = new Set([
  "essential-elements",
  "hair-la-vie",
  "gigantic",
  "1md-nutrition",
  "ll-flooring",
  "ccwa",
  "michael-blake",
  "dominion-energy",
]);

/** Shot 9:16, so the player stands up instead of pillarboxing. */
export const VERTICAL_FILMS = new Set(["michael-blake"]);

/** Home page work section, in order. Films and stills alternate on purpose. */
export const HOME_WORK = [
  "dominion-energy",
  "zohran-mamdani",
  "iheartradio",
  "ll-flooring",
  "exxonmobil",
  "hair-la-vie",
];

export type Media = { still: string; video?: string; credit: string };

/** What the screen beside the services list shows, keyed by the service's href. */
export const SERVICE_MEDIA: Record<string, Media> = {
  "/services/commercial-production": {
    still: "/img/reel/ll-flooring.jpg",
    video: "/video/preview/ll-flooring.mp4",
    credit: "LL Flooring",
  },
  "/services/brand-films": {
    still: "/img/reel/process-shot.jpg",
    video: "/video/process-shot.mp4",
    credit: "Dominion Energy",
  },
  "/services/photography": { still: "/img/events/guests.jpg", credit: "Event photography" },
  "/services/drone-video": {
    still: "/img/reel/dominion-energy.jpg",
    video: "/video/preview/dominion-energy.mp4",
    credit: "Dominion Energy",
  },
  "/services/video-editing": {
    still: "/img/reel/ccwa.jpg",
    video: "/video/preview/ccwa.mp4",
    credit: "Community College Workforce Alliance",
  },
  "/services/motion-graphics": {
    still: "/img/reel/motion.jpg",
    video: "/video/preview/motion.mp4",
    credit: "Essential Elements",
  },
  "/services/podcast-production": { still: "/img/iheart.jpg", credit: "iHeartRadio" },
  "/services/social-media-video": {
    still: "/img/reel/michael-blake.jpg",
    video: "/video/preview/michael-blake.mp4",
    credit: "Michael Blake for Congress",
  },
  "/event-coverage": { still: "/img/events/room.jpg", credit: "Dinner event coverage" },
};
