import type { LandingPage } from "../landing";

/* ============================================================
   SERVICE MONEY PAGES — /services/<slug>

   One page per thing a buyer actually searches for, which is not
   the same as one page per line on the rate card. The rate card
   has 86 lines; a buyer types "commercial video production cost"
   or "who edits podcasts". These pages sit between the two.

   Deliberately absent: event photography and event videography.
   /event-coverage already owns that intent with real packages and
   a real gallery, and a second page targeting the same query would
   split its authority rather than add any. Every event-shaped
   audience and location page links there instead.

   `rateIds` must stay in sync with modules/pricing/data.ts — see
   content/landing.test.ts, which fails the build-adjacent test run
   if an id here no longer exists on the rate card.
   ============================================================ */

export const SERVICE_PAGES: LandingPage[] = [
  /* ---------------------------------------------------------- */
  {
    slug: "video-production",
    kind: "service",
    title: "Video Production Services",
    description:
      "Full-service video production from $1,400 — strategy, filming, editing, and delivery. Broadcast-grade crew trusted by ExxonMobil, Anthem, Dominion Energy and iHeartRadio. Transparent rate card, no discovery call required.",
    eyebrow: "Services",
    h1: "Video production, end to end",
    lede:
      "Strategy, script, crew, camera, edit, color, sound, captions, and every platform version you need — from one studio, on one quote, with the rate card published before you call.",
    priceFrom: "from $1,400",
    ctaLabel: "Get a Quote",
    question: "What does full-service video production include?",
    answer:
      "Full-service video production covers four layers: pre-production (strategy, scripting, storyboards, scheduling), production (crew, camera, lighting, audio, drone), post-production (editing, color grading, sound design, motion graphics, captions), and delivery (4K masters plus vertical and platform cutdowns). Gray Content Studio quotes all four from a published rate card — half-day shoots start at $500, finished social packages at $1,400, brand films at $3,800, and full commercial campaigns at $6,500.",
    facts: [
      { label: "Starting price", value: "$1,400 for a monthly content package" },
      { label: "Typical turnaround", value: "1–2 weeks social, 3–4 weeks brand film, 4–6 weeks commercial" },
      { label: "Revisions", value: "One round included, then $75 per additional round" },
      { label: "Based in", value: "Richmond, Virginia — nationwide production" },
    ],
    sections: [
      {
        heading: "A quote you can check before you call",
        body:
          "Most production companies answer the price question with a discovery call. Ours is published: 86 line items, every one with a unit and a rate, in the same calculator our proposal builder uses. You can assemble your own estimate in two minutes, see exactly which layer each dollar sits in, and bring a number to the first conversation instead of leaving with one.",
      },
      {
        heading: "The four layers, and why a cheap quote is missing one",
        body:
          "A quote that undercuts everyone else usually dropped a layer. The cut without color grading looks flat next to competitors. The shoot without a lighting package looks like a phone video in a conference room. The edit without captions loses the eighty-odd percent of social viewers watching on mute. We price each layer separately so you can see what you are buying and what you are choosing to skip.",
        bullets: [
          "Pre-production — creative strategy from $250, scripting from $150, storyboards $200, shot lists $100",
          "Production — half-day videographer $500, full day $900, lighting package $200, pro audio $150",
          "Post-production — basic editing $75/hr, advanced $125/hr, color grade $150, sound design $100",
          "Delivery — captions $50, vertical conversion $35, 4K export $20, extra revision round $75",
        ],
      },
      {
        heading: "Built by people who have shot at national scale",
        body:
          "The studio's work runs from Fortune 500 corporate (ExxonMobil, Anthem, Dominion Energy, LL Flooring) to national media (daily celebrity podcast post for iHeartRadio) to political stages watched by the whole country. That matters less as a name-drop than as a standard: the same pre-production discipline, compliance review habits, and delivery checklist apply whether the budget is $1,400 or six figures.",
      },
      {
        heading: "One shoot, a month of assets",
        body:
          "The most expensive hour of any video project is the one with a crew standing in your building. We plan shoots backwards from the deliverable list so a single half-day yields eight to twelve finished pieces — multiple setups, varied framings, hooks captured deliberately rather than hoped for in the edit, and verticals framed in-camera instead of cropped out of a 16:9 master afterwards.",
      },
    ],
    deliverables: [
      { name: "4K master", detail: "The finished piece, color graded and mixed, in the aspect ratio your primary channel wants." },
      { name: "Platform cutdowns", detail: "Vertical 9:16 and square 1:1 versions framed for the platform rather than cropped from the master." },
      { name: "Burned-in captions", detail: "Styled, timed captions on every social version, because most of the feed watches on mute." },
      { name: "Short-form variants", detail: "Hook-first cuts at 15, 30, and 60 seconds for paid and organic testing." },
      { name: "Usage rights", detail: "Final deliverables are yours across every channel. Raw footage delivery is a $200 add-on if you want the source too." },
    ],
    steps: [
      { name: "Discovery", text: "A short call about the business outcome, the audience, and the channels — not about camera bodies." },
      { name: "Strategy and script", text: "Concepts, formats, platforms, and a written definition of done, priced before anything is shot." },
      { name: "Pre-production", text: "Locations, talent, permits, schedule, shot list, and the deliverable manifest locked." },
      { name: "Production", text: "Broadcast-grade cameras, lighting, and audio, on location or in studio, shot against the manifest." },
      { name: "Post-production", text: "Edit, color, sound design, graphics, captions, and your revision round." },
      { name: "Delivery", text: "Every master and cutdown in a review room, then final files in the formats each channel needs." },
    ],
    rateIds: ["videohalf", "videofull", "advedit", "colorgrade", "commercial", "brandstory"],
    relatedWork: ["exxonmobil", "dominion-energy", "ll-flooring"],
    relatedPages: ["washington-dc", "commercial-production", "brand-films", "video-editing", "social-media-video", "richmond-va"],
    industries: ["contractors", "medical", "saas"],
    articles: ["how-much-does-video-production-cost", "video-production-process-explained"],
    faqs: [
      {
        q: "Do I have to get on a sales call to find out your prices?",
        a: "No. The full rate card is public on the pricing page with a calculator that uses the same numbers our proposal builder does. Build an estimate yourself, no email gate, and bring the number to the first conversation.",
      },
      {
        q: "What is the minimum project you take on?",
        a: "Practically, around $500 \u2014 a half-day videographer, or an edit-only job billed hourly from $75. Below that the travel and setup cost more than the deliverable is worth, and we will tell you so rather than sell you a shoot that cannot succeed.",
      },
      {
        q: "How far in advance should we book a shoot?",
        a: "Two to three weeks for a straightforward shoot day, four to six weeks for anything needing casting, permits, or multi-location scheduling. Rush is possible at +30% for 48-hour delivery and +50% for same day, but rush buys speed in post, not a crew that was already booked.",
      },
      {
        q: "Who owns the footage and the final videos?",
        a: "You own the final deliverables outright for use across all your channels. Raw footage delivery is a $200 add-on, and a one-year project archive is $50 if you want the source retrievable later.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "commercial-production",
    kind: "service",
    title: "Commercial Video Production",
    description:
      "TV and digital commercial production from $1,500 per spot, or $6,500 for a full campaign with strategy, script, storyboard, multi-day shoot, and every platform variant. Creative built around the first three seconds.",
    eyebrow: "Services",
    h1: "Commercials that earn the next three seconds",
    lede:
      "Thirty seconds for broadcast, six for pre-roll, fifteen for paid social — concepted, scripted, shot, and cut as one campaign rather than one spot chopped up afterwards.",
    priceFrom: "from $1,500",
    question: "How much does a commercial video cost?",
    answer:
      "A finished 30 to 60 second commercial starts at $1,500 for a single spot built from existing creative direction. A full campaign — creative strategy, script, storyboard, multi-day production including drone, advanced edit, color grade, motion graphics, and platform variants — starts at $6,500. Broadcast delivery, voiceover ($150 per minute professional, $40 AI), and licensed music are priced as separate line items so nothing is bundled invisibly.",
    facts: [
      { label: "Single spot", value: "from $1,500 (30–60 seconds, finished)" },
      { label: "Full campaign", value: "from $6,500 with strategy, storyboard, and variants" },
      { label: "Timeline", value: "4–6 weeks with full pre-production; rush available at +30%" },
      { label: "Deliverables", value: "Broadcast master, pre-roll cuts, vertical, square, and 6s bumpers" },
    ],
    sections: [
      {
        heading: "Written for the platform it will actually run on",
        body:
          "A broadcast thirty is a different piece of writing from a TikTok fifteen, and cropping one into the other is why so much paid creative underperforms. We script the hook for the platform where the money is going: cold open and product in frame inside the first second for feed, narrative build for connected TV, logo-and-offer discipline for broadcast where the dayparts are fixed.",
      },
      {
        heading: "Variants are the campaign, not an afterthought",
        body:
          "Ad fatigue burns through a single execution in days on paid social. The campaign budget should buy a creative system — one shoot, one color pipeline, and then eight to fifteen cuts that vary hook, length, framing, and offer so the media buyer has something to rotate when CPMs climb.",
        bullets: [
          "Hook variants — three to five openings tested against the same body",
          "Length variants — 6s bumper, 15s, 30s, and a 60s long-form for YouTube",
          "Format variants — 16:9, 9:16, 1:1, framed in-camera rather than cropped",
          "Offer variants — swappable end cards so a price or promo change does not need a reshoot",
        ],
      },
      {
        heading: "Campaign work for brands with real stakes",
        body:
          "Campaign films for ExxonMobil, human-story spots for Anthem, retail content at national scale for LL Flooring, and direct-response creative for 1MD Nutrition and Hair La Vie that had to clear a measurable return rather than win an award. Performance creative and brand creative are different crafts, and the brief should say which one you are buying.",
      },
      {
        heading: "What drives the number up or down",
        body:
          "Concept complexity first, then shoot days, then talent. A single-location founder-to-camera spot with a lighting package and a teleprompter is the floor. Add casting ($300), talent coordination ($75 per person), permits ($150 each), a second camera operator ($500 per day), drone ($300, or $500 FPV), and a multi-day schedule, and you are in campaign territory — which is exactly what the $6,500 tier is sized for.",
      },
    ],
    deliverables: [
      { name: "Broadcast master", detail: "Spec-compliant 30 or 60 with legal-safe titling and a clean audio mix." },
      { name: "Paid social set", detail: "Vertical and square cuts at 6, 15, and 30 seconds with hook variants for rotation." },
      { name: "Pre-roll versions", detail: "Skippable and non-skippable cuts with the brand landed before the five-second mark." },
      { name: "End-card system", detail: "Swappable offer and CTA cards so a promo change is an export, not a reshoot." },
      { name: "Stills from set", detail: "Frame grabs and on-set photography to carry the campaign into static placements." },
    ],
    rateIds: ["commercial", "campaign", "advscript", "storyboard", "motion", "provoice"],
    relatedWork: ["exxonmobil", "1md-nutrition", "anthem"],
    relatedPages: ["brand-films", "video-production", "social-media-video", "advertising-managers", "marketing-directors"],
    industries: ["ecommerce", "automotive", "restaurants"],
    articles: ["video-production-process-explained", "commercial-length-15-30-60-seconds", "how-much-does-video-production-cost", "video-ad-creative-that-converts"],
    faqs: [
      {
        q: "What is the difference between a commercial and a brand film?",
        a: "A commercial sells a specific offer and is built around a call to action in 15 to 60 seconds. A brand film explains who you are over two to three minutes and sells trust rather than a transaction. Most campaigns need both, and the same shoot can produce them.",
      },
      {
        q: "Can you produce the whole campaign, including the media buying?",
        a: "We produce the creative, every variant, and the specs each platform requires. Media buying and placement stay with your buyer or agency \u2014 we work alongside them, and will build the variant list to whatever rotation plan they are running.",
      },
      {
        q: "Do you handle actors, voiceover, and music licensing?",
        a: "Yes. Casting assistance is $300, talent coordination $75 per person, professional voiceover $150 per minute, AI voiceover $40 per minute, and licensed music selection $50 per video. Everything is cleared for commercial use before delivery.",
      },
      {
        q: "How many versions of a commercial should we actually order?",
        a: "For broadcast, one master plus a 15-second cut. For paid social, plan on eight to fifteen variants across hook, length, and format, because a single execution fatigues within days once spend ramps.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "brand-films",
    kind: "service",
    title: "Brand Film & Brand Story Video Production",
    description:
      "Brand films from $3,800 — the two-to-three minute story video that sells you before the first call. Full-day production, advanced edit, color grade, motion graphics, and eight social cutdowns.",
    eyebrow: "Services",
    h1: "The film that sells you before the call",
    lede:
      "Two to three minutes that answer the three questions every buyer asks silently: who are these people, do they understand my problem, and can I trust them with my money.",
    priceFrom: "from $3,800",
    question: "What is a brand film and what does one cost?",
    answer:
      "A brand film is a two-to-three minute story video about who a company is and why it exists — distinct from a commercial, which sells a specific offer. Gray Content Studio produces brand films from $3,800, including brand discovery, scripting, a full day of production with lighting and audio, advanced editing, color grading, motion graphics, 4K masters, and four to eight social cutdowns. Typical delivery is three to four weeks including a revision round.",
    facts: [
      { label: "Starting price", value: "$3,800 including cutdowns and 4K masters" },
      { label: "Finished length", value: "2–3 minutes, with 60s, 30s, and 15s cuts" },
      { label: "Timeline", value: "3–4 weeks from shoot, including one revision round" },
      { label: "Shoot", value: "One full day on location, lighting and pro audio included" },
    ],
    sections: [
      {
        heading: "Why the homepage video outperforms the ad budget",
        body:
          "Buyers research you before they contact you. By the time someone books a call they have seen your site, your socials, and your reviews, and the impression that research left is already most of the decision. Text can claim competence; film demonstrates it. One production lives on the homepage, opens the sales deck, plays before webinars, runs as pre-roll, and cuts down into a dozen social pieces.",
      },
      {
        heading: "Interviews that do not sound like interviews",
        body:
          "Most brand films fail in the interview, not the edit. Founders recite the About page, employees give safe answers, and the cut ends up narrated by adjectives. We pre-interview off camera, build questions around specific moments rather than values, and shoot long enough that people stop performing. The strongest line in a brand film is almost always the one the subject did not plan to say.",
      },
      {
        heading: "The industries where one film takes the whole market",
        body:
          "The businesses that benefit most are the ones that think they are not visual — contractors, B2B services, medical practices, trades, professional firms. When nobody in a category is telling their story well, the first one who does owns the attention of everyone comparison-shopping in it. That is a cheaper advantage to buy than it sounds.",
        bullets: [
          "Contractors and home services — craftsmanship nobody sees after the keys are handed over",
          "Medical and dental practices — trust built before the first appointment",
          "Professional services — partners who are the product, on camera as themselves",
          "Nonprofits — a mission made specific enough to fund",
        ],
      },
      {
        heading: "What you get beyond the film",
        body:
          "The three-minute film is the smallest part of the value. The same shoot yields a sixty-second version for paid, a thirty for pre-roll, four to eight vertical cuts for social, interview pull-quotes for the site, stills for static placements, and a b-roll library you can keep using for a year. We plan the manifest before the shoot so every one of those exists without a second production day.",
      },
    ],
    deliverables: [
      { name: "Brand film (2–3 min)", detail: "Color graded, scored, mixed, with motion-graphic titling and lower thirds." },
      { name: "60s and 30s versions", detail: "Tightened cuts for paid placement and pre-roll, not simple trims." },
      { name: "4–8 vertical cutdowns", detail: "Social-native pieces with captions, each built around its own hook." },
      { name: "Pull-quote cards", detail: "Short captioned clips of the single strongest line, for feed and for the site." },
      { name: "B-roll library", detail: "Organized, graded selects you can reuse across a year of content." },
    ],
    rateIds: ["brandstory", "branddisc", "videofull", "advedit", "colorgrade", "sounddesign"],
    relatedWork: ["anthem", "vpap", "dominion-energy"],
    relatedPages: ["commercial-production", "video-production", "corporate-video", "testimonial-videos", "startup-founders"],
    industries: ["contractors", "medical", "saas"],
    articles: ["why-every-business-needs-a-brand-film", "how-much-does-video-production-cost"],
    faqs: [
      {
        q: "How long should a brand film be?",
        a: "Two to three minutes for the main film. Past three minutes, completion drops sharply for viewers who do not already know you. The 60-second and 30-second cuts we deliver alongside it usually get more total watch time than the long version.",
      },
      {
        q: "What do we need to prepare before the shoot?",
        a: "A decision about who speaks, access to the locations, and an honest answer about what makes the business different. We run brand discovery at $200 and pre-interview off camera so nobody is composing their thoughts on the day.",
      },
      {
        q: "Can a brand film be made without anyone on camera?",
        a: "Yes, though it is harder. A film carried by voiceover, process footage, and motion graphics can work well for businesses whose owners will not perform, but it loses the trust advantage of seeing a face say the thing.",
      },
      {
        q: "How often should a brand film be remade?",
        a: "Every three to four years, or whenever the business it describes has changed. Interview-led films age slower than ones built around offices, products, or staff who have since left, which is a reason to shoot more interview and less tour.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "corporate-video",
    kind: "service",
    title: "Corporate Video Production",
    description:
      "Corporate video production for Fortune 500 and enterprise teams — executive messaging, internal comms, culture films, town halls, and investor content. Trusted by ExxonMobil, Anthem, and Dominion Energy.",
    eyebrow: "Services",
    h1: "Corporate video that survives legal review",
    lede:
      "Executive messaging, internal communications, culture films, and investor content produced with the compliance discipline enterprise work actually requires.",
    priceFrom: "from $900 per shoot day",
    question: "What does corporate video production involve?",
    answer:
      "Corporate video production covers executive and leadership messaging, internal communications, culture and recruiting films, town-hall and all-hands recording, investor and annual-report content, and training libraries. Enterprise work differs from marketing work mainly in process: multi-stakeholder review, brand and legal approval rounds, accessibility requirements, and secure file handling. Gray Content Studio shoots corporate days from $900 and has delivered for ExxonMobil, Anthem, Dominion Energy, and LL Flooring.",
    facts: [
      { label: "Shoot day", value: "$900 full day, $500 half day, second operator $500" },
      { label: "Review", value: "Timestamped comment rooms for multi-stakeholder approval" },
      { label: "Accessibility", value: "Captions $50, multi-language subtitles $40 per language" },
      { label: "Clients", value: "ExxonMobil, Anthem, Dominion Energy, LL Flooring" },
    ],
    sections: [
      {
        heading: "The hard part is the approval chain, not the camera",
        body:
          "Enterprise video dies in review. Six stakeholders leave conflicting notes in six email threads, the edit gets re-cut twice, and the launch date slips a month. Every project here gets a review room where comments attach to a timecode, versions stack in order, and approvals are recorded against a named person — so the third round of notes is visibly the third round, and scope creep becomes a conversation instead of a surprise.",
      },
      {
        heading: "Executives on camera, in the time they actually have",
        body:
          "A CEO gives you forty minutes, not a day. We pre-light the room before anyone arrives, run a teleprompter ($125) when the message is fixed and interview-style prompting when it is not, shoot two cameras so a safety cut always exists, and record clean audio to a separate recorder so a lapel failure does not cost a reshoot nobody can schedule.",
      },
      {
        heading: "Internal communications people will actually watch",
        body:
          "Internal video competes with inbox, not with Netflix, which is a lower bar than most comms teams assume and a higher one than a slide deck read aloud. Short, captioned, specific, and under ninety seconds beats a polished ten-minute film almost every time. We build internal content as series rather than events, so there is a cadence to subscribe to.",
        bullets: [
          "Leadership updates and all-hands recaps, cut to 90 seconds",
          "Policy and benefits explainers with motion graphics instead of bullet slides",
          "Culture and onboarding films for new hires",
          "Safety, compliance, and process training with chaptered navigation",
        ],
      },
      {
        heading: "Security, archiving, and the file question",
        body:
          "Footage of your facilities and your people is sensitive. Deliverables and raw media live behind access-controlled links with short-lived signed URLs rather than a public cloud folder, hard-drive delivery is available at $25 per drive, and a one-year project archive is $50 — which is the line item nobody thinks about until the year they need footage of a facility that has since been remodeled.",
      },
    ],
    deliverables: [
      { name: "Primary film", detail: "The approved cut with brand-compliant titling, color, and mix." },
      { name: "Chaptered long version", detail: "Full-length record of a town hall or presentation with navigable chapters." },
      { name: "Accessibility pack", detail: "Burned-in and sidecar captions, plus subtitle files per additional language." },
      { name: "Internal cutdowns", detail: "Sub-90-second versions for intranet, Slack, Teams, and digital signage." },
      { name: "Archive copy", detail: "Organized project archive so next year's edit can reuse this year's footage." },
    ],
    rateIds: ["videofull", "secondcam", "teleprompter", "interview", "captions", "subtitles"],
    relatedWork: ["exxonmobil", "dominion-energy", "anthem"],
    relatedPages: ["washington-dc", "brand-films", "recruitment-videos", "training-videos", "livestream-production", "corporate-communications"],
    industries: ["medical", "saas"],
    articles: ["video-production-process-explained", "internal-communications-video-guide"],
    faqs: [
      {
        q: "Can you work inside our brand guidelines and legal review?",
        a: "Yes, and we expect to. Send the brand book and the review chain at kickoff. Every cut goes into a review room where comments attach to a timecode and approvals are recorded against a named person, which is what keeps a six-stakeholder review from becoming six email threads.",
      },
      {
        q: "Do you sign NDAs and handle confidential footage?",
        a: "Yes. NDAs are routine for enterprise work. Deliverables and raw media sit behind access-controlled links with short-lived signed URLs rather than a public cloud folder, and hard-drive delivery is available at $25 per drive where policy requires it.",
      },
      {
        q: "Can you film at multiple facilities in one project?",
        a: "Yes. Multi-site projects are scheduled as a block with one shot list, so the sites match. Travel is $0.75 per mile beyond the first 25 round-trip miles and overnight travel is $250 per night, both quoted in the proposal rather than invoiced afterwards.",
      },
      {
        q: "Do you provide captions and accessibility-compliant deliverables?",
        a: "Captions are $50 per video and additional language subtitles are $40 per language, delivered burned-in and as sidecar files. For public-sector and healthcare clients we treat that as part of the deliverable, not an upsell.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "video-editing",
    kind: "service",
    title: "Professional Video Editing Services",
    description:
      "Video editing from $75 per hour — basic edits, advanced editing at $125/hr, color grading, sound design, captions, and platform versions. Remote delivery anywhere. Network-grade post trusted by iHeartRadio.",
    eyebrow: "Services",
    h1: "You shot it. We will make it watchable.",
    lede:
      "Editing, color, sound, graphics, and captions on footage you already have — billed by the hour from a published rate, delivered remotely anywhere in the country.",
    priceFrom: "from $75/hour",
    question: "How much does professional video editing cost?",
    answer:
      "Professional video editing bills at $75 per hour for straightforward assembly and $125 per hour for advanced work involving multicam, motion graphics, or heavy restructuring. Specific finishing lines are flat-rated: color correction $100, color grading $150, audio cleanup $75, sound design $100, captions $50, vertical conversion $35, and an extra revision round $75. A finished long-form YouTube edit from supplied footage is $600, and a podcast episode edit is $350.",
    facts: [
      { label: "Hourly", value: "$75 basic, $125 advanced (multicam, graphics, restructure)" },
      { label: "Flat-rate edits", value: "YouTube long form $600, podcast episode $350, reel $75" },
      { label: "Delivery", value: "Fully remote — upload footage, review in a comment room" },
      { label: "Rush", value: "48-hour +30%, same-day +50%" },
    ],
    sections: [
      {
        heading: "Post-production at network cadence",
        body:
          "The studio's editor has cut daily and overnight celebrity podcasts for iHeartRadio, with episodes distributed on Spotify, Apple, and Amazon on a schedule that does not move. That cadence changes how a post pipeline is built: templated graphics packages, consistent loudness targets, organized project structures, and a review loop that closes in hours rather than days.",
      },
      {
        heading: "Editing is where the story gets decided",
        body:
          "Most footage contains a better film than the one it was shot for. A good editor finds the real spine — the moment the subject stops reciting, the b-roll that makes a claim concrete, the forty seconds that should be cut so the remaining ninety land. Send us the raw material and the goal, and the first cut will be an argument about structure, not a timeline of everything in chronological order.",
      },
      {
        heading: "What you can send",
        body:
          "Anything, as long as it is organized enough to describe. Phone footage, mirrorless, cinema camera, multicam interviews, screen recordings, Zoom and Teams calls, drone material, GoPro, archive tape transfers, and slide decks that need to become motion. Hard-drive intake is available at $25, and large uploads go through a direct private transfer rather than a consumer file-sharing link.",
        bullets: [
          "Multicam interviews and panels — synced, cut, and leveled",
          "Webinar and Zoom recordings — trimmed, graded, chaptered, and cut into clips",
          "Screen recordings and product demos — zoomed, annotated, and paced",
          "Archive and legacy footage — cleaned, upscaled where possible, and restored in color",
        ],
      },
      {
        heading: "Finishing is not optional",
        body:
          "An ungraded cut reads as amateur even when the camerawork was good, and bad audio makes viewers leave faster than bad picture. Color correction at $100 fixes mismatched cameras and white balance; a $150 grade gives the piece a look. Audio cleanup at $75 removes room noise and hum; $100 of sound design adds the texture that makes a cut feel produced rather than assembled.",
      },
    ],
    deliverables: [
      { name: "Graded master", detail: "Corrected and graded, mixed to broadcast loudness, in your delivery spec." },
      { name: "Platform versions", detail: "Vertical, square, and short-form cuts with captions burned in." },
      { name: "Caption files", detail: "Burned-in captions plus SRT or VTT sidecars for players that want them." },
      { name: "Thumbnail set", detail: "Designed thumbnails at $50 each, built from frames chosen for click-through." },
      { name: "Project files", detail: "Organized project handover on request, so a future editor is not starting over." },
    ],
    rateIds: ["basicedit", "advedit", "colorgrade", "audioclean", "sounddesign", "ytlong"],
    relatedWork: ["iheartradio", "teddy", "hair-la-vie"],
    relatedPages: ["motion-graphics", "podcast-production", "social-media-video", "youtubers-creators", "video-production"],
    industries: ["saas", "ecommerce"],
    articles: ["how-much-does-video-editing-cost", "short-form-video-strategy-2026"],
    faqs: [
      {
        q: "Can you edit footage I shot myself?",
        a: "Yes, and a large share of our editing work is exactly that. Phone footage, mirrorless, multicam interviews, Zoom recordings, GoPro, drone, screen captures. Send what you have with a note on what it is for and we will tell you honestly what it can become.",
      },
      {
        q: "How do I send you large footage files?",
        a: "A private direct transfer link for most projects, or a hard drive at $25 if the volume makes uploading impractical. We do not run intake through consumer file-sharing links that expire or recompress footage.",
      },
      {
        q: "How many revisions are included in an edit?",
        a: "One round after the first cut, with notes collected in a review room so they arrive as one list rather than three. Additional rounds are $75 each, which keeps scope predictable in both directions.",
      },
      {
        q: "Can you match an existing style or continue someone else's series?",
        a: "Yes. Send a reference episode and, if you have them, the project files. Matching an established look is usually faster than designing a new one, and we will rebuild templates so future episodes do not depend on the original editor.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "motion-graphics",
    kind: "service",
    title: "Motion Graphics & 2D Animation",
    description:
      "Motion graphics and 2D animation at $125 per hour — animated explainers, kinetic typography, data visualization, logo stings, lower thirds, and title packages. Complex ideas made clear in seconds.",
    eyebrow: "Services",
    h1: "Make the complicated part obvious",
    lede:
      "2D animation, kinetic typography, data visualization, and title systems for the ideas a camera cannot photograph.",
    priceFrom: "$125/hour",
    question: "How much do motion graphics cost?",
    answer:
      "Motion graphics bill at $125 per hour. Common flat-rate pieces: animated titles $75 per video, thumbnail design $50, and a licensed music selection $50. A simple logo sting or lower-third package is typically two to four hours. A 60 to 90 second fully animated explainer with script, storyboard, voiceover, and sound design generally lands between $1,800 and $3,500 depending on illustration complexity and how much of it is bespoke versus system-built.",
    facts: [
      { label: "Rate", value: "$125 per hour; animated titles $75 per video" },
      { label: "Animated explainer", value: "Typically $1,800–$3,500 for 60–90 seconds, all layers" },
      { label: "Tools", value: "After Effects and Premiere Pro, with DaVinci Resolve Studio finishing" },
      { label: "Source files", value: "Available on request so future edits do not restart from zero" },
    ],
    sections: [
      {
        heading: "Animation earns its budget on abstraction",
        body:
          "Film what exists; animate what does not. Software workflows, insurance mechanics, financial products, chemical processes, org changes, data over time — none of those photograph. Animation is also the only format that can slow down a process a viewer has never seen, label the parts, and then speed it back up, which is exactly what makes a confusing offer suddenly obvious.",
      },
      {
        heading: "Systems, not one-offs",
        body:
          "Built as a system, motion work keeps paying. A title package, lower-third set, transition kit, and end card designed once can be restyled and reused across every video you make for years, which is cheaper per asset than commissioning each piece and makes your output look like it came from one brand rather than six freelancers.",
        bullets: [
          "Logo stings and brand bumpers for the head and tail of every video",
          "Lower thirds and name plates that match your typography",
          "Data visualization — charts that build, counters that count, maps that highlight",
          "Kinetic typography for quote cards, stat drops, and sound-off social",
        ],
      },
      {
        heading: "Frontier-tech clarity, proven",
        body:
          "Education content for Gigantic required explaining Web3 and AI concepts to audiences with no technical background — the hardest version of this problem, because the subject is unfamiliar and the jargon is load-bearing. The approach that worked: one idea per scene, labels before motion, and a visual metaphor held consistently rather than swapped every ten seconds.",
      },
      {
        heading: "Where animation plugs into live action",
        body:
          "Most of our motion work is not a standalone animation, it is the layer that makes live action specific: a floating callout naming the part of the machine, a stat appearing beside the person who just cited it, a map locating the facility, a screen replacement that puts a current UI into last year's footage. That hybrid is usually the cheapest way to make existing footage feel new.",
      },
    ],
    deliverables: [
      { name: "Animated piece", detail: "The finished animation with sound design and voiceover, in your delivery spec." },
      { name: "Title and lower-third kit", detail: "Reusable, restylable templates matched to your brand typography." },
      { name: "Alpha-channel exports", detail: "Transparent overlays you can drop onto any future footage." },
      { name: "Vertical rebuilds", detail: "Layouts re-composed for 9:16 rather than letterboxed into it." },
      { name: "Source project", detail: "Editable After Effects project on request, with fonts and assets collected." },
    ],
    rateIds: ["motion", "titles", "advscript", "storyboard", "provoice", "sounddesign"],
    relatedWork: ["gigantic", "vpap", "teddy"],
    relatedPages: ["explainer-videos", "video-editing", "social-media-video", "saas-marketers", "video-production"],
    industries: ["saas", "medical"],
    articles: ["explainer-video-guide", "how-much-does-video-editing-cost"],
    faqs: [
      {
        q: "Do I get the After Effects project files?",
        a: "On request, yes, with fonts and assets collected. We would rather you own a template you can reuse than be locked into commissioning every future title card from us.",
      },
      {
        q: "Can you animate our existing logo and brand assets?",
        a: "Yes, given vector artwork and the brand guidelines. If only a flattened PNG exists, redrawing the mark as vector is usually an hour or two of the $125 rate and worth doing once.",
      },
      {
        q: "What is the difference between motion graphics and full animation?",
        a: "Motion graphics animate type, shapes, data, and existing assets \u2014 titles, lower thirds, charts, logo stings. Full character or scene animation means illustrating everything from scratch, which is a different budget and typically lands between $1,800 and $3,500 for 60 to 90 finished seconds.",
      },
      {
        q: "Can graphics be added to video you did not shoot?",
        a: "Yes, and it is one of the cheapest ways to make existing footage feel current \u2014 callouts, stat overlays, screen replacements, and a new title package on last year's film.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "explainer-videos",
    kind: "service",
    title: "Explainer Video Production",
    description:
      "Explainer video production — animated or live action — that makes a product obvious in 60 to 90 seconds. Script, storyboard, voiceover, animation, and platform versions from one studio.",
    eyebrow: "Services",
    h1: "Explain it before they bounce",
    lede:
      "Sixty to ninety seconds that answer what it is, who it is for, and why it is better — in the order a stranger needs them.",
    priceFrom: "from $1,800",
    question: "How long should an explainer video be?",
    answer:
      "Sixty to ninety seconds is the working range for a product or service explainer; past two minutes, completion rates fall off sharply for viewers who do not yet know they need you. The structure that performs: problem in the first five seconds, the product named by second fifteen, how it works in three steps, one proof point, then a single call to action. A homepage explainer should still make sense with the sound off.",
    facts: [
      { label: "Ideal length", value: "60–90 seconds; 30s and 15s cuts for paid" },
      { label: "Typical cost", value: "$1,800–$3,500 animated; from $1,500 live action" },
      { label: "Includes", value: "Script, storyboard, voiceover, sound design, captions" },
      { label: "Timeline", value: "2–4 weeks, script approval being the usual critical path" },
    ],
    sections: [
      {
        heading: "The script is ninety percent of it",
        body:
          "Bad explainers are almost always written badly, not animated badly. The common failure is describing features in the order the product team built them instead of the order a stranger can absorb them. Advanced script writing is a $350 line item for a reason: getting the first fifteen seconds right is harder and worth more than any amount of polish applied afterwards.",
      },
      {
        heading: "Animated or live action",
        body:
          "Animate when the subject is abstract, the product is software, the process is invisible, or the visuals need to stay accurate through four product releases. Shoot live action when trust is the obstacle, when a human face does more than a diagram, or when the physical product is the proof. Hybrid is often correct: a real person framing the problem, animation doing the mechanics.",
        bullets: [
          "Software and SaaS — screen capture rebuilt as clean animated UI, so a redesign does not date the video",
          "Medical and insurance — process explainers that stay compliant and still feel human",
          "Hardware and physical product — live action with animated callouts naming the parts",
          "Internal process and policy — the explainer that replaces a twelve-slide deck",
        ],
      },
      {
        heading: "Built to be cut up",
        body:
          "An explainer that exists only as one 90-second file is underused. The same script yields a 30-second paid cut, a 15-second hook, three vertical micro-explainers for feed, a silent captioned loop for the top of the homepage, and a set of stills. Planning those at storyboard stage costs nothing; retrofitting them later costs a second project.",
      },
      {
        heading: "Voice, pace, and the mute problem",
        body:
          "Professional voiceover is $150 per minute and AI voiceover is $40 per minute; the honest difference is warmth and emphasis, which matters more on brand pieces than on internal documentation. Either way the video has to work silent — most feed impressions are muted — so captions at $50 and on-screen typography carrying the key claims are not optional extras.",
      },
    ],
    deliverables: [
      { name: "Explainer (60–90s)", detail: "Finished animation or live action with voiceover, music, and sound design." },
      { name: "Script and storyboard", detail: "Approved before production, so changes happen on paper where they are cheap." },
      { name: "Paid cuts", detail: "30s and 15s versions built as their own edits, not trims of the master." },
      { name: "Silent homepage loop", detail: "Caption-driven version that works with autoplay muted." },
      { name: "Vertical micro-explainers", detail: "Three short verticals, each covering one step or one objection." },
    ],
    rateIds: ["advscript", "storyboard", "motion", "provoice", "captions", "shortform"],
    relatedWork: ["gigantic", "teddy", "anthem"],
    relatedPages: ["motion-graphics", "product-videos", "training-videos", "saas-marketers", "startup-founders"],
    industries: ["saas", "medical", "ecommerce"],
    articles: ["explainer-video-guide", "video-production-process-explained"],
    faqs: [
      {
        q: "Should our explainer be animated or live action?",
        a: "Animate when the product is software, the process is invisible, or the visuals need to stay accurate across product releases. Shoot live action when trust is the obstacle and a human face does more than a diagram. A hybrid \u2014 real person framing the problem, animation doing the mechanics \u2014 is often the right answer.",
      },
      {
        q: "Who writes the script?",
        a: "We do, from your material and a short working session. Script writing is $150 and advanced script writing $350, and it is the line item worth spending on: the first fifteen seconds decide whether the rest gets watched.",
      },
      {
        q: "How many rounds of script approval are there?",
        a: "Script changes are free and encouraged before storyboard lock, because changing a sentence costs nothing and changing a finished animation costs hours. After production starts, revisions follow the standard one included round, then $75 per additional round.",
      },
      {
        q: "Can you update the explainer when our product changes?",
        a: "Yes, and animated explainers are built in layers specifically so a screen, a price, or a feature name can be swapped without rebuilding the piece. Keeping the project archived at $50 a year makes that a small edit rather than a new project.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "product-videos",
    kind: "service",
    title: "Product Video Production",
    description:
      "Product video production from $300 per video, plus product filming at $100 per product and product photography at $40 per item. Demo videos, hero films, and ad creative for ecommerce and Amazon.",
    eyebrow: "Services",
    h1: "Product video that answers the objection",
    lede:
      "Demos, hero films, unboxings, and scroll-stopping ad creative — shot so the thing a buyer is unsure about is visible in the first three seconds.",
    priceFrom: "from $300",
    question: "How much does a product video cost?",
    answer:
      "A finished product demo video is $300. Filming a single product on a shoot day is $100 per product, lifestyle shooting is $175 per hour, and product photography runs $40 per item with $10 per image editing. A full ecommerce creative package — hero video, three to five platform ad variants, a vertical demo, and a stills set from the same shoot — typically lands between $1,200 and $2,500 depending on item count and set build.",
    facts: [
      { label: "Demo video", value: "$300 finished; product filming $100 per product" },
      { label: "Stills", value: "$40 per product photographed, $10 per image edited" },
      { label: "Ad variants", value: "Short-form version $50, reel edit $75, vertical conversion $35" },
      { label: "Proven on", value: "1MD Nutrition, Hair La Vie, Essential Elements campaigns" },
    ],
    sections: [
      {
        heading: "Show the thing the reviews complain about",
        body:
          "Most product video is a slow rotation on white, which answers no question a buyer has. Conversion comes from showing scale against a hand, the texture close enough to judge, the mechanism actually working, how it fits in the space, and what the unboxing looks like. Read your one-star reviews, then shoot the five frames that would have prevented them.",
      },
      {
        heading: "Direct-response creative, proven against a number",
        body:
          "Campaigns for 1MD Nutrition, Hair La Vie, and Essential Elements were judged on performance, not aesthetics. What repeatedly won: a hook in the first second, the product in frame before the brand, captions carrying the claim, UGC-style framing outperforming studio polish on cold traffic, and enough variants that the media buyer can rotate before fatigue sets in.",
        bullets: [
          "Hero video for the product page, silent and looping",
          "Three to five paid variants with distinct hooks for rotation",
          "UGC-style testimonial cuts that read as a customer, not an ad",
          "Amazon-spec listing video and A+ content stills from the same session",
        ],
      },
      {
        heading: "One session, video and stills",
        body:
          "Shooting stills and motion separately doubles the setup cost and guarantees the two sets look different. We light for both, shoot motion first while the set is pristine, and pull stills in the same pass — so the product page, the ad, and the Amazon listing finally match, which is a trust signal buyers register without naming.",
      },
      {
        heading: "Platform specs, handled",
        body:
          "Every marketplace wants something slightly different: Amazon main-image rules and listing-video length, Shopify autoplay without sound, Meta's aspect and safe-zone guidance, TikTok's caption placement. Getting these wrong means re-exports at best and rejected assets at worst, so the deliverable list is built from the specs rather than cropped toward them afterwards.",
      },
    ],
    deliverables: [
      { name: "Hero product video", detail: "Silent looping film for the product page, cut to hold attention without audio." },
      { name: "Demo video", detail: "The mechanism, scale, and use case shown in sequence, captioned throughout." },
      { name: "Paid variant set", detail: "Three to five vertical ads with different hooks and end cards for rotation." },
      { name: "Marketplace pack", detail: "Amazon-spec listing video plus A+ stills, sized and named to spec." },
      { name: "Edited stills", detail: "Retouched product photography from the same lighting setup as the video." },
    ],
    rateIds: ["demo", "prodfilm", "prodphoto", "photoedit", "reeledit", "lifestyle"],
    relatedWork: ["1md-nutrition", "hair-la-vie", "essential-elements"],
    relatedPages: ["product-photography", "social-media-video", "commercial-production", "ecommerce-brands", "amazon-sellers"],
    industries: ["ecommerce", "automotive"],
    articles: ["video-ad-creative-that-converts", "product-video-that-sells"],
    faqs: [
      {
        q: "What do I need to send you for a product video?",
        a: "The product itself, any brand or packaging guidelines, and your one-star reviews. The reviews tell us which five frames will do the most work, because they name the thing buyers are unsure about.",
      },
      {
        q: "Do you shoot in a studio or on location?",
        a: "Either. Small products are usually most efficient in a controlled setup; anything large, installed, or used in a specific environment is better shot where it lives. Lifestyle shooting is $175 per hour and product filming is $100 per product.",
      },
      {
        q: "Can you deliver Amazon-compliant listing video and A+ images?",
        a: "Yes, sized and named to spec, including main-image background rules and A+ module crops. Getting that right at export avoids rejected assets and a second round of re-exports.",
      },
      {
        q: "How many ad variants should we order for paid social?",
        a: "At least three to five per product, varying the hook rather than the body. Short-form versions are $50 and reel edits $75, so a rotation set is inexpensive relative to the media spend it protects.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "testimonial-videos",
    kind: "service",
    title: "Customer Testimonial Video Production",
    description:
      "Customer testimonial and case-study video production from $250 per video. Interview direction, multicam setup, captions, and short-form cutdowns that make your proof usable across every channel.",
    eyebrow: "Services",
    h1: "Let the customer make the argument",
    lede:
      "Testimonial and case-study video from $250 — interviews directed so the answers are specific, credible, and short enough to use.",
    priceFrom: "from $250",
    question: "How do you get a good customer testimonial on video?",
    answer:
      "Good testimonials come from interview direction, not from asking a customer to say nice things. Ask about the situation before they hired you, what they were worried about, what specifically changed, and a number if one exists. Never send questions to be rehearsed. Shoot the interview at $150 per setup with a lighting package, expect 30 to 40 minutes of recording per two usable minutes, and cut the result into one 90-second piece plus three vertical clips.",
    facts: [
      { label: "Per video", value: "$250 finished testimonial; interview setup $150" },
      { label: "Recording time", value: "30–40 minutes on camera per 2 usable minutes" },
      { label: "Best in batches", value: "Three to four customers in one shoot day at $900" },
      { label: "Cutdowns", value: "Short-form version $50, vertical conversion $35 each" },
    ],
    sections: [
      {
        heading: "The questions that produce usable answers",
        body:
          "Weak testimonials are caused by weak questions. 'Tell us about your experience' produces adjectives. 'What were you worried about before you signed' produces an objection your next prospect also has, answered by someone who is not you. The strongest sequence is situation, hesitation, decision, change, number — asked in that order, with silence after each answer rather than a prompt.",
      },
      {
        heading: "Batch them, or you will never shoot them",
        body:
          "Testimonials fail on logistics, not quality. A single customer interview is hard to justify as a production day, so it gets postponed forever. Book three or four on one day — a full shoot day is $900 — with each person given a thirty-minute window, one pre-lit setup, and no travel between locations. That is a year of proof content captured in an afternoon.",
        bullets: [
          "Three to four interviews per day, one setup, pre-lit before the first arrival",
          "Multicam so a cut is always available and nobody looks like a jump edit",
          "Release paperwork handled on site rather than chased afterwards",
          "B-roll of each customer's workplace or product in use, shot in the same visit",
        ],
      },
      {
        heading: "Where testimonial video actually gets used",
        body:
          "Not just the homepage. Sales teams send a 90-second clip after a discovery call to answer the objection that came up on it; paid campaigns run the vertical cuts as cold-traffic creative, where a customer's face consistently beats a brand's; and proposals embed the clip from the client who looks most like the prospect. We cut for all three uses, which is why one interview yields five deliverables.",
      },
      {
        heading: "Human stories at national scale",
        body:
          "Patient and member stories for Anthem had to be moving and compliant at the same time — consent documented, claims unverifiable only if unsaid, and real people protected from a cut that made them look naive. That discipline carries into every testimonial we shoot, regardless of the size of the brand paying for it.",
      },
    ],
    deliverables: [
      { name: "90-second testimonial", detail: "The full story cut tight, with b-roll, captions, and lower thirds." },
      { name: "3 vertical clips", detail: "One objection answered per clip, captioned, built for feed and paid." },
      { name: "Quote cards", detail: "Short captioned stingers of the single strongest sentence." },
      { name: "Sales-ready version", detail: "A clean cut with no brand intro, for sending directly after a call." },
      { name: "Signed releases", detail: "Documented usage permission collected on the day, filed with the project." },
    ],
    rateIds: ["testimonial", "interview", "lighting", "audio", "captions", "shortform"],
    relatedWork: ["anthem", "ccwa", "ll-flooring"],
    relatedPages: ["senior-living", "schools-colleges", "brand-films", "corporate-video", "video-production", "marketing-directors", "nonprofit-directors"],
    industries: ["contractors", "medical", "saas"],
    articles: ["why-every-business-needs-a-brand-film", "video-ad-creative-that-converts"],
    faqs: [
      {
        q: "What if our customers will not go on camera?",
        a: "Most will, if you ask for thirty minutes rather than a favor, offer to come to them, and promise approval before anything is published. If they truly will not, a written quote over b-roll with a voice actor is honest only if you label it that way, which usually makes it not worth doing.",
      },
      {
        q: "How long does a testimonial shoot take per customer?",
        a: "Thirty to forty minutes of recording per two usable minutes, plus setup. We book three or four customers in one $900 day with staggered windows, which is the only scheduling pattern that reliably gets them shot at all.",
      },
      {
        q: "Do you handle release forms?",
        a: "Yes, collected and signed on the day and filed with the project, covering the channels you intend to use. Chasing a release six weeks later is how good testimonials end up unpublishable.",
      },
      {
        q: "Can testimonials be used in paid ads?",
        a: "Yes, and vertical customer cuts routinely outperform brand-voiced creative on cold traffic. We deliver the cutdowns with that use in mind and make sure the release language covers paid placement.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "social-media-video",
    kind: "service",
    title: "Short-Form & Social Media Video Production",
    description:
      "Social media video production from $1,400 a month — Instagram Reels, TikTok, YouTube Shorts, and Facebook Reels at $175 each. One half-day shoot batched into a month of platform-native content.",
    eyebrow: "Services",
    h1: "A month of content from one afternoon",
    lede:
      "Reels, Shorts, and TikToks shot in batches and cut platform-native — captions, hooks, and vertical framing built in, not bolted on.",
    priceFrom: "from $1,400/month",
    question: "How much does social media video content cost per month?",
    answer:
      "A monthly short-form content package starts at $1,400, which covers a half-day shoot, four to eight platform-native reels or shorts, captions, vertical versions, and thumbnail design. Individual pieces are priced at $175 for an Instagram Reel, TikTok, YouTube Short, or Facebook Reel, $200 for LinkedIn video, and $600 for an edited long-form YouTube video. Content calendar planning is $300 a month and full social strategy $600.",
    facts: [
      { label: "Monthly package", value: "from $1,400 — half-day shoot plus 4–8 finished pieces" },
      { label: "Per piece", value: "$175 reel, short, or TikTok; $200 LinkedIn video" },
      { label: "Batching yield", value: "8–12 finished pieces from one well-planned half day" },
      { label: "Add-ons", value: "Calendar planning $300/mo, full social strategy $600/mo" },
    ],
    sections: [
      {
        heading: "The reason brands quit after three weeks",
        body:
          "Everyone knows they should post short-form. Most last a month. The failure is never ideas, it is production burnout: shooting, editing, captioning, and scheduling is a part-time job nobody was hired for. The fix is batching — one planned half day shot with the edit already in mind, yielding eight to twelve pieces, so posting becomes a calendar task instead of a weekly scramble.",
      },
      {
        heading: "Platform-native beats cross-posted, measurably",
        body:
          "A vertical edit with burned-in captions, a hook inside the first second and a half, and platform-specific pacing consistently outperforms the same footage exported once and blasted everywhere. The extra edit cost per platform is small — $35 for a vertical conversion, $75 for a reel edit — and the reach difference is not.",
        bullets: [
          "Hook in the first 1.5 seconds, framed for a thumb already moving",
          "Captions burned in, styled, and positioned clear of each platform's UI",
          "Safe zones respected so no text lands under a username or a CTA bar",
          "Native aspect per platform, framed in-camera rather than cropped later",
        ],
      },
      {
        heading: "Consistency compounds, so we sell months not projects",
        body:
          "Algorithms reward accounts that post reliably and audiences trust brands they see weekly. The results almost never show up in week two; they show up around week ten. That is why short-form is structured as a monthly package rather than a one-off project — the cadence is the product, and a single viral attempt is not a strategy.",
      },
      {
        heading: "Full-stack, if you want the posting handled too",
        body:
          "Production can stop at delivery or continue into management: strategy at $600 a month, content calendar planning at $300, uploading at $20 per post, scheduling at $10, community management at $50 per hour, comment moderation at $40, and a monthly analytics report at $200. Most clients start with production only and add posting once the backlog proves the cadence is real.",
      },
    ],
    deliverables: [
      { name: "4–8 finished verticals", detail: "Platform-native cuts with captions, hooks, and sound chosen per platform." },
      { name: "Micro-content", detail: "Additional short cuts repurposed from the same setups at $50 each." },
      { name: "Thumbnails", detail: "Designed covers for Reels and Shorts so the grid does not look accidental." },
      { name: "Posting-ready exports", detail: "Correct codec, aspect, and length per platform, named for scheduling." },
      { name: "Monthly report", detail: "Optional $200 analytics summary tying posts to reach, saves, and follows." },
    ],
    rateIds: ["igreel", "tiktok", "ytshort", "linkedin", "reeledit", "calendar"],
    relatedWork: ["ll-flooring", "essential-elements", "michael-blake"],
    relatedPages: ["social-media-management", "video-editing", "product-videos", "restaurant-owners", "video-production"],
    industries: ["restaurants", "gyms", "ecommerce"],
    articles: ["short-form-video-strategy-2026", "social-media-content-calendar-guide"],
    faqs: [
      {
        q: "How many posts a month do we actually need?",
        a: "Three to five pieces a week beats a daily cadence you abandon in a month. A $1,400 package yields four to eight finished pieces, and most brands pair that with reposts, stills, and community activity to fill the week.",
      },
      {
        q: "Can you post the content for us?",
        a: "Yes. Upload is $20 per post, scheduling $10, community management $50 per hour, and a monthly analytics report $200. Most clients start with production only and add posting once they see the backlog is real.",
      },
      {
        q: "Do you film at our location or in a studio?",
        a: "Usually yours, because the setting is the content. One half day on site with a planned shot list yields eight to twelve pieces; a studio setup makes more sense for talking-head series and product work.",
      },
      {
        q: "How long before short-form starts working?",
        a: "Expect ten to twelve weeks of consistent posting before the compounding shows up. Anyone promising results in week two is selling a single viral attempt, which is not a strategy.",
      },
    ],
  },
  /* ---------------------------------------------------------- */
  {
    slug: "drone-video",
    kind: "service",
    title: "Drone Videography & FPV Aerial Services",
    description:
      "Licensed drone videography from $300 per project, FPV from $500. Aerial film and photography for property, construction, venues, events, and campaigns — flown under Part 107 with airspace authorization handled.",
    eyebrow: "Services",
    h1: "The shot that makes the budget look bigger",
    lede:
      "Licensed aerial and FPV cinematography — scale, context, and movement no ground camera can buy, flown legally and insured.",
    priceFrom: "from $300",
    question: "How much does drone video cost, and do you need a license?",
    answer:
      "Standard drone footage is $300 per project and FPV drone work is $500; event drone coverage attached to a booked event package is $250. Commercial drone flight in the United States legally requires an FAA Part 107 remote pilot certificate, and flights in controlled airspace require authorization, usually through LAANC. Hiring an uncertified operator for paid work puts the liability on the business that commissioned it, not only on the pilot.",
    facts: [
      { label: "Standard aerial", value: "$300 per project" },
      { label: "FPV cinematic", value: "$500 per project" },
      { label: "Compliance", value: "FAA Part 107 operation with airspace authorization requested in advance" },
      { label: "Restricted zones", value: "Washington DC is inside a 30-mile Special Flight Rules Area; central DC flights are prohibited" },
    ],
    sections: [
      {
        heading: "Two very different kinds of aerial",
        body:
          "A standard drone gives you smooth, stable, high establishing shots: the property in its setting, the full scope of a site, the reveal that orients a viewer in one second. FPV is the opposite — low, fast, continuous moves that fly through a doorway, down a production line, or around a vehicle in a single take. FPV costs more because it is piloted manually and the keeper rate is lower, and it is worth it exactly when the move itself is the idea.",
      },
      {
        heading: "Airspace is a scheduling problem, not a surprise",
        body:
          "Much of the Richmond region sits under controlled airspace near Richmond International, Virginia Beach is next to naval air, and Washington DC is effectively closed to drone flight for 15 nautical miles around the city. These are solvable with authorization requested ahead of the shoot, or with a ground-based alternative where they are not. What matters is that the question gets asked at scouting, not on the morning of the shoot.",
        bullets: [
          "Controlled airspace near an airport — LAANC authorization requested before the date is confirmed",
          "Crowds and events — flight plans kept off people, with ground cameras covering what the drone cannot",
          "Temporary flight restrictions — checked the morning of every flight, which is why weather days exist",
          "National security zones — DC, military installations, and certain facilities simply cannot be flown",
        ],
      },
      {
        heading: "What aerial actually sells",
        body:
          "Property and land, where context is the product. Construction and energy infrastructure, where scale is impossible to convey from the ground — the kind of work behind footage for Dominion Energy. Venues, where a buyer needs to understand the grounds before booking. Travel and destination marketing, where a single aerial reveal does what a paragraph of copy cannot, as it did for Visit Tappahannock.",
      },
      {
        heading: "Aerial as part of a shoot, not a separate booking",
        body:
          "Most drone work should be an add-on to a production day rather than its own trip. Adding $300 of aerial to a shoot already on site is the cheapest production-value upgrade on the rate card. Booking a drone-only session means paying travel and setup for one deliverable, which only makes sense when the aerial is the whole point.",
      },
    ],
    deliverables: [
      { name: "Graded aerial selects", detail: "Stabilized, color-matched clips cut to usable lengths, not raw flight files." },
      { name: "Establishing reveal", detail: "The hero shot built for the top of a film or the first second of a reel." },
      { name: "Aerial stills", detail: "High-resolution frames pulled and retouched for listings, decks, and print." },
      { name: "Vertical aerial cuts", detail: "Reframed for 9:16 so the move survives the crop." },
      { name: "Compliance record", detail: "Authorization and flight log kept with the project file." },
    ],
    rateIds: ["drone", "fpv", "evtdrone", "gimbal", "colorcorrect"],
    relatedWork: ["dominion-energy", "visit-tappahannock", "ll-flooring"],
    relatedPages: ["real-estate-video", "video-production", "photography", "realtors", "richmond-va"],
    industries: ["real-estate", "contractors", "automotive"],
    articles: ["drone-video-what-to-know", "real-estate-video-guide"],
    faqs: [
      {
        q: "Are you licensed to fly commercially?",
        a: "Yes \u2014 commercial drone work in the United States requires an FAA Part 107 remote pilot certificate, and flights in controlled airspace require authorization, usually through LAANC. Hiring an uncertified operator puts the liability on the business that commissioned the flight.",
      },
      {
        q: "Can you fly anywhere?",
        a: "No, and anyone who says otherwise is guessing. Washington DC sits inside a Special Flight Rules Area where drone flight is effectively prohibited, military and certain federal facilities are closed, and airspace near airports needs authorization in advance. We check at scouting and plan a ground-based alternative where flight is not possible.",
      },
      {
        q: "What is FPV and when is it worth the extra $200?",
        a: "FPV is manually piloted, low, fast, continuous flight \u2014 through a doorway, down a production line, around a vehicle in one take. It is worth it when the move itself is the idea. For establishing shots and property context, standard aerial at $300 is the better buy.",
      },
      {
        q: "What happens if the weather cancels the flight?",
        a: "Wind, rain, and low visibility ground a flight, and we will say so rather than fly badly. Aerial is scheduled with a weather alternate date whenever it is part of a larger shoot day, and the rest of the day proceeds.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "real-estate-video",
    kind: "service",
    title: "Real Estate Video & Photography",
    description:
      "Real estate photography at $250 per property and cinematic listing video with licensed drone aerials from $300. Property tours, agent brand films, and vertical reels that win listing appointments.",
    eyebrow: "Services",
    h1: "Listings that sell themselves",
    lede:
      "Property photography, cinematic tours, licensed aerials, and vertical reels — the package that wins the listing appointment, not just the views.",
    priceFrom: "from $250 per property",
    question: "What does real estate video and photography cost?",
    answer:
      "Real estate photography is $250 per property, with photo editing at $10 per image. A cinematic property tour is built from a half-day videographer at $500, with drone aerials at $300 and a gimbal operator at $100. A typical listing package — stills, a 60 to 90 second tour, aerials, and two vertical reels — runs about $900 to $1,400 depending on square footage, and agent brand films start at $3,800.",
    facts: [
      { label: "Property photography", value: "$250 per property" },
      { label: "Listing video", value: "from $500 half day, plus $300 aerials" },
      { label: "Vertical reels", value: "$175 each, or $35 to convert an existing cut" },
      { label: "Turnaround", value: "Standard 5–7 days; 48-hour rush at +30%" },
    ],
    sections: [
      {
        heading: "The listing is competing with hundreds, not dozens",
        body:
          "Every property on a portal is three swipes from every comparable one. Photos alone no longer clear the bar buyers expect, and a phone walkthrough with a vertical crop makes a half-million-dollar asset look like a rental listing. The gap between adequate and cinematic on a listing is a few hundred dollars and it is visible in the first frame.",
      },
      {
        heading: "What a property shoot should actually produce",
        body:
          "A single visit should leave you with everything the listing, the portal, the socials, and the open-house signage need. Shooting those separately is how agents end up with a photo set and a video that look like two different houses.",
        bullets: [
          "Stills — exteriors in good light, every room, details, and the twilight exterior if the schedule allows",
          "Tour video — 60 to 90 seconds, moving the way a buyer would walk it",
          "Aerials — the lot, the roof line, the neighborhood context, the distance to water or trail",
          "Verticals — two reels per property, one for the listing agent and one for the brokerage account",
        ],
      },
      {
        heading: "Agent brand video wins listings, not buyers",
        body:
          "Listing media sells the house; agent media sells you to the seller. A brand film that shows how you market a property — the photographer, the aerials, the reels, the open house — is the single most effective thing to bring to a listing appointment, because it demonstrates the service instead of describing it on a one-sheet every competitor also has.",
      },
      {
        heading: "Scheduling against light, not convenience",
        body:
          "Interiors want mid-morning or mid-afternoon with blinds open and lamps on; exteriors want the hour before sunset; twilight exteriors want a twenty-minute window. We schedule the shoot against the house's orientation rather than the calendar, which is why a confirmed time sometimes moves ninety minutes and why the images look like the listing photos agents send each other as examples.",
      },
    ],
    deliverables: [
      { name: "Edited stills", detail: "Full set, lens-corrected and color-balanced, sized for MLS and for social." },
      { name: "Property tour", detail: "60 to 90 second cinematic walkthrough with licensed music and titles." },
      { name: "Drone aerials", detail: "Stills and motion establishing the lot, roof, and neighborhood context." },
      { name: "Two vertical reels", detail: "Captioned, hook-first cuts for the agent and brokerage accounts." },
      { name: "Floor-plan ready footage", detail: "Consistent height and pacing so a third-party tour or plan can be built from it." },
    ],
    rateIds: ["realestate", "photoedit", "videohalf", "drone", "gimbal", "evtreel"],
    relatedWork: ["ll-flooring", "visit-tappahannock"],
    relatedPages: ["drone-video", "photography", "video-production", "realtors", "property-managers"],
    industries: ["real-estate", "contractors"],
    articles: ["real-estate-video-guide", "drone-video-what-to-know"],
    faqs: [
      {
        q: "How quickly can you turn around a listing?",
        a: "Standard delivery is five to seven business days. Rush at +30% gets stills and a tour back in 48 hours, which is usually the right call on a property going live over a weekend.",
      },
      {
        q: "Do you shoot twilight exteriors?",
        a: "Yes, within the twenty-minute window after sunset when the sky still has color and the interior lights read. It needs its own scheduling slot, and it is the single frame most likely to get a listing clicked.",
      },
      {
        q: "Can you do photos only?",
        a: "Yes \u2014 real estate photography is $250 per property with editing at $10 per image. Most agents add aerials at $300 because the lot context is what the stills cannot show.",
      },
      {
        q: "Do you work with brokerages on volume?",
        a: "Yes. Recurring listing work is quoted as a standing arrangement rather than per property, which also keeps the look consistent across every listing the brokerage publishes.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "podcast-production",
    kind: "service",
    title: "Podcast Production & Video Podcast Editing",
    description:
      "Podcast video editing at $350 per episode by an editor who cut daily celebrity shows for iHeartRadio. Multicam video podcasts, audio cleanup, chaptering, and vertical clips for every episode.",
    eyebrow: "Services",
    h1: "Network-grade podcast post, on your schedule",
    lede:
      "Episode editing at $350 by an editor who has cut daily and overnight celebrity shows for iHeartRadio — plus the clips that are how anyone finds the show.",
    priceFrom: "$350 per episode",
    question: "How much does podcast editing cost per episode?",
    answer:
      "A video podcast episode edit is $350, which covers multicam assembly, audio cleanup, and a finished episode. Audio-only cleanup alone is $75 per piece. The clip package that drives discovery is priced separately: $75 per reel or TikTok edit, $50 per short-form version, and $35 per vertical conversion. Most shows run $350 to $700 an episode all in, depending on how many clips each episode has to produce.",
    facts: [
      { label: "Episode edit", value: "$350 video podcast, including multicam and audio cleanup" },
      { label: "Clip package", value: "$75 per reel edit; most shows order 3–5 per episode" },
      { label: "Credential", value: "Daily and overnight celebrity podcast post for iHeartRadio" },
      { label: "Distribution", value: "Shows cut here run on Spotify, Apple, and Amazon" },
    ],
    sections: [
      {
        heading: "A daily show teaches you where the time goes",
        body:
          "Cutting a daily podcast on a deadline that never moves forces every inefficiency out of the pipeline: templated graphics, locked loudness targets, consistent camera assignments, and a review loop measured in hours. That is the same pipeline applied to a weekly or biweekly show, which is why episode turnaround here is reliable rather than heroic.",
      },
      {
        heading: "Clips are the marketing, the episode is the product",
        body:
          "Almost nobody discovers a podcast by finding the full episode. They find a ninety-second clip, decide they like the voice, and subscribe. A show that publishes episodes but not clips is publishing into a void. Three to five vertical clips per episode, each self-contained with its own hook and captions, is the minimum viable growth engine.",
        bullets: [
          "Three to five vertical clips per episode, each standing alone without context",
          "Captions burned in, because clips are watched muted in feed",
          "Full-episode chaptering so listeners can navigate and YouTube can index",
          "Audiograms and quote cards for the platforms that do not favor video",
        ],
      },
      {
        heading: "Set it up once and recording gets easy",
        body:
          "Most podcast pain is recording pain. Two or three cameras locked off, a dedicated audio recorder per speaker rather than in-camera sound, consistent framing so the editor is not solving a new puzzle each week, and a slate at the top of every take. Interview setup is $150 and a lighting package is $200 — one-time setup help that removes a recurring tax on every episode after it.",
      },
      {
        heading: "Audio first, always",
        body:
          "Listeners forgive mediocre video and abandon bad audio inside thirty seconds. Audio cleanup at $75 removes room tone, hum, plosives, and the laptop fan nobody noticed; sound design at $100 adds the intro, stings, and transitions that make a show feel like a show. If a budget forces a choice between a better camera and better sound, the sound wins every time.",
      },
    ],
    deliverables: [
      { name: "Finished episode", detail: "Multicam cut, leveled, cleaned, with intro, outro, and lower thirds." },
      { name: "Audio master", detail: "Separate podcast-spec audio mix at platform loudness, ready for your host." },
      { name: "3–5 vertical clips", detail: "Captioned, hook-first cuts sized for Reels, Shorts, and TikTok." },
      { name: "Chapters and metadata", detail: "Timestamped chapters and a titled description block for YouTube and Apple." },
      { name: "Thumbnail", detail: "Designed episode cover at $50, built from a frame chosen for click-through." },
    ],
    rateIds: ["podcast", "audioclean", "sounddesign", "reeledit", "captions", "thumbnail"],
    relatedWork: ["iheartradio", "gigantic", "teddy"],
    relatedPages: ["video-editing", "social-media-video", "livestream-production", "podcasters", "authors-speakers"],
    industries: ["saas", "medical"],
    articles: ["start-a-video-podcast", "how-much-does-video-editing-cost"],
    faqs: [
      {
        q: "Can you edit an audio-only podcast?",
        a: "Yes. Audio cleanup is $75 per piece and sound design $100, and we deliver at platform loudness ready for your host. The $350 episode rate is for video podcasts, where multicam assembly is the larger part of the work.",
      },
      {
        q: "How fast is the turnaround per episode?",
        a: "Standard is three to five business days, and weekly shows settle into a fixed slot once the template is built. The pipeline came out of cutting daily and overnight shows for iHeartRadio, where the deadline never moved.",
      },
      {
        q: "What gear do we need to record a video podcast?",
        a: "Two or three locked-off cameras, a dedicated audio recorder with a mic per speaker rather than in-camera sound, and consistent framing week to week. We will set it up once \u2014 interview setup $150, lighting package $200 \u2014 so recording stops being the hard part.",
      },
      {
        q: "Do you make the clips too?",
        a: "Yes, and they are how anyone finds the show. Reel edits are $75 each and most shows order three to five per episode, captioned and self-contained so each clip works without context.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "photography",
    kind: "service",
    title: "Commercial Photography Services",
    description:
      "Commercial photography — headshots at $100 per person, product at $40 per item, real estate at $250 per property, event at $150 per hour, and lifestyle at $175 per hour, with editing at $10 per image.",
    eyebrow: "Services",
    h1: "One studio, every image your brand needs",
    lede:
      "Headshots, product, lifestyle, interiors, and events — shot and graded to look like they came from the same brand, because they did.",
    priceFrom: "from $100",
    question: "How much does commercial photography cost?",
    answer:
      "Commercial photography is priced by subject: headshots $100 per person, product photography $40 per item, real estate $250 per property, event photography $150 per hour, and lifestyle photography $175 per hour. Editing is $10 per delivered image. A photographer added to an existing video shoot day is $600, which is the cheapest way to get a matched photo set because the lighting and location are already paid for.",
    facts: [
      { label: "Headshots", value: "$100 per person" },
      { label: "Product", value: "$40 per item, $10 per edited image" },
      { label: "Event", value: "$150 per hour, or a package from $450" },
      { label: "Add to a video day", value: "$600 photographer add-on" },
    ],
    sections: [
      {
        heading: "Mismatched images are the most visible brand problem",
        body:
          "Most companies have a team page shot in three different years, product images from a vendor, event photos from a phone, and a lifestyle set bought from stock. A visitor cannot name what is wrong, but they read it as disorganization. Shooting the set together — or at least grading it to one look — fixes more perceived credibility per dollar than almost any redesign.",
      },
      {
        heading: "What to shoot, in priority order",
        body:
          "When budget is finite, the order matters. Faces first, because people trust people. Then the thing you sell. Then the place you do it. Stock photography should be the last resort and never the hero image, because buyers recognize it and quietly discount everything near it.",
        bullets: [
          "Team and leadership headshots, consistent background and lighting across everyone",
          "Product and detail photography, including the scale and texture shots that prevent returns",
          "Environment and interiors — the building, the workspace, the equipment, the process",
          "Lifestyle and in-use imagery, which is what ads and landing pages actually need",
        ],
      },
      {
        heading: "Shot alongside video, not instead of it",
        body:
          "A photographer added to a booked video day is $600, versus a separate session with its own setup and travel. The practical benefit is bigger than the saving: the stills and the film share lighting, wardrobe, and location, so the campaign looks coherent across every placement instead of looking like two shoots stapled together.",
      },
      {
        heading: "Delivery you can actually use",
        body:
          "Images arrive in an online gallery, edited, in both full-resolution and web-optimized sizes, with filenames that mean something. Retouching is per image at $10 so you pay for the ones you use rather than a flat fee covering hundreds you never open, and a one-year archive is $50 if you want the originals retrievable later.",
      },
    ],
    deliverables: [
      { name: "Edited gallery", detail: "Online gallery with full-resolution and web-sized versions of every select." },
      { name: "Consistent headshot set", detail: "Matched lighting and background across the whole team, including later additions." },
      { name: "Product and detail set", detail: "On-white and in-context frames, retouched per image." },
      { name: "Crops for every channel", detail: "Square, vertical, and banner crops prepared, not left to whoever uploads." },
      { name: "Usage rights", detail: "Commercial usage across your own channels, with raw files available as an add-on." },
    ],
    rateIds: ["headshots", "prodphoto", "realestate", "eventphoto", "lifestylephoto", "photoedit"],
    relatedWork: ["essential-elements", "hair-la-vie", "ll-flooring"],
    relatedPages: ["headshots", "product-photography", "real-estate-video", "photoshoot-producers", "video-production"],
    industries: ["restaurants", "real-estate", "ecommerce"],
    articles: ["headshot-session-guide", "product-video-that-sells"],
    faqs: [
      {
        q: "Can you shoot photo and video at the same time?",
        a: "Yes, and it is the cheapest way to get both. A photographer added to a booked video day is $600, versus a separate session with its own setup and travel, and the two sets end up sharing lighting, location, and wardrobe so the campaign looks coherent.",
      },
      {
        q: "How many edited images do we get?",
        a: "You choose. Editing is $10 per delivered image, so you pay for the ones you will use rather than a flat fee covering hundreds you never open. The full gallery of usable frames is delivered either way.",
      },
      {
        q: "Do you retouch people heavily?",
        a: "No. We remove the temporary \u2014 stray hair, a blemish, a collar sitting wrong \u2014 and leave the person. An image that does not look like the subject fails at being recognized, which is the job.",
      },
      {
        q: "Can we license the images for advertising?",
        a: "Yes, commercial usage across your own channels is included. Third-party licensing, stock resale, or talent-featured advertising beyond the agreed scope is handled in the proposal so nobody discovers a limit later.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "headshots",
    kind: "service",
    title: "Professional Headshots & Team Portraits",
    description:
      "Professional headshots at $100 per person — consistent lighting and background across your whole team, delivered retouched. On-site headshot stations for events and conferences from $250.",
    eyebrow: "Services",
    h1: "Headshots that match across the whole team",
    lede:
      "One hundred dollars a person, one lighting setup, one look — so the leadership page stops looking like five different years.",
    priceFrom: "$100 per person",
    question: "How much do professional headshots cost?",
    answer:
      "Professional headshots are $100 per person, including direction, multiple looks, and a retouched final selection; additional retouching is $10 per image. An on-site headshot station at a conference or company event is $250 and can photograph a large group in a few hours. Teams of ten or more are usually cheapest shot in one block, because the lighting setup and travel are paid once rather than per person.",
    facts: [
      { label: "Per person", value: "$100, including retouched selects" },
      { label: "On-site station", value: "$250 at an event, large groups in one session" },
      { label: "Time per person", value: "10–15 minutes for a usable set of three looks" },
      { label: "Delivery", value: "Online gallery, 5–7 business days standard" },
    ],
    sections: [
      {
        heading: "Consistency is the whole point",
        body:
          "A headshot is not an art project; it is a system. The reason most team pages look unprofessional is not that any single photo is bad, it is that the background, crop, color, and eye level change person to person. One setup, one lens, one height, one grade — and the page suddenly reads as one company. We keep the setup documented so new hires shot next quarter still match.",
      },
      {
        heading: "People who hate being photographed",
        body:
          "Most of your team will say they are bad at this. They are not; they have just never been directed. Ten minutes, specific instructions about weight and chin and hands, something to react to rather than a lens to stare at, and three looks to choose from is enough for almost anyone to get a frame they will actually use. That is a direction problem, which is ours, not theirs.",
        bullets: [
          "Three looks per person — neutral professional, approachable, and one with movement",
          "Clean background plus an environmental option in your actual workspace",
          "Vertical and square crops prepared for LinkedIn, the site, and the deck",
          "Wardrobe and grooming guidance sent in advance, so the day is not the first anyone hears of it",
        ],
      },
      {
        heading: "Headshot stations at events",
        body:
          "A $250 on-site station is one of the best-value things to add to a conference, a member event, or an all-hands. Attendees get something they personally want, you get a complete and consistent library in one afternoon without chasing calendars, and the queue itself becomes an activation your sponsors notice.",
      },
      {
        heading: "What you get, and what it is for",
        body:
          "Retouching here means removing the temporary and leaving the person: stray hair, a blemish, a collar sitting wrong, sensor dust. Skin and face structure stay as they are, because a headshot that does not look like you fails at the one job it has — being recognized at the meeting you got because of it.",
      },
    ],
    deliverables: [
      { name: "Retouched selects", detail: "Three finished looks per person, cleaned without reshaping anyone." },
      { name: "Crops per platform", detail: "Square for LinkedIn and Slack, vertical for the site, wide for the deck." },
      { name: "Full gallery", detail: "Every usable frame, so individuals can pick a favorite you did not choose." },
      { name: "Setup record", detail: "Documented lighting and lens notes so future hires match this session." },
      { name: "Group portrait", detail: "Optional full-team frame shot in the same session and lighting." },
    ],
    rateIds: ["headshots", "photoedit", "evtheadshots", "lighting"],
    relatedWork: ["anthem", "ccwa"],
    relatedPages: ["law-firms", "photography", "corporate-video", "recruitment-videos", "hr-recruiting", "richmond-va"],
    industries: ["medical", "real-estate", "saas"],
    articles: ["headshot-session-guide", "internal-communications-video-guide"],
    faqs: [
      {
        q: "How long does each person need?",
        a: "Ten to fifteen minutes for three usable looks. A team of twenty fits comfortably into one day with staggered slots, and the setup stays identical so everyone matches.",
      },
      {
        q: "What should people wear?",
        a: "Solid mid-tones, sleeves, and whatever they would wear to meet an important client. We send wardrobe and grooming guidance in advance so the day is not the first anyone hears of it.",
      },
      {
        q: "Can new hires be matched later?",
        a: "Yes. We document the lighting, lens, height, and background from the session, so someone photographed next quarter sits on the team page without looking pasted in.",
      },
      {
        q: "Do you shoot headshots at our office?",
        a: "Usually, yes \u2014 we bring the full setup, need about ten feet of space and a power outlet, and work from a room nobody is using. An on-site station at an event or conference is $250.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "product-photography",
    kind: "service",
    title: "Product Photography for Ecommerce & Amazon",
    description:
      "Product photography at $40 per item with editing at $10 per image — on-white listing shots, detail and scale frames, lifestyle sets at $175 per hour, and Amazon-spec A+ content from one session.",
    eyebrow: "Services",
    h1: "Images that answer the return-rate question",
    lede:
      "On-white, detail, scale, and lifestyle frames shot in one session — $40 a product, $10 an edited image, specced for the marketplaces you actually sell on.",
    priceFrom: "$40 per product",
    question: "How much does product photography cost per item?",
    answer:
      "Product photography is $40 per item photographed, plus $10 per delivered edited image, so a catalog of twenty products with five images each runs about $1,800. Lifestyle photography with models or styled sets is $175 per hour. Shooting product video at the same time is $100 per product, which is the cheapest way to get matched motion and stills because the set and lighting are already built.",
    facts: [
      { label: "Per product", value: "$40 photographed, $10 per edited image" },
      { label: "Lifestyle", value: "$175 per hour for styled or in-use sets" },
      { label: "Add motion", value: "$100 per product filmed in the same session" },
      { label: "Marketplace", value: "Amazon main-image and A+ specs delivered to size" },
    ],
    sections: [
      {
        heading: "The five frames that actually sell",
        body:
          "Marketplaces reward completeness more than artistry. A listing with a clean main image, a scale reference, a true-texture close-up, an in-use frame, and a what-is-in-the-box layout converts better than a listing with ten beautiful hero shots. Shoot the set that answers questions, then make it attractive — not the other way round.",
        bullets: [
          "Main image — pure white, product filling the frame to marketplace rules",
          "Scale — the product against a hand or a known object, which is what prevents returns",
          "Texture and detail — close enough to judge material and finish",
          "In use — the product doing its job in a real context",
          "Contents — everything that arrives in the box, laid out and labeled",
        ],
      },
      {
        heading: "Catalog shooting is a throughput problem",
        body:
          "Twenty products shot one at a time with a new setup each is a week. The same twenty shot in a planned sequence — grouped by size, surface, and lighting need, with templates built for the repeatable angles — is a day. Pricing per item rather than per hour means that efficiency goes to you rather than into the invoice.",
      },
      {
        heading: "Proven in performance-driven categories",
        body:
          "Supplement and wellness brands including 1MD Nutrition, Hair La Vie, and Essential Elements are judged on cost per acquisition, and their imagery had to hold up in paid placements beside polished competitors. What consistently worked: honest texture, legible labels at thumbnail size, and lifestyle frames that look like a customer took them rather than a studio.",
      },
      {
        heading: "Files that drop straight into the listing",
        body:
          "Deliverables arrive sized and named per destination — marketplace main images at the required pixel dimensions and background, A+ module crops, square and vertical social versions, and web-optimized copies that will not slow a product page. Doing that at export is free; doing it afterwards is someone's afternoon, every launch.",
      },
    ],
    deliverables: [
      { name: "Marketplace set", detail: "Spec-compliant main images plus the supporting frames each listing allows." },
      { name: "Detail and scale frames", detail: "The images that answer sizing and material questions before they are asked." },
      { name: "Lifestyle set", detail: "In-use imagery for ads and landing pages, styled or UGC-leaning as briefed." },
      { name: "A+ content crops", detail: "Module-sized images for enhanced brand content, labeled per slot." },
      { name: "Web-optimized copies", detail: "Compressed versions that keep product pages fast." },
    ],
    rateIds: ["prodphoto", "photoedit", "prodfilm", "lifestylephoto", "lifestyle"],
    relatedWork: ["1md-nutrition", "essential-elements", "hair-la-vie"],
    relatedPages: ["product-videos", "photography", "social-media-video", "ecommerce-brands", "amazon-sellers"],
    industries: ["ecommerce"],
    articles: ["product-video-that-sells", "video-ad-creative-that-converts"],
    faqs: [
      {
        q: "What does the per-item price include?",
        a: "Forty dollars covers photographing one product across the planned angles; $10 per image covers editing each frame you choose to receive. A catalog of twenty products at five images each is about $1,800.",
      },
      {
        q: "Can you shoot on white for marketplaces and lifestyle in the same session?",
        a: "Yes, and it is the efficient order: on-white first while the set is pristine, then styled and in-use frames. Lifestyle time bills at $175 per hour on top of the per-item rate.",
      },
      {
        q: "Do you provide models or hands for in-use shots?",
        a: "Yes, through talent coordination at $75 per person or casting assistance at $300. Hand and partial-figure shots are often enough and cost considerably less than full talent.",
      },
      {
        q: "How should we ship products for a shoot?",
        a: "Send retail-condition units, two of anything that can be opened or damaged, plus packaging and inserts. Items are returned after the session unless they are consumed in the shoot.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "livestream-production",
    kind: "service",
    title: "Livestream & Webcast Production",
    description:
      "Livestream production from $500 per event — multicam webcasts, hybrid conferences, panels, worship services, and product launches, with the recording cut into on-demand and clip assets afterwards.",
    eyebrow: "Services",
    h1: "Broadcast it live, then keep using it",
    lede:
      "Multicam livestream setup from $500 for conferences, panels, launches, and services — plus the recording turned into on-demand content instead of a four-hour file nobody watches.",
    priceFrom: "from $500",
    question: "What does livestream production cost?",
    answer:
      "Livestream setup is $500 per event, which covers the switching and encoding rig; crew, cameras, audio, and lighting are priced per the production rate card, so a typical single-room multicam webcast runs $1,400 to $2,500 for a half-day event. Post-event editing of the recording bills at $75 to $125 per hour, and the chaptered on-demand version plus three to five clips is usually the deliverable that gets the most use.",
    facts: [
      { label: "Stream setup", value: "$500 per event" },
      { label: "Typical half-day webcast", value: "$1,400–$2,500 including crew, audio, and cameras" },
      { label: "Destinations", value: "YouTube, LinkedIn, Facebook, Zoom, Teams, or a private player" },
      { label: "After the stream", value: "Chaptered on-demand cut plus 3–5 clips from the recording" },
    ],
    sections: [
      {
        heading: "Hybrid audiences are two different audiences",
        body:
          "The people in the room have context, sightlines, and a reason to stay. The people watching remotely have none of that and a tab full of alternatives. A stream that is just a wide shot of a stage loses them in minutes. Multicam switching, legible slides keyed in rather than filmed off a screen, named lower thirds, and a moderator who reads remote questions aloud are what close the gap.",
      },
      {
        heading: "Audio and redundancy are the whole job",
        body:
          "Streams fail in two places: sound and connection. We take audio from the house board with an independent backup recorder, bond or hard-wire the uplink rather than trusting venue wifi, and record locally at full quality while streaming at a compressed bitrate — so a dropped connection costs viewers but never costs the recording that becomes the on-demand asset.",
        bullets: [
          "Board feed plus independent backup capture on every speaker",
          "Wired uplink where possible, bonded cellular fallback where not",
          "Local full-quality recording running in parallel with the stream",
          "Slide and screen content keyed in as a clean source, not pointed at a projector",
        ],
      },
      {
        heading: "The recording is the real deliverable",
        body:
          "Live viewership is almost always a fraction of eventual views. The chaptered replay, the ninety-second recap, and the clips of each speaker are what get shared, embedded in follow-up emails, and sent to the people who registered but did not attend. Budget for the edit when you budget for the stream; otherwise you own a four-hour file and no assets.",
      },
      {
        heading: "What we need from the venue",
        body:
          "A wired internet drop with a known upload speed, access to the house audio board, load-in time before doors, power at the camera positions, and a run of show with names spelled correctly. Confirming those five things a week out is the difference between a calm stream and a frantic one, and it is why the questionnaire goes out at booking rather than the day before.",
      },
    ],
    deliverables: [
      { name: "Live multicam stream", detail: "Switched program with titles, slides, and a clean mix to your destination." },
      { name: "Full recording", detail: "Locally captured full-quality master, independent of the stream." },
      { name: "Chaptered on-demand cut", detail: "Trimmed, titled, and navigable replay for the people who registered late." },
      { name: "Recap video", detail: "90-second highlight for the follow-up email and the socials." },
      { name: "Speaker clips", detail: "Three to five vertical clips, one per speaker or key moment, captioned." },
    ],
    rateIds: ["livestream", "secondcam", "audio", "lighting", "advedit", "captions"],
    relatedWork: ["zohran-mamdani", "exxonmobil", "ccwa"],
    relatedPages: ["washington-dc", "corporate-video", "podcast-production", "event-coordinators", "nonprofit-directors", "video-production"],
    industries: ["medical", "saas"],
    articles: ["hybrid-event-video-guide", "internal-communications-video-guide"],
    faqs: [
      {
        q: "What internet does a livestream need?",
        a: "A wired drop with a known, tested upload speed \u2014 venue wifi is not a plan. We bond cellular as a fallback and record locally at full quality in parallel, so a connection drop costs live viewers but never costs the recording.",
      },
      {
        q: "Can you stream to several platforms at once?",
        a: "Yes \u2014 YouTube, LinkedIn, Facebook, a webinar platform, or a private player simultaneously. Each destination has its own aspect and bitrate preferences, which we set rather than sending one feed everywhere.",
      },
      {
        q: "Do you provide the screens and audio in the room?",
        a: "We handle the stream, cameras, and capture, and take audio from the house board with independent backup. Room sound reinforcement and projection are usually the venue's AV, and we coordinate with them at load-in.",
      },
      {
        q: "What do we get after the event?",
        a: "A full-quality recording, a chaptered on-demand cut, a 90-second recap, and three to five captioned speaker clips. The replay almost always outperforms the live audience, so the edit is worth budgeting up front.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "recruitment-videos",
    kind: "service",
    title: "Recruitment & Employer Brand Video",
    description:
      "Recruiting video production — culture films, day-in-the-life pieces, employee stories, and job-specific shorts that cut cost per applicant. From $900 a shoot day with cutdowns for every channel.",
    eyebrow: "Services",
    h1: "Hire better by showing the job",
    lede:
      "Culture films, day-in-the-life shorts, and employee stories that pre-qualify applicants before they ever reach your recruiter.",
    priceFrom: "from $900",
    question: "Does recruitment video actually help hiring?",
    answer:
      "Recruiting video works mainly by filtering, not by volume. A job-specific video showing the actual work, the actual team, and the actual conditions reduces unqualified applications and early attrition, because candidates self-select before applying. The effective format is short and specific — a 60 to 90 second day-in-the-life per role, plus a longer culture film for the careers page — produced from a single shoot day starting at $900.",
    facts: [
      { label: "Shoot day", value: "$900 full day, enough for 3–4 role videos" },
      { label: "Best length", value: "60–90 seconds per role; 2–3 minutes for the culture film" },
      { label: "Channels", value: "Careers page, job posts, LinkedIn, Indeed, and in-person career fairs" },
      { label: "Accessibility", value: "Captions included; multi-language subtitles $40 per language" },
    ],
    sections: [
      {
        heading: "Show the work, not the ping-pong table",
        body:
          "Employer brand video fails when it sells a vibe instead of a job. Candidates want to know what the first ninety days actually look like: the shift, the tools, the noise, the team, the drive, the thing that is genuinely hard about it. Videos that say the hard part out loud attract people who are fine with it and repel people who would have quit in month three — both of which save money.",
      },
      {
        heading: "One day, every role you are hiring for",
        body:
          "A $900 shoot day with a planned shot list covers three or four roles. Each one needs an employee doing the job, two or three sentences about why they stay, and b-roll of the environment. That is a complete recruiting library for a department, and the same footage feeds the culture film, the onboarding video, and the careers page header.",
        bullets: [
          "Role videos — 60 to 90 seconds each, one per position you hire repeatedly",
          "Culture film — 2 to 3 minutes for the careers page and the offer-stage follow-up",
          "Employee stories — tenure and growth paths, the answer to is there a future here",
          "Career-fair loop — silent captioned version that plays on a screen at a booth",
        ],
      },
      {
        heading: "Workforce storytelling that moved enrollment",
        body:
          "Student stories produced for Community College Workforce Alliance had the same mechanics as recruiting: a real person describing a real decision, specific enough that someone in the same position recognizes themselves. Those videos were built to drive enrollment, and the structure transfers directly to hiring.",
      },
      {
        heading: "Where it gets used after the careers page",
        body:
          "The highest-return placement is usually not the careers page at all. Embedding the role video in the job post, sending it in the first recruiter email, and attaching it to the offer letter all lift response and acceptance, because each one answers a candidate question at the moment it is being asked rather than hoping they browse to find it.",
      },
    ],
    deliverables: [
      { name: "Role videos", detail: "One 60 to 90 second video per position, captioned and vertical-ready." },
      { name: "Culture film", detail: "Two to three minute careers-page piece with employee interviews and b-roll." },
      { name: "Vertical cuts", detail: "Social versions for LinkedIn and Instagram, where candidates actually are." },
      { name: "Silent booth loop", detail: "Caption-driven version for career fairs and lobby screens." },
      { name: "Onboarding starter", detail: "Welcome and orientation cut assembled from the same footage." },
    ],
    rateIds: ["videofull", "interview", "advedit", "captions", "subtitles", "shortform"],
    relatedWork: ["ccwa", "dominion-energy", "ll-flooring"],
    relatedPages: ["corporate-video", "headshots", "training-videos", "hr-recruiting", "video-production"],
    industries: ["contractors", "medical", "restaurants"],
    articles: ["internal-communications-video-guide", "why-every-business-needs-a-brand-film"],
    faqs: [
      {
        q: "Does recruiting video really reduce hiring cost?",
        a: "It works by filtering rather than by volume. Showing the actual shift, tools, and conditions means candidates self-select before applying, which cuts unqualified applications and early attrition \u2014 the two most expensive parts of hiring.",
      },
      {
        q: "How many role videos can you shoot in one day?",
        a: "Three or four from a $900 day, given a shot list built in advance and employees scheduled in windows. The same footage also produces the culture film and an onboarding starter.",
      },
      {
        q: "Will employees be comfortable on camera?",
        a: "Most are, once they are asked about the work rather than about the company. We interview rather than script, shoot long enough that people relax, and never publish a cut an employee has not seen.",
      },
      {
        q: "Where should the videos live?",
        a: "Embedded in the job post and in the first recruiter email, not only on the careers page. Those two placements answer candidate questions at the moment they are being asked.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "training-videos",
    kind: "service",
    title: "Training & E-Learning Video Production",
    description:
      "Training video and e-learning production — onboarding, safety, compliance, software, and course libraries. Built as reusable series with chaptering, captions, and templated graphics. 18-video courses delivered.",
    eyebrow: "Services",
    h1: "Training people actually finish",
    lede:
      "Onboarding, safety, compliance, software, and paid course libraries — built as a series with a template, so video twelve costs less than video one.",
    priceFrom: "from $900 per shoot day",
    question: "How do you produce a training video series efficiently?",
    answer:
      "Efficiently means building a template before building the videos: one graphics package, one set and lighting configuration, one script format, and one chaptering convention. Then the series is shot in blocks rather than per module — a full shoot day is $900 and can cover several modules — with editing at $75 to $125 per hour against the template. Gray Content Studio has delivered a complete 18-video eCourse end to end on this model.",
    facts: [
      { label: "Shoot day", value: "$900 full day, multiple modules per day" },
      { label: "Editing", value: "$75/hr basic, $125/hr advanced against a locked template" },
      { label: "Proof", value: "An 18-video eCourse produced end to end for TEDDY" },
      { label: "Accessibility", value: "Captions $50 per video, subtitles $40 per language" },
    ],
    sections: [
      {
        heading: "The template is the project",
        body:
          "A training library with eighteen videos that each look slightly different is a library nobody trusts. The first module should cost the most, because it is where the title system, the lower thirds, the chapter cards, the set, the pacing, and the script structure get decided. Every module after it inherits all of that, which is what makes a long series affordable.",
      },
      {
        heading: "Shoot in blocks, not in modules",
        body:
          "Scheduling by module means paying setup, travel, and wardrobe continuity costs over and over. Scheduling by block means one day of presenter-to-camera for six modules, one day of process and equipment b-roll, and one pass of screen capture — all against a shot list derived from the full curriculum. The curriculum has to exist first, which is the part most projects skip.",
        bullets: [
          "Presenter blocks — several modules recorded in one sitting with a teleprompter at $125",
          "Demonstration blocks — hands-on process footage shot once, cut into many modules",
          "Screen-capture blocks — software walkthroughs recorded clean and annotated in post",
          "Assessment and recap cards — templated graphics that need no new footage at all",
        ],
      },
      {
        heading: "Built for completion, not for compliance theater",
        body:
          "Long training videos are watched at 2x or not at all. Modules of three to six minutes, one objective each, chaptered so a learner can return to the exact step, captioned so they can watch at a desk without headphones, and specific enough that someone can act immediately after. Those choices raise completion more than any amount of production polish.",
      },
      {
        heading: "Delivery into whatever system you use",
        body:
          "Files arrive in the formats your platform wants — SCORM-friendly MP4s for an LMS, chaptered uploads for YouTube or Vimeo, caption sidecars for players that render their own, and a naming convention that matches your module numbering. The one-year project archive at $50 is worth taking here specifically, because training libraries get revised and reshooting a matched module later is far more expensive than storing the project.",
      },
    ],
    deliverables: [
      { name: "Module videos", detail: "Each three to six minutes, one objective, chaptered and captioned." },
      { name: "Graphics template", detail: "Reusable title, lower-third, and chapter-card system for future modules." },
      { name: "Course intro and outro", detail: "Consistent bookends so the series feels like one product." },
      { name: "Caption and subtitle files", detail: "Burned-in plus sidecar files, with additional languages per request." },
      { name: "Archived project", detail: "Stored project files so revisions match the original rather than restarting." },
    ],
    rateIds: ["videofull", "teleprompter", "basicedit", "motion", "captions", "archive"],
    relatedWork: ["teddy", "gigantic", "anthem"],
    relatedPages: ["explainer-videos", "corporate-video", "recruitment-videos", "course-creators", "motion-graphics"],
    industries: ["medical", "saas", "contractors"],
    articles: ["explainer-video-guide", "internal-communications-video-guide"],
    faqs: [
      {
        q: "How long should each training module be?",
        a: "Three to six minutes, one objective each. Long modules get watched at double speed or not at all, and chaptering matters more than length because learners return to a specific step rather than rewatching.",
      },
      {
        q: "Can you produce a whole course series?",
        a: "Yes \u2014 we have delivered an 18-video eCourse end to end. The first module costs the most because it sets the template; every module after inherits the graphics, set, and pacing, which is what makes a long series affordable.",
      },
      {
        q: "Will the videos work in our LMS?",
        a: "Yes. We deliver platform-friendly MP4s, caption sidecars, and a naming convention matching your module numbering. Tell us the LMS at kickoff and the exports are built to its requirements.",
      },
      {
        q: "What happens when a procedure changes?",
        a: "A single module gets reshot against the archived template so it matches the rest of the library. The $50 annual project archive exists for exactly this, and it is far cheaper than rebuilding a matched look from scratch.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "social-media-management",
    kind: "service",
    title: "Social Media Management Services",
    description:
      "Social media management from $600 a month — strategy, content calendar at $300, scheduling, community management at $50 per hour, and a monthly analytics report at $200. Paired with the studio that shoots the content.",
    eyebrow: "Services",
    h1: "The content and the calendar, from one studio",
    lede:
      "Strategy, planning, posting, replying, and reporting — run by the same team that shoots the content, so the calendar is never waiting on a file.",
    priceFrom: "from $600/month",
    question: "What does social media management cost per month?",
    answer:
      "Social media management is priced in parts so you can buy only what you need: strategy $600 a month, content calendar planning $300 a month, platform setup $150 per platform, account optimization $100, content upload $20 per post, scheduling $10 per post, community management $50 per hour, comment moderation $40 per hour, and a monthly analytics report $200. A typical managed account with produced content runs $1,400 to $2,600 a month all in.",
    facts: [
      { label: "Strategy", value: "$600 per month" },
      { label: "Calendar planning", value: "$300 per month" },
      { label: "Posting", value: "$20 per upload, $10 per scheduled post" },
      { label: "Reporting", value: "$200 monthly analytics report" },
    ],
    sections: [
      {
        heading: "Most agencies manage; few can produce",
        body:
          "The usual arrangement is a social agency that schedules whatever assets exist and a separate production company that delivers four times a year. The calendar then runs on stock, screenshots, and reposts. When production and management sit together, the calendar is built against a shoot that is already booked — which is the only reliable way to publish original video weekly.",
      },
      {
        heading: "What a strategy month actually contains",
        body:
          "Not a mood board. An audit of what has already worked on your accounts, the three to five content pillars worth repeating, a posting cadence you can actually sustain, platform-by-platform format decisions, hashtag and search research, and a calendar mapped to your real business events — seasons, launches, hiring pushes, and the quiet months that need something planned in advance.",
        bullets: [
          "Account audit and competitive scan before anything is posted",
          "Three to five pillars, each with a repeatable format rather than a one-off idea",
          "Cadence set to what production can actually sustain, not an aspiration",
          "Search and hashtag research at $100 per campaign, refreshed quarterly",
        ],
      },
      {
        heading: "Community management is sales, handled badly or well",
        body:
          "Comments and DMs are where social turns into revenue, and most accounts leave them for whoever remembers. Community management at $50 an hour and moderation at $40 means questions get answered the same day, buying signals get routed to you rather than ignored, and the account does not become the place your worst review sits unanswered at the top of the replies.",
      },
      {
        heading: "Reporting that says what to do next",
        body:
          "The $200 monthly report is not a screenshot of follower count. It names which pillar performed, which hook format held attention, what the saves and shares say about intent, which posts drove profile visits and link clicks, and what the next month changes as a result. If a report does not change the next calendar, it is decoration.",
      },
    ],
    deliverables: [
      { name: "Monthly calendar", detail: "Dated plan with copy, assets, and format per post, approved before the month starts." },
      { name: "Scheduled posts", detail: "Loaded, captioned, hashtagged, and timed per platform." },
      { name: "Community coverage", detail: "Comments and DMs answered on an agreed response window, escalations routed to you." },
      { name: "Analytics report", detail: "Monthly performance read with named recommendations for the next cycle." },
      { name: "Asset library", detail: "Organized store of everything produced, so nothing gets posted twice by accident." },
    ],
    rateIds: ["socialstrat", "calendar", "upload", "scheduling", "community", "analytics"],
    relatedWork: ["ll-flooring", "essential-elements", "michael-blake"],
    relatedPages: ["social-media-video", "video-production", "marketing-directors", "restaurant-owners", "gyms-studios"],
    industries: ["restaurants", "gyms", "ecommerce"],
    articles: ["social-media-content-calendar-guide", "short-form-video-strategy-2026"],
    faqs: [
      {
        q: "Can we buy management without production?",
        a: "Yes, and we will be honest about the limit: a calendar run on stock and reposts plateaus. Strategy is $600 a month and calendar planning $300, and both work better when there is a shoot behind them.",
      },
      {
        q: "Which platforms do you manage?",
        a: "Instagram, TikTok, YouTube, Facebook, and LinkedIn. Platform setup is $150 each and account optimization $100, done once at the start so the profiles are not working against the content.",
      },
      {
        q: "Who writes the captions?",
        a: "We do, in your voice, with the month approved before it starts. You keep final say on every post, and nothing publishes without the calendar being signed off.",
      },
      {
        q: "What is in the monthly report?",
        a: "Which pillar performed, which hook format held attention, what saves and shares say about intent, what drove profile visits and clicks, and the specific changes to next month's calendar. A report that does not change the next calendar is decoration.",
      },
    ],
  },
];
