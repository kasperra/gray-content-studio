import type { LandingPage } from "../landing";

/* ============================================================
   AUDIENCE MONEY PAGES — /for/<slug>

   A service page answers "what is it and what does it cost". These
   answer "I am an X, what do you do for me" — the query shape that
   brings in the people who buy production without calling it
   production: planners, coordinators, producers, ad managers,
   development directors, brokers, recruiters.

   Rules that keep these from reading as the same page 25 times:

   - The pain in `lede` and the first section must be specific to the
     role, not to the industry and not to video in general.
   - At least one section must describe how the engagement works for
     that role — who briefs, who approves, who the deliverable goes
     to — because that is the actual difference between selling to a
     marketing director and selling to a wedding planner.
   - `faqs` must be the questions that role asks, which are almost
     never the ones a service page answers.
   ============================================================ */

export const AUDIENCE_PAGES: LandingPage[] = [
  {
    slug: "wedding-planners",
    kind: "audience",
    title: "Video & Photo for Wedding Planners",
    description:
      "A content partner for wedding and event planners — styled shoot coverage, planner brand films, venue and vendor reels, and same-week social selects your couples and venues can post.",
    eyebrow: "Who We Work With",
    h1: "Content for the planner, not just the couple",
    lede:
      "Your portfolio is the product, and it is built from events you do not own the footage of. We shoot the planner's side of the day — the design, the install, the room before anyone walks in.",
    priceFrom: "from $450",
    question: "Do wedding planners need a videographer separate from the couple's?",
    answer:
      "Yes, for different footage. The couple's videographer is contracted to document the couple, and their deliverables are theirs, which leaves planners with no reliable rights to the imagery their own marketing depends on. A planner-side shooter covers design and installation, the finished room before guests enter, vendor detail, and the planner at work — delivered to the planner with usage rights, from $450 for a two-hour block.",
    facts: [
      { label: "Styled shoot or install coverage", value: "from $450 for up to 2 hours" },
      { label: "Full event documentation", value: "from $850 with a vertical recap video" },
      { label: "Same-day social selects", value: "+$200, posted while it is still news" },
      { label: "Usage rights", value: "Delivered to you, licensed for your marketing and your vendors" },
    ],
    sections: [
      {
        heading: "The gap in every planner's portfolio",
        body:
          "Planners sell design and execution, and the imagery that proves both belongs to someone else — a couple's photographer shooting the couple, on a contract that never mentioned you. The result is a portfolio of beautiful photos where the thing you were paid for is out of frame: the install, the timeline holding, the room at its peak twenty minutes before doors.",
      },
      {
        heading: "What a planner-side shoot actually covers",
        body:
          "Design-first coverage, shot to a list you approve, with the vendor credits noted as we go so nobody has to reconstruct them from memory three weeks later.",
        bullets: [
          "The finished room before guests enter — tablescape, florals, lighting, signage, layout",
          "Install and strike as process footage, which is what sells your competence to a venue",
          "Vendor detail credited as shot — florals, rentals, stationery, cake, catering plating",
          "You at work, on camera, for the About page and the inquiry-reply video",
        ],
      },
      {
        heading: "Built around your actual calendar",
        body:
          "Peak season does not allow for a four-week post schedule, so coverage is sized to how fast you need to post. Same-day social selects are $200 and 24 to 48 hour photo selects are $150, which means Monday's inquiries see Saturday's event. The full gallery follows on the normal three-to-seven day turnaround.",
      },
    ],
    deliverables: [
      { name: "Edited gallery", detail: "Design-led images delivered to you, licensed for your site, socials, and pitch decks." },
      { name: "Vertical recap", detail: "A 30 to 45 second recap reel of the event as you designed it, captioned." },
      { name: "Vendor-credit set", detail: "Images grouped by vendor so you can share and tag without hunting." },
      { name: "Planner brand film", detail: "Optional 2 to 3 minute film about how you work, for the inquiry stage." },
    ],
    rateIds: ["evtessentials", "evtstory", "evtsameday", "evtselects", "evtreel", "lifestylephoto"],
    relatedWork: ["essential-elements", "visit-tappahannock"],
    relatedPages: ["event-coordinators", "venue-managers", "photography", "social-media-video", "richmond-va"],
    industries: ["restaurants", "real-estate"],
    articles: ["event-content-checklist", "headshot-session-guide"],
    faqs: [
      {
        q: "Can you shoot alongside the couple's photographer and videographer?",
        a: "Yes, and we coordinate with them at the timeline stage so nobody is in anyone's frame. Our shot list is deliberately different from theirs — design, install, room, vendor detail — which makes the two sets complementary rather than competing.",
      },
      {
        q: "Do you cover the wedding itself, or only styled shoots?",
        a: "Both. Styled shoots and install coverage start at $450 for two hours; full event documentation with a vertical recap starts at $850 for four hours. Many planners book the install block rather than the whole day, because that is where their own marketing footage lives.",
      },
      {
        q: "Who owns the images, and can my vendors use them?",
        a: "They are delivered to you with usage rights for your own marketing, and we provide a vendor-credit set you can share. Vendors using the images for their marketing is typically fine with credit, and we will put the exact terms in the proposal so it is unambiguous.",
      },
      {
        q: "Can you turn one event into content for the whole season?",
        a: "That is the intent. One well-covered event produces a recap reel, several vertical design clips, a vendor set, and dozens of stills — which is a quarter of social content plus the portfolio page, from a single evening.",
      },
    ],
  },

  {
    slug: "event-coordinators",
    kind: "audience",
    title: "Video & Photo for Event Coordinators",
    description:
      "Event coordinators and corporate event planners: photo and video coverage from $450, sponsor-visibility documentation, same-day social selects, and a recap video that sells next year's event.",
    eyebrow: "Who We Work With",
    h1: "Coverage that renews your sponsors",
    lede:
      "Galas, conferences, fundraisers, and activations documented so the sponsor report writes itself and next year's sell sheet already has its hero image.",
    priceFrom: "from $450",
    question: "What should event coverage deliver besides photos?",
    answer:
      "Three things photos alone do not: deliberate sponsor and partner visibility documentation for renewal conversations, a 30 to 90 second vertical recap posted while the event is still news, and attendance-proof imagery for the next sell sheet. Gray Content Studio packages all of it from $450 for two hours, $850 for four hours with a recap video, and $1,400 for six hours with a cinematic recap and three to four clips.",
    facts: [
      { label: "Packages", value: "$450 / $850 / $1,400 for 2, 4, and 6 hours" },
      { label: "Same-day selects", value: "+$200, for posting during or right after the event" },
      { label: "Extra crew", value: "Second photographer $300, second videographer $400" },
      { label: "On-site headshot station", value: "$250, consistently the most used activation" },
    ],
    sections: [
      {
        heading: "The deliverable your board actually asks for",
        body:
          "Coordinators are not judged on whether the photos were pretty. They are judged on whether the sponsor saw their logo, whether the recap moved next year's ticket sales, and whether the post-event report had evidence in it. We shoot the run of show against a list that includes those outcomes, not just the moments.",
      },
      {
        heading: "What we need from you, and when",
        body:
          "A run of show, a shot priority list, and the names of the five people and three logos that must be photographed. That is it, and it is the difference between coverage and documentation.",
        bullets: [
          "Run of show with the two or three moments that cannot be missed",
          "Sponsor tier list, so activation coverage matches what each one paid for",
          "VIP and board names with a face to match, handled discreetly on arrival",
          "Where the content is going — a program, a report, a sell sheet, or the feed",
        ],
      },
      {
        heading: "Posting speed is the whole point for some events",
        body:
          "A conference recap published Thursday afternoon reaches the people still in the building. The same recap published the following Tuesday is an archive. Same-day social selects are $200 and 24 to 48 hour photo selects $150, which is cheap relative to what the timing buys — and worth skipping entirely for an event whose content is for the annual report.",
      },
    ],
    deliverables: [
      { name: "Online gallery", detail: "40 to 125+ edited images depending on package, grouped by moment and sponsor." },
      { name: "Recap video", detail: "30 to 90 second vertical or cinematic recap, captioned and ready to post." },
      { name: "Sponsor set", detail: "Deliberate activation, signage, and logo coverage, sorted per sponsor." },
      { name: "Micro-content clips", detail: "Two to four vertical clips for the feed during and after the event." },
    ],
    rateIds: ["evtessentials", "evtstory", "evtspotlight", "evtsameday", "evtheadshots", "evtdrone"],
    relatedWork: ["ccwa", "exxonmobil", "vpap"],
    relatedPages: ["washington-dc", "wedding-planners", "nonprofit-directors", "venue-managers", "livestream-production", "corporate-communications"],
    industries: ["restaurants", "medical"],
    articles: ["event-content-checklist", "hybrid-event-video-guide"],
    faqs: [
      {
        q: "How many photographers do we need for a 300-person event?",
        a: "One covers a single-room event of that size adequately. Two is right when there are concurrent sessions, a separate reception space, or a step-and-repeat that has to be staffed continuously — an additional photographer is $300 and an additional videographer $400 on a booked package.",
      },
      {
        q: "Can you stream the program as well as cover it?",
        a: "Yes. Livestream setup is $500 plus crew, and the recording becomes a chaptered replay, a 90-second recap, and speaker clips — which is usually more valuable than the live audience itself.",
      },
      {
        q: "How do you handle guests who do not want to be photographed?",
        a: "Tell us at the briefing, or have the registration desk flag them. We work from a no-photo list, avoid identifiable frames of anyone who declines, and will remove a frame on request after the fact without argument.",
      },
      {
        q: "Do you travel for events outside Richmond?",
        a: "Yes. The first 25 round-trip miles are included, then $0.75 per mile, with overnight travel at $250 per night for events that start early or end late enough to make a same-day return unsafe.",
      },
    ],
  },

  {
    slug: "photoshoot-producers",
    kind: "audience",
    title: "Production Support for Photoshoot Producers & Managers",
    description:
      "Photoshoot producers and production managers: crew, second camera, lighting packages, BTS content, and licensed drone on day rates from a studio that works to a call sheet rather than around one.",
    eyebrow: "Who We Work With",
    h1: "Crew that reads the call sheet",
    lede:
      "Second camera, lighting, audio, drone, and behind-the-scenes capture on day rates — booked as part of your production, not as a vendor with its own opinions about the schedule.",
    priceFrom: "from $500/day",
    question: "Can you work as crew on a production someone else is producing?",
    answer:
      "Yes. Gray Content Studio books as crew on day rates: videographer $900 full day or $500 half day, second camera operator $500 per day, photographer add-on $600, lighting package $200, professional audio $150, gimbal $100, and licensed Part 107 drone $300 standard or $500 FPV. We work to your call sheet, your shot list, and your deliverable spec, and hand over media at wrap or cut to your schedule.",
    facts: [
      { label: "Crew day rates", value: "Operator $900 full / $500 half; second camera $500" },
      { label: "Packages", value: "Lighting $200, pro audio $150, gimbal $100, teleprompter $125" },
      { label: "Licensed aerial", value: "$300 standard, $500 FPV, Part 107 with airspace authorization" },
      { label: "Media handover", value: "At wrap on your drives, or cut in post to your spec" },
    ],
    sections: [
      {
        heading: "We have been on the other side of the call sheet",
        body:
          "Production for ExxonMobil, Anthem, Dominion Energy, and LL Flooring means working inside someone else's approval chain, brand guidelines, and schedule. That is a different skill from running your own shoot: no reinventing the look on the day, no renegotiating the shot list at 2pm, and no surprises in the deliverable spec.",
      },
      {
        heading: "What producers actually book us for",
        body:
          "Rarely the whole production. Usually the piece that would otherwise need a second vendor, a second insurance certificate, and a second invoice.",
        bullets: [
          "Motion unit on a stills shoot — BTS, campaign cutdowns, and social verticals from the same set",
          "Second camera on interview days, so a safety angle always exists",
          "Licensed aerial, including airspace authorization requested in advance",
          "Post only — editing at $75 to $125 per hour, color grading, captions, and platform versions",
        ],
      },
      {
        heading: "Paperwork, insurance, and the parts that stall a booking",
        body:
          "Certificates of insurance, W-9s, NDAs, and venue requirements are routine here, and we would rather handle them at booking than the morning of load-in. Permit coordination is $150 each and location scouting $150 per location if those sit on your plate and you would rather they did not.",
      },
    ],
    deliverables: [
      { name: "Camera original media", detail: "Handed over at wrap on your drives, with a card report and naming convention." },
      { name: "BTS and social set", detail: "Behind-the-scenes stills and verticals cut from the same day, captioned." },
      { name: "Cut deliverables", detail: "Optional post to your spec — edit, grade, captions, platform versions." },
      { name: "Compliance pack", detail: "COI, drone authorization record, and signed releases filed with the job." },
    ],
    rateIds: ["videofull", "secondcam", "photoaddon", "lighting", "drone", "advedit"],
    relatedWork: ["exxonmobil", "ll-flooring", "anthem"],
    relatedPages: ["ad-agencies", "photography", "drone-video", "video-editing", "advertising-managers"],
    industries: ["ecommerce", "automotive"],
    articles: ["video-production-process-explained", "drone-video-what-to-know"],
    faqs: [
      {
        q: "Do you carry production insurance and provide a COI?",
        a: "Yes, and we would rather send it at booking than be asked for it at load-in. Tell us the venue's required limits and additional-insured language and we will have the certificate issued before the date is locked.",
      },
      {
        q: "Will you work under our creative direction without pushing your own?",
        a: "Yes. On a booked crew day the look is yours. We will raise a technical risk — a lighting conflict, an audio problem, an airspace restriction — because not raising it is worse, and then shoot what the call sheet says.",
      },
      {
        q: "Can we book you for post only?",
        a: "Yes. Editing is $75 per hour basic and $125 advanced, with color grading at $150, captions at $50, and vertical conversions at $35, delivered against your spec and review process.",
      },
      {
        q: "How do you handle overtime and extended days?",
        a: "Day rates cover eight hours for a full day and four for a half. Beyond that we quote additional hours up front rather than invoicing a surprise, and we will tell you at the scout if the shot list does not fit the day.",
      },
    ],
  },

  {
    slug: "advertising-managers",
    kind: "audience",
    title: "Creative Production for Advertising & Paid Media Managers",
    description:
      "Ad managers: performance creative built as a rotation set, not a single hero spot. Hook variants, lengths, and formats from one shoot, with specs matched to Meta, TikTok, YouTube, and Amazon.",
    eyebrow: "Who We Work With",
    h1: "Creative your rotation will not burn through",
    lede:
      "One shoot, a variant matrix — hooks, lengths, aspect ratios, and offers — so the account has something to swap in when frequency climbs and CPA follows.",
    priceFrom: "from $1,500",
    question: "How many creative variants does a paid social campaign need?",
    answer:
      "Plan on eight to fifteen variants per concept for a campaign with meaningful spend. Vary the hook first, then length, then format, keeping the body consistent so the test reads cleanly. Production-wise this is one shoot: a finished commercial is $1,500, short-form versions are $50 each, reel edits $75, and vertical conversions $35 — which makes a full rotation set inexpensive relative to the media it protects.",
    facts: [
      { label: "Base spot", value: "$1,500 finished 30–60 second commercial" },
      { label: "Variants", value: "Short-form version $50, reel edit $75, vertical conversion $35" },
      { label: "Full campaign", value: "from $6,500 with strategy, storyboard, and multi-day production" },
      { label: "Specs", value: "Meta, TikTok, YouTube, Amazon, and CTV delivery specs built in" },
    ],
    sections: [
      {
        heading: "The creative is the targeting now",
        body:
          "With broad targeting and automated placement doing more of the work, the hook is the audience selector. That changes what production should deliver: not one beautifully finished film, but a matrix where the first second differs enough to attract different people, on a body consistent enough that you can tell which first second did it.",
      },
      {
        heading: "The matrix we build by default",
        body:
          "Agreed before the shoot, because it determines what gets filmed. Retrofitting a variant set from a finished hero spot means cropping and trimming, which is how a campaign ends up with fifteen assets that all fatigue at once.",
        bullets: [
          "Three to five hooks — problem-first, product-first, testimonial-first, pattern-break, price-first",
          "Four lengths — 6s bumper, 15s, 30s, and a 60s for YouTube in-stream",
          "Three formats — 9:16, 1:1, 16:9, framed in-camera rather than cropped",
          "Swappable end cards so an offer change is an export, not a reshoot",
        ],
      },
      {
        heading: "Judged on performance before",
        body:
          "Creative for 1MD Nutrition, Hair La Vie, and Essential Elements was measured on return, not on craft awards. The lessons were consistent and slightly uncomfortable: UGC-style framing often beats studio polish on cold traffic, captions carry the claim because the sound is off, and the product belongs on screen before the brand does.",
      },
    ],
    deliverables: [
      { name: "Variant matrix", detail: "Eight to fifteen cuts across hook, length, and format, named for your ad manager." },
      { name: "Spec-correct exports", detail: "Aspect, length, safe zones, and codec per platform, not one master cropped." },
      { name: "Static pulls", detail: "Frame grabs and on-set stills so the same concept runs in static placements." },
      { name: "Swappable end cards", detail: "Offer and CTA cards you can change without new production." },
    ],
    rateIds: ["commercial", "campaign", "shortform", "reeledit", "vertical", "thumbnail"],
    relatedWork: ["1md-nutrition", "hair-la-vie", "essential-elements"],
    relatedPages: ["commercial-production", "product-videos", "ad-agencies", "ecommerce-brands", "marketing-directors"],
    industries: ["ecommerce", "automotive", "gyms"],
    articles: ["video-ad-creative-that-converts", "short-form-video-strategy-2026"],
    faqs: [
      {
        q: "Can you work from our existing winning creative and just extend it?",
        a: "Yes, and it is often the best use of budget. Send the top performers and the data on why they won; we will shoot a batch that keeps what is working and varies only the parts worth testing.",
      },
      {
        q: "How fast can you turn around new variants when something fatigues?",
        a: "From existing footage, two to four business days for a new variant set, or 48 hours at a 30% rush. Keeping the project archived at $50 a year is what makes that possible rather than a new project.",
      },
      {
        q: "Do you deliver in the aspect ratios and specs each platform wants?",
        a: "Yes, built from the specs rather than cropped toward them. Tell us the placements at kickoff and the deliverable list is written against Meta, TikTok, YouTube, Amazon, and CTV requirements.",
      },
      {
        q: "Will you shoot UGC-style creative, not just polished spots?",
        a: "Yes. Deliberately rough, handheld, phone-framed creative is a format choice, not a lower standard, and on cold traffic it frequently outperforms the polished cut. We will shoot both from the same session so you can test them against each other.",
      },
    ],
  },

  {
    slug: "marketing-directors",
    kind: "audience",
    title: "Video Production for Marketing Directors",
    description:
      "An outsourced production department for in-house marketing leads — one partner for brand film, campaign creative, social content, and events, on a published rate card with predictable review cycles.",
    eyebrow: "Who We Work With",
    h1: "The production department you do not have to hire",
    lede:
      "One partner across brand, campaign, social, and event work — with a rate card you can budget from and a review process that survives six stakeholders.",
    priceFrom: "from $1,400/month",
    question: "Is it cheaper to hire an in-house videographer or use a studio?",
    answer:
      "An in-house videographer costs roughly $65,000 to $90,000 a year fully loaded, plus equipment, and gives you one skill set. The same budget at studio rates buys a full day of production monthly, a brand film, a commercial campaign, and specialist post — editing, color, motion graphics, drone — without hiring for each. In-house wins when volume is high and consistent; a studio wins when the work is varied or seasonal.",
    facts: [
      { label: "Monthly content", value: "from $1,400 for a shoot day and 4–8 finished pieces" },
      { label: "Brand film", value: "from $3,800" },
      { label: "Campaign", value: "from $6,500 with strategy, storyboard, and variants" },
      { label: "Budgeting", value: "Public 86-line rate card, so a plan can be built before a call" },
    ],
    sections: [
      {
        heading: "What a marketing lead is actually buying",
        body:
          "Not footage. Predictability. A number you can put in next year's budget, a review process that does not consume your week, a partner who remembers last quarter's brand decisions, and deliverables that arrive in the formats your channels need without a round of re-exports. Those are process promises, and they are easier to evaluate than a reel.",
      },
      {
        heading: "How the engagement runs",
        body:
          "Quarterly planning, monthly production, continuous delivery. You get one point of contact, a shared asset library, and a review room where your stakeholders leave timestamped comments instead of conflicting emails.",
        bullets: [
          "One quarterly planning session mapping content to campaigns, launches, and seasons",
          "One production day a month, shot against the full quarter's deliverable list",
          "A review room per project with version history and recorded approvals",
          "An asset library you keep, organized so last year's footage is findable",
        ],
      },
      {
        heading: "Enterprise discipline at mid-market rates",
        body:
          "The studio has delivered inside the approval chains of ExxonMobil, Anthem, Dominion Energy, and LL Flooring. The habits that work there — written deliverable manifests, brand compliance checks, accessibility by default, archived projects — cost nothing extra to apply to a $1,400 monthly package, and they are most of why projects land on time.",
      },
    ],
    deliverables: [
      { name: "Quarterly content plan", detail: "Deliverables mapped to campaigns and dates before anything is shot." },
      { name: "Monthly asset drop", detail: "Finished pieces in every channel format, named and sized for your stack." },
      { name: "Review room", detail: "Timestamped comments, stacked versions, and recorded approvals per project." },
      { name: "Asset library", detail: "Organized, searchable store of everything produced, including b-roll selects." },
    ],
    rateIds: ["calendar", "videofull", "brandstory", "commercial", "advedit", "analytics"],
    relatedWork: ["ll-flooring", "dominion-energy", "anthem"],
    relatedPages: ["video-production", "social-media-management", "advertising-managers", "corporate-communications", "brand-films"],
    industries: ["saas", "medical", "ecommerce"],
    articles: ["how-much-does-video-production-cost", "video-production-process-explained"],
    faqs: [
      {
        q: "Can you work alongside our existing agency?",
        a: "Yes, and frequently do. Agencies bring strategy and media; we bring production capacity and specialist post. Tell us who owns which decision at kickoff and the arrangement is straightforward.",
      },
      {
        q: "How do you handle a review with six stakeholders?",
        a: "In one room, with comments attached to timecodes and approvals recorded against a named person. That makes the third round of notes visibly the third round, which is how scope conversations stay factual.",
      },
      {
        q: "Can we start small and scale up?",
        a: "Yes. Most relationships here start with a single project or one month of content and expand once the cadence proves out. There is no retainer minimum to find out whether the fit is right.",
      },
      {
        q: "Will we be able to reuse the footage after the project?",
        a: "Yes. Final deliverables are yours, raw footage delivery is a $200 add-on, and a one-year project archive is $50 — which is what lets next year's campaign start from this year's b-roll instead of a new shoot.",
      },
    ],
  },

  {
    slug: "ad-agencies",
    kind: "audience",
    title: "White-Label Video Production for Agencies",
    description:
      "A production and post partner for agencies — crew on day rates, overflow editing at $75 to $125 an hour, motion graphics, and licensed drone, delivered to your spec under your brand.",
    eyebrow: "Who We Work With",
    h1: "Your production department, invisible",
    lede:
      "Crew, post, motion, and aerial on day and hourly rates — delivered to your spec, under your name, with no contact with your client unless you want it.",
    priceFrom: "from $500/day",
    question: "Do you white-label production for agencies?",
    answer:
      "Yes. Gray Content Studio works as an unbranded production and post partner: crew at $900 per full day or $500 per half day, second camera $500, editing at $75 to $125 per hour, motion graphics at $125 per hour, color grading $150, and Part 107 drone at $300. Deliverables go to your spec with no watermarks, no credit requirements, and no client contact unless you ask us to join a call.",
    facts: [
      { label: "Crew", value: "$900 full day, $500 half day, second operator $500" },
      { label: "Overflow post", value: "$75/hr basic edit, $125/hr advanced and motion" },
      { label: "Credit", value: "None required — the work ships as yours" },
      { label: "Capacity", value: "Multi-camera days, multi-city blocks, and rush at +30% / +50%" },
    ],
    sections: [
      {
        heading: "Agencies lose money on the capacity problem",
        body:
          "Winning a video-heavy account and then subcontracting it piecemeal means three vendors, three invoices, three quality levels, and a margin that evaporates in coordination. One partner covering crew through finishing turns that into a single line item you can mark up predictably, and a single phone call when a date moves.",
      },
      {
        heading: "What we take off your plate",
        body:
          "The parts that are hardest to staff on short notice and hardest to quote accurately.",
        bullets: [
          "Shoot days anywhere from Richmond through Hampton Roads, Northern Virginia, and DC",
          "Overflow editing when your editor is booked and the deadline is not moving",
          "Motion graphics, title systems, and data visualization at $125 per hour",
          "Licensed aerial with airspace authorization, which is the usual last-minute blocker",
        ],
      },
      {
        heading: "Working inside your process",
        body:
          "We adopt your naming conventions, your review platform, your delivery specs, and your client's brand guidelines. Project files are handed over on request so you are never dependent on us for the next round, which is the arrangement that makes agencies comfortable enough to use a partner twice.",
      },
    ],
    deliverables: [
      { name: "Unbranded masters", detail: "Delivered to your spec and naming convention, no watermarks or credits." },
      { name: "Project files", detail: "Editable projects with assets collected, handed over on request." },
      { name: "Crew and kit", detail: "Operators, lighting, audio, gimbal, drone, booked per day as needed." },
      { name: "Compliance pack", detail: "COI, releases, and drone authorization filed for your client's records." },
    ],
    rateIds: ["videofull", "secondcam", "advedit", "motion", "colorgrade", "drone"],
    relatedWork: ["exxonmobil", "anthem", "iheartradio"],
    relatedPages: ["photoshoot-producers", "advertising-managers", "video-editing", "motion-graphics", "pr-firms"],
    industries: ["ecommerce", "saas"],
    articles: ["video-production-process-explained", "how-much-does-video-editing-cost"],
    faqs: [
      {
        q: "Will you stay off our client calls?",
        a: "Entirely, if that is what you want. Some agencies prefer us on technical calls as their production team; others want no contact at all. Either arrangement is fine as long as it is agreed at kickoff.",
      },
      {
        q: "What are your rush capabilities?",
        a: "48-hour delivery at +30% and same-day at +50%, subject to crew availability. For a recurring account we will hold capacity if you tell us the production calendar in advance.",
      },
      {
        q: "Can you match a look we have already established for a client?",
        a: "Yes. Send reference cuts and, if available, LUTs and project files. Matching an existing grade and graphics package is faster than designing one, and we will rebuild templates so your team can carry it forward.",
      },
      {
        q: "How is pricing structured for agency work?",
        a: "Straight off the published rate card, with no agency surcharge, so your markup is yours. Volume arrangements are quoted as a standing rate once there is a recurring calendar to plan against.",
      },
    ],
  },

  {
    slug: "pr-firms",
    kind: "audience",
    title: "Video for PR & Communications Firms",
    description:
      "PR and comms firms: broadcast-ready b-roll packages, executive statements, crisis-response video, media-ready soundbites, and livestreamed announcements produced on newsroom timelines.",
    eyebrow: "Who We Work With",
    h1: "Assets a newsroom will actually use",
    lede:
      "B-roll packages, executive statements, and soundbites cut to broadcast specs — produced fast enough to matter and clean enough to air.",
    priceFrom: "from $500",
    question: "What is in a broadcast b-roll package?",
    answer:
      "A usable b-roll package contains 90 to 120 seconds of clean, unbranded footage in 10 to 20 second shots, an on-camera statement from a named spokesperson with lower-third information supplied as text rather than burned in, two or three soundbites under 20 seconds each, a shot list with timecodes, and a caption or transcript file. Delivered as broadcast-spec files, not a social export. Half-day production for one starts at $500.",
    facts: [
      { label: "Production", value: "from $500 half day, $900 full day" },
      { label: "Rush", value: "48-hour +30%, same-day +50% for announcement timelines" },
      { label: "Delivery", value: "Broadcast-spec masters, clean audio stems, transcript, and shot list" },
      { label: "Livestream", value: "$500 setup for announcements and press conferences" },
    ],
    sections: [
      {
        heading: "Most media kits fail on technical grounds",
        body:
          "An assignment desk drops a package for reasons that have nothing to do with the story: burned-in graphics they cannot remove, music they cannot clear, shots too short to cut, no clean audio, no transcript, wrong frame rate. Producing to those requirements is not expensive, it is just a different checklist — and it is the difference between coverage and a dead attachment.",
      },
      {
        heading: "The assets a comms team keeps needing",
        body:
          "Built once in advance, they make the fast-moving moments survivable. Trying to produce them during a crisis is how a statement ends up filmed on a phone in a hallway.",
        bullets: [
          "Evergreen b-roll of the facility, the work, and the people, refreshed annually",
          "Executive statement setup documented, so a same-day recording looks consistent",
          "Soundbite library — the three things the organization always has to say",
          "Captioned social cuts of each statement, because the feed is where it spreads first",
        ],
      },
      {
        heading: "Speed without looking rushed",
        body:
          "Announcement and response work lives on 24-hour clocks. Rush delivery is +30% for 48 hours and +50% for same day, and the practical requirement is that the setup be pre-decided: a known room, a known lighting configuration, a known graphics template. Deciding those once in a calm week is what makes the urgent version look deliberate.",
      },
    ],
    deliverables: [
      { name: "B-roll package", detail: "90 to 120 seconds of clean, unbranded, cuttable footage with a timecoded shot list." },
      { name: "Statement master", detail: "On-camera statement, broadcast spec, with clean audio and no burned-in graphics." },
      { name: "Soundbite set", detail: "Two to three sub-20-second quotes, transcribed and timecoded." },
      { name: "Social versions", detail: "Captioned vertical and square cuts for the channels that move first." },
    ],
    rateIds: ["videohalf", "interview", "audio", "livestream", "captions", "advedit"],
    relatedWork: ["zohran-mamdani", "vpap", "anthem"],
    relatedPages: ["washington-dc", "corporate-communications", "political-campaigns", "livestream-production", "ad-agencies", "nonprofit-directors"],
    industries: ["medical", "saas"],
    articles: ["internal-communications-video-guide", "hybrid-event-video-guide"],
    faqs: [
      {
        q: "How fast can you produce and deliver a statement video?",
        a: "Same day is possible at a 50% rush when the setup is pre-decided and the spokesperson is available. Record in the morning, deliver broadcast and social versions by afternoon. Without a pre-decided setup, expect to lose two hours to lighting and room decisions.",
      },
      {
        q: "Do you deliver files a TV station can actually ingest?",
        a: "Yes — correct frame rate, resolution, and audio configuration, with graphics supplied as separate text rather than burned in, plus a transcript and timecoded shot list. That is what keeps a package from being discarded at the desk.",
      },
      {
        q: "Can you cover a press conference and stream it?",
        a: "Yes. Livestream setup is $500 plus crew, with local full-quality recording running in parallel so the replay, the recap, and the soundbite cuts all come from a clean master rather than the stream.",
      },
      {
        q: "Will you sign an NDA and keep a project confidential before announcement?",
        a: "Yes, routinely. Pre-announcement work is embargo-sensitive by default here: access-controlled delivery links, no portfolio use without written permission, and nothing published on our side until you say so.",
      },
    ],
  },

  {
    slug: "nonprofit-directors",
    kind: "audience",
    title: "Video for Nonprofits & Development Directors",
    description:
      "Nonprofit video that raises money — impact films, donor and beneficiary stories, gala coverage from $450, and grant-report documentation. Produced for VPAP, CCWA, and Visit Tappahannock.",
    eyebrow: "Who We Work With",
    h1: "Make the mission specific enough to fund",
    lede:
      "Impact films, donor stories, and event coverage built for the ask — the gala screen, the grant report, the year-end appeal, and the major-gift conversation.",
    priceFrom: "from $450",
    question: "What kind of video raises the most money for a nonprofit?",
    answer:
      "A single beneficiary story, two to three minutes, specific enough that a donor can picture one person rather than a population. It outperforms organizational overview films consistently, because giving is triggered by identifiable need rather than scale. Budget it as the year's one film, screen it at the gala, cut it into a 60-second year-end appeal and three vertical clips, and reuse it in grant reports. Production starts at $900 for a shoot day.",
    facts: [
      { label: "Event coverage", value: "from $450; gala package with recap video $850–$1,400" },
      { label: "Impact film", value: "from $900 shoot day; $3,800 for a full brand-level film" },
      { label: "Built for", value: "Gala screen, year-end appeal, grant reports, major-gift meetings" },
      { label: "Done for", value: "VPAP, Community College Workforce Alliance, Visit Tappahannock" },
    ],
    sections: [
      {
        heading: "The overview film nobody gives to",
        body:
          "Most nonprofit video is an organizational summary: history, programs, statistics, a board member explaining the model. It is accurate and it raises nothing, because people do not give to systems. One person, one situation, one change, told without narration explaining what to feel, consistently outperforms it — and it is cheaper to make.",
      },
      {
        heading: "One production, every funding moment",
        body:
          "Development calendars are predictable, which means a single shoot can be planned against all of them rather than scrambled for each.",
        bullets: [
          "Gala or luncheon screen film, sized for a room with imperfect audio",
          "60-second year-end appeal cut for email and social",
          "Three vertical clips for the giving-day push",
          "Grant-report documentation: program footage with dates and outcomes attached",
        ],
      },
      {
        heading: "Dignity is a production decision",
        body:
          "Beneficiary stories go wrong when the subject is lit, framed, and scored as a victim. We interview people as experts on their own lives, show consent in writing before anything is published, let them see the cut, and decline footage that works for the appeal but would embarrass the person in it a year later. It is also, practically, the version that holds up when a reporter asks about it.",
      },
    ],
    deliverables: [
      { name: "Impact film", detail: "Two to three minute story film, mixed to play in a loud banquet room." },
      { name: "Appeal cut", detail: "60-second version with an on-screen ask and giving URL, captioned." },
      { name: "Vertical clips", detail: "Three social cuts for giving-day and campaign pushes." },
      { name: "Report documentation", detail: "Program footage and stills organized for grant reporting and renewals." },
    ],
    rateIds: ["evtstory", "videofull", "interview", "brandstory", "captions", "evtsameday"],
    relatedWork: ["vpap", "ccwa", "visit-tappahannock"],
    relatedPages: ["washington-dc", "event-coordinators", "testimonial-videos", "livestream-production", "pr-firms", "richmond-va"],
    industries: ["medical"],
    articles: ["nonprofit-video-fundraising", "event-content-checklist"],
    faqs: [
      {
        q: "We have a small budget. What is the one thing worth producing?",
        a: "One beneficiary story, two to three minutes, from a single $900 shoot day. Cut it for the gala screen, the year-end appeal, and three social clips. That one asset does more than four cheaper pieces spread across the year.",
      },
      {
        q: "Do you offer nonprofit rates?",
        a: "We work from the same published rate card, and we will tell you honestly which line items to cut to fit a budget rather than quietly producing a thinner version at the same price. For recurring annual work we quote a standing arrangement.",
      },
      {
        q: "How do you handle consent for vulnerable participants?",
        a: "Written release before publication, the subject sees the cut before anyone else does, and we decline footage that serves the appeal at the cost of the person in it. Guardian consent where applicable, documented with the project.",
      },
      {
        q: "Can you film at our gala and also produce the film we screen there?",
        a: "Yes, and they should be planned together. The impact film is produced in the weeks before; event coverage from $450 documents the night itself and produces next year's save-the-date assets.",
      },
    ],
  },

  {
    slug: "realtors",
    kind: "audience",
    title: "Video & Photography for Realtors and Brokerages",
    description:
      "Listing media for agents: $250 property photography, cinematic tours, $300 licensed drone aerials, vertical reels, and the agent brand film that wins the listing appointment.",
    eyebrow: "Who We Work With",
    h1: "Win the listing, then sell the house",
    lede:
      "Listing photography, tours, and aerials that make a property look like the comp everyone else is chasing — plus the agent film that gets you hired in the first place.",
    priceFrom: "from $250",
    question: "Is video worth it for real estate listings?",
    answer:
      "For the listing, video helps; for winning the listing, it is decisive. Sellers choose the agent whose marketing looks best in the appointment, which is why the agent brand film and a consistent listing package tend to return more than any single property video. Practically: $250 property photography, $300 drone aerials, a half-day shoot at $500 for a cinematic tour, and $175 per vertical reel.",
    facts: [
      { label: "Property photography", value: "$250 per property, $10 per edited image" },
      { label: "Aerials", value: "$300 licensed Part 107 drone, $500 FPV" },
      { label: "Vertical reels", value: "$175 each, or $35 to convert an existing cut" },
      { label: "Agent brand film", value: "from $3,800, the listing-appointment asset" },
    ],
    sections: [
      {
        heading: "Listing media is table stakes; agent media is the differentiator",
        body:
          "Every agent at the appointment has photos and most now have a drone clip. What almost none of them have is a film showing how they market — the photographer working, the aerials, the reels, the open house, the offer. Showing that is more persuasive than any page of a listing presentation, because it demonstrates the service instead of claiming it.",
      },
      {
        heading: "A repeatable listing package",
        body:
          "The point is consistency. When every listing you publish looks the same, sellers start recognizing your marketing before they recognize your name.",
        bullets: [
          "Full stills set, lens-corrected, with a twilight exterior when the schedule allows",
          "60 to 90 second cinematic tour, cut to how a buyer would walk the house",
          "Aerials establishing lot, roof line, and neighborhood context",
          "Two vertical reels — one for your account, one for the brokerage",
        ],
      },
      {
        heading: "Turnaround that matches a weekend launch",
        body:
          "Standard delivery is five to seven business days; rush at +30% gets stills and a tour back within 48 hours. For a property going live on a Thursday, that rush is usually the correct spend, and it is the only reliable way to have reels ready for the first weekend of showings.",
      },
    ],
    deliverables: [
      { name: "Listing stills", detail: "Edited set sized for MLS, portals, print, and social." },
      { name: "Cinematic tour", detail: "60 to 90 seconds with licensed music, titles, and property details." },
      { name: "Aerial set", detail: "Stills and motion placing the property in its neighborhood." },
      { name: "Two vertical reels", detail: "Captioned, hook-first cuts for your feed and the brokerage account." },
    ],
    rateIds: ["realestate", "photoedit", "videohalf", "drone", "evtreel", "brandstory"],
    relatedWork: ["ll-flooring", "visit-tappahannock"],
    relatedPages: ["home-builders", "real-estate-video", "drone-video", "property-managers", "headshots", "short-pump-va"],
    industries: ["real-estate"],
    articles: ["real-estate-video-guide", "drone-video-what-to-know"],
    faqs: [
      {
        q: "How quickly can you shoot and deliver a new listing?",
        a: "Shooting within two to three business days of booking, and standard delivery in five to seven. At a 30% rush, stills and a tour come back within 48 hours, which is what a Thursday launch needs.",
      },
      {
        q: "Do you offer a per-listing rate for recurring work?",
        a: "Yes. Agents and brokerages with steady volume are quoted as a standing arrangement rather than per property, which also keeps the look identical across every listing you publish.",
      },
      {
        q: "Can you shoot occupied homes?",
        a: "Yes, and we will send a prep checklist for the seller in advance — surfaces clear, blinds open, lamps on, cars moved, pets managed. Thirty minutes of preparation changes the images more than any amount of editing.",
      },
      {
        q: "Will the aerials be legal in my area?",
        a: "We fly under Part 107 and request airspace authorization in advance where it is needed, which includes much of eastern Henrico near Richmond International. Where flight is not permitted we say so at booking and shoot an elevated alternative.",
      },
    ],
  },

  {
    slug: "property-managers",
    kind: "audience",
    title: "Video & Photo for Property Managers and CRE",
    description:
      "Property managers and commercial real estate: amenity and unit tours, leasing videos, aerial site context, construction progress documentation, and photography that keeps listings filled.",
    eyebrow: "Who We Work With",
    h1: "Lease it from the listing",
    lede:
      "Amenity films, unit tours, aerial site context, and leasing reels for multifamily, commercial, and mixed-use — shot once, reused across every syndication feed.",
    priceFrom: "from $250",
    question: "What video do multifamily and commercial properties need?",
    answer:
      "Four things: an amenity film showing the shared spaces and the location, a tour per floor plan rather than per unit, aerial context placing the property relative to employers and transit, and vertical reels for the leasing team to send directly to prospects. Photography is $250 per property, a half-day shoot is $500, and aerials are $300 — so a full leasing package typically runs $1,200 to $2,200.",
    facts: [
      { label: "Property photography", value: "$250 per property, $10 per edited image" },
      { label: "Amenity film", value: "from $500 half day plus $300 aerials" },
      { label: "Per floor plan", value: "One tour per plan, not per unit — reusable as units turn" },
      { label: "Progress documentation", value: "Recurring aerial and ground capture for construction and lease-up" },
    ],
    sections: [
      {
        heading: "Shoot floor plans, not units",
        body:
          "The expensive mistake in multifamily media is shooting individual apartments, which go stale the moment the unit is leased or repainted. Shooting one tour per floor plan in the best-conditioned unit available gives you an asset that stays accurate through turnover, and lets the leasing team send a relevant tour within minutes of an inquiry.",
      },
      {
        heading: "What prospects decide on, in order",
        body:
          "Location, amenities, light, and layout — roughly in that order, and only the last of those is well served by a photo set.",
        bullets: [
          "Aerial context — distance to employers, transit, retail, parks, and the skyline",
          "Amenity film — lobby, fitness, pool, rooftop, coworking, pet areas, parking",
          "Floor-plan tours showing flow and natural light rather than staged furniture",
          "Neighborhood b-roll, which is what makes a relocating renter comfortable",
        ],
      },
      {
        heading: "Documentation for ownership, not just leasing",
        body:
          "The same visits produce what asset managers and investors need: construction progress from a fixed aerial position month to month, condition documentation before and after capital projects, and stills for offering memoranda and annual reports. Scheduling those alongside leasing media is far cheaper than commissioning them separately.",
      },
    ],
    deliverables: [
      { name: "Amenity film", detail: "60 to 90 second property film for the website and syndication feeds." },
      { name: "Floor-plan tours", detail: "One tour per plan, captioned, reusable as units turn." },
      { name: "Aerial context set", detail: "Stills and motion placing the property against employers and transit." },
      { name: "Leasing reels", detail: "Vertical cuts the leasing team can send directly from a phone." },
    ],
    rateIds: ["realestate", "videohalf", "drone", "photoedit", "evtreel", "archive"],
    relatedWork: ["ll-flooring", "dominion-energy"],
    relatedPages: ["realtors", "real-estate-video", "drone-video", "franchise-marketers", "henrico-va"],
    industries: ["real-estate", "contractors"],
    articles: ["real-estate-video-guide", "drone-video-what-to-know"],
    faqs: [
      {
        q: "Can you shoot while the property is occupied and operating?",
        a: "Yes. Amenity and common-area shooting is scheduled for low-traffic hours, and we work from a no-photo policy for residents. For units, we shoot a vacant unit of each plan rather than disturbing a tenancy.",
      },
      {
        q: "How often should property media be refreshed?",
        a: "Amenity and exterior media every two to three years, or after any renovation. Floor-plan tours last until the plan itself changes. Aerial context is worth reshooting when the surrounding area develops, which in growth corridors is sooner than owners expect.",
      },
      {
        q: "Do you document construction progress on a schedule?",
        a: "Yes, from fixed aerial and ground positions so the months are comparable. It is quoted as a recurring visit rather than a project, and the archive at $50 a year keeps the full sequence retrievable.",
      },
      {
        q: "Can you deliver in the formats syndication feeds require?",
        a: "Yes — ILS and portal feeds have specific resolution, aspect, and length requirements, and we build the export list from them so assets are not rejected or auto-cropped badly.",
      },
    ],
  },

  {
    slug: "hr-recruiting",
    kind: "audience",
    title: "Video for HR, Talent Acquisition & Recruiting Teams",
    description:
      "Recruiting and HR video: role-specific day-in-the-life shorts, culture films, employee stories, onboarding libraries, and $100 team headshots — produced from one shoot day.",
    eyebrow: "Who We Work With",
    h1: "Fewer applicants, better ones",
    lede:
      "Role videos that show the actual job, culture films that survive the offer stage, and an onboarding library that stops repeating the same first-week conversation.",
    priceFrom: "from $900",
    question: "What should a recruiting video show?",
    answer:
      "The work itself, including the part that is hard. A 60 to 90 second role video showing the shift, the tools, the team, and the conditions filters candidates before they apply, cutting unqualified applications and early attrition. Avoid office-perk montages — they attract applicants who leave. One $900 shoot day covers three or four role videos plus footage for a culture film and onboarding.",
    facts: [
      { label: "Shoot day", value: "$900 covers 3–4 role videos plus culture footage" },
      { label: "Role video length", value: "60–90 seconds, one per position you hire repeatedly" },
      { label: "Team headshots", value: "$100 per person, or a $250 on-site station at an event" },
      { label: "Accessibility", value: "Captions included; subtitles $40 per additional language" },
    ],
    sections: [
      {
        heading: "Say the hard part out loud",
        body:
          "A recruiting video that only shows the good parts hires people who quit in month three, which is the most expensive outcome in hiring. Naming the early shift, the physical demand, the on-call rotation, or the volume of calls does not reduce good applications — it reduces wrong ones, and the candidates who proceed have already accepted the thing that would otherwise have surprised them.",
      },
      {
        heading: "Where the videos belong",
        body:
          "The careers page is the least important placement, because candidates arrive there after they are already interested. The high-return placements are earlier.",
        bullets: [
          "Embedded in the job post itself, where the apply decision happens",
          "In the first recruiter outreach email, which lifts response on cold candidates",
          "Attached to the offer letter, where it reduces decline and renege rates",
          "On a silent captioned loop at career fairs and in the lobby",
        ],
      },
      {
        heading: "Onboarding is the same shoot",
        body:
          "The footage that recruits also onboards. A welcome film, a benefits explainer with motion graphics instead of a slide deck, a facility orientation, and a safety or systems walkthrough all come from the same day. Training modules of three to six minutes, chaptered and captioned, replace the conversation HR currently repeats every Monday.",
      },
    ],
    deliverables: [
      { name: "Role videos", detail: "One 60 to 90 second video per position, captioned, vertical-ready." },
      { name: "Culture film", detail: "Two to three minutes for the careers page and the offer stage." },
      { name: "Onboarding set", detail: "Welcome, benefits, and orientation modules chaptered for an LMS." },
      { name: "Headshot library", detail: "Matched team portraits, with the setup documented for future hires." },
    ],
    rateIds: ["videofull", "interview", "headshots", "captions", "motion", "basicedit"],
    relatedWork: ["ccwa", "dominion-energy", "ll-flooring"],
    relatedPages: ["recruitment-videos", "training-videos", "headshots", "corporate-communications", "corporate-video"],
    industries: ["contractors", "medical", "restaurants"],
    articles: ["internal-communications-video-guide", "headshot-session-guide"],
    faqs: [
      {
        q: "Do employees need to be on camera?",
        a: "The effective versions have them. We interview rather than script, shoot long enough that people relax, and never publish a cut an employee has not seen. Anyone who declines is simply not in it, and we plan the shot list so their absence is not conspicuous.",
      },
      {
        q: "How long before a recruiting video shows results?",
        a: "Faster than most video, because the placement is at the decision point. Teams typically see application quality shift within the first full hiring cycle after embedding role videos in job posts and recruiter outreach.",
      },
      {
        q: "Can one day of filming really cover several roles?",
        a: "Yes, with a shot list built in advance and employees scheduled in windows. Three or four roles plus culture and onboarding b-roll is a realistic day at the $900 rate.",
      },
      {
        q: "Will the videos still be usable after a reorganization?",
        a: "Role and process videos age slower than ones built around named leaders or org structure, which is a reason to shoot the work rather than the hierarchy. Keeping the project archived at $50 a year makes a single-module reshoot match the rest.",
      },
    ],
  },

  {
    slug: "restaurant-owners",
    kind: "audience",
    title: "Video & Photo for Restaurants and Hospitality",
    description:
      "Restaurant content that fills tables — menu and signature-dish films, kitchen stories, vertical reels at $175, and monthly content packages from $1,400 timed to menus and seasons.",
    eyebrow: "Who We Work With",
    h1: "Make them hungry before they arrive",
    lede:
      "Signature dishes, the pass at service, the room at golden hour — shot so food looks the way it tastes and posted on a cadence that matches your menu.",
    priceFrom: "from $1,400/month",
    question: "What kind of content actually fills restaurant tables?",
    answer:
      "Short vertical video of food being made and plated, posted consistently, outperforms polished brand films for restaurants. Diners decide with their eyes on Instagram, TikTok, and Google hours before choosing a table. The working model is one half-day shoot a month producing four to eight reels plus stills, from $1,400 — timed to menu changes, seasons, and events rather than posted at random.",
    facts: [
      { label: "Monthly package", value: "from $1,400 — half-day shoot, 4–8 reels, captions, thumbnails" },
      { label: "Per reel", value: "$175 for a finished Instagram Reel, TikTok, or Short" },
      { label: "Food stills", value: "Lifestyle photography $175 per hour, $10 per edited image" },
      { label: "Best shoot window", value: "Pre-service, with the kitchen plating to order for camera" },
    ],
    sections: [
      {
        heading: "The content that converts is not the content that wins awards",
        body:
          "Slow-motion pours and moody plate shots do well in a portfolio. What fills tables is specificity: the knife going through it, the cheese pull, the sear, the sauce hitting the pan, a server naming the dish, the room when it is full. Appetite is a texture-and-sound response, which is why phone-grade footage with great sound often beats careful cinematography on mute.",
      },
      {
        heading: "Shoot against the calendar you already have",
        body:
          "Restaurants have a natural content calendar most never use: menu changes, seasonal produce, holidays, events, new hires, anniversaries. Planning a shoot against that list means the content arrives when it is relevant.",
        bullets: [
          "Signature dish films — one per item worth driving across town for",
          "Kitchen and chef stories, which build the trust that justifies the price point",
          "Room and bar atmosphere at the hour you most want to fill",
          "Event and private-dining coverage for the inquiries that are pure margin",
        ],
      },
      {
        heading: "Google is a visual channel too",
        body:
          "Most restaurant discovery now happens in a map result, not a website visit. That makes the photo set on your profile — exterior so people recognize the door, interior so they know what they are walking into, and ten good dish images — one of the highest-return assets you can own, and it is shot in the same session as the video.",
      },
    ],
    deliverables: [
      { name: "4–8 vertical reels", detail: "Captioned, sound-designed food and service clips sized per platform." },
      { name: "Dish stills", detail: "Edited plate photography for menus, delivery platforms, and map profiles." },
      { name: "Atmosphere set", detail: "Room, bar, and exterior images that tell a stranger what to expect." },
      { name: "Posting-ready exports", detail: "Correct aspect and length per platform, named for scheduling." },
    ],
    rateIds: ["igreel", "tiktok", "lifestylephoto", "photoedit", "calendar", "reeledit"],
    relatedWork: ["visit-tappahannock", "essential-elements"],
    relatedPages: ["breweries-wineries", "social-media-video", "social-media-management", "photography", "venue-managers", "richmond-va"],
    industries: ["restaurants"],
    articles: ["restaurant-video-marketing", "social-media-content-calendar-guide"],
    faqs: [
      {
        q: "When can you shoot without disrupting service?",
        a: "Pre-service is ideal — the kitchen plates to order for camera, the room is clean, and nobody is waiting on a table. Mid-afternoon between lunch and dinner works for most kitchens, and we plan the shot list so the whole session is two to four hours.",
      },
      {
        q: "Do you need the chef on camera?",
        a: "Not necessarily, though hands and the pass are essential. Chef interviews are the strongest trust content a restaurant has, but a full month of reels can be produced with no one speaking at all.",
      },
      {
        q: "Can you handle the posting too?",
        a: "Yes. Uploads are $20 per post, scheduling $10, calendar planning $300 a month, and community management $50 per hour — which matters for restaurants, because unanswered questions in the comments are reservations lost.",
      },
      {
        q: "Will the food look like what we actually serve?",
        a: "Yes, and deliberately so. Styling that beats the plate a guest receives generates a bad first visit and a review that says so. We shoot the real dish, lit properly.",
      },
    ],
  },
  {
    slug: "gyms-studios",
    kind: "audience",
    title: "Video for Gyms, Studios and Fitness Brands",
    description:
      "Fitness content that sells memberships — transformation stories, coach features, class-energy reels at $175 each, and challenge-campaign packages from $1,400 a month.",
    eyebrow: "Who We Work With",
    h1: "Sell the transformation, not the treadmill",
    lede:
      "Member stories, coach features, and class-energy reels — because memberships are bought on identity and community, which a facility tour cannot show.",
    priceFrom: "from $1,400/month",
    question: "What video sells gym memberships?",
    answer:
      "Member transformation stories convert best, followed by coach features and class-energy reels. A facility tour converts least, because prospects are not choosing equipment, they are deciding whether they will belong. Practically: one half-day shoot a month from $1,400 yields four to eight reels, and a member story interview at $150 per setup produces the long-form asset plus three vertical cuts.",
    facts: [
      { label: "Monthly content", value: "from $1,400 — half-day shoot, 4–8 finished reels" },
      { label: "Member story", value: "$250 finished testimonial, $150 interview setup" },
      { label: "Challenge campaigns", value: "Shot as a before and after arc across 6–12 weeks" },
      { label: "Best shoot time", value: "A real class, not a staged one with four people in frame" },
    ],
    sections: [
      {
        heading: "The prospect's real question",
        body:
          "Not whether you have squat racks. Whether they will be the most out-of-shape person in the room, whether anyone will talk to them, and whether people like them succeed here. Transformation stories answer all three at once, which is why one honest member interview outperforms a month of equipment footage.",
      },
      {
        heading: "Shoot the room as it actually is",
        body:
          "Staged classes read as staged. Full rooms, real sweat, visible effort, and members of the body types and ages you actually want to attract are more persuasive than a styled shoot with four fitness models.",
        bullets: [
          "Class-energy reels from real sessions, with the coach audible",
          "Coach features — the credential and the personality, in sixty seconds",
          "Member stories, including people mid-journey rather than only finished results",
          "Challenge-campaign arcs shot at week zero and week twelve",
        ],
      },
      {
        heading: "Content that keeps members, not just recruits them",
        body:
          "Retention is cheaper than acquisition, and video helps there too: form-check explainers, mobility and recovery clips, nutrition basics, and community recognition posts that name members by name. They cost the same to produce as acquisition content and they reduce the churn that makes the acquisition math brutal in the first place. A member who sees their own PR posted is a member who renews, and a studio that answers form questions in the feed is one people feel competent attending.",
      },
    ],
    deliverables: [
      { name: "4–8 vertical reels", detail: "Class energy, coach features, and tips, captioned for muted feeds." },
      { name: "Member story", detail: "A 90-second transformation film plus three vertical cuts." },
      { name: "Coach library", detail: "One short per coach, usable in onboarding and in paid ads." },
      { name: "Campaign assets", detail: "Challenge or promo set with swappable end cards and offer dates." },
    ],
    rateIds: ["igreel", "testimonial", "interview", "reeledit", "calendar", "lifestyle"],
    relatedWork: ["essential-elements", "1md-nutrition"],
    relatedPages: ["social-media-video", "testimonial-videos", "social-media-management", "franchise-marketers", "richmond-va"],
    industries: ["gyms"],
    articles: ["short-form-video-strategy-2026", "social-media-content-calendar-guide"],
    faqs: [
      {
        q: "Do members need to sign anything to appear?",
        a: "Yes, a written release, collected on the day. We shoot from a marked no-film zone policy so members who decline are not caught in the background, which is easier to manage than editing them out afterwards.",
      },
      {
        q: "Can you film during a live class?",
        a: "Yes, and it is the better footage. We work from the edges with a gimbal rather than setting up in the floor space, and the coach gets a heads-up so nothing in the session changes.",
      },
      {
        q: "How do we get members to agree to a transformation story?",
        a: "Ask the ones who have already told their story to someone else in the gym. A thirty-minute interview, approval before publication, and a copy of the finished video for them personally is usually all it takes.",
      },
    ],
  },

  {
    slug: "podcasters",
    kind: "audience",
    title: "Production for Podcasters and Show Hosts",
    description:
      "Podcast production for hosts — $350 episode editing by an iHeartRadio-credentialed editor, studio setup guidance, three to five clips per episode, and chaptering that gets episodes found.",
    eyebrow: "Who We Work With",
    h1: "Publish on time, every time",
    lede:
      "Episode editing at $350, clips at $75, and a recording setup built once so the weekly grind stops being the reason shows die at episode nine.",
    priceFrom: "$350 per episode",
    question: "Should I hire a podcast editor or do it myself?",
    answer:
      "Hire one once your show has a publishing commitment you intend to keep. Editing is the task that makes hosts quit, not recording, and it is where the per-episode hours are unpredictable. At $350 per video episode and $75 per clip, outsourcing costs less than the sponsorship a show loses by going dark for a month — and a consistent cadence is what grows audience in the first place.",
    facts: [
      { label: "Episode edit", value: "$350 video podcast, including multicam and audio cleanup" },
      { label: "Clips", value: "$75 per reel edit; three to five per episode is standard" },
      { label: "Turnaround", value: "3–5 business days, fixed slot for weekly shows" },
      { label: "Credential", value: "Daily and overnight celebrity podcast post for iHeartRadio" },
    ],
    sections: [
      {
        heading: "Episode nine is where shows die",
        body:
          "Almost every abandoned podcast was abandoned in post. The first few episodes are exciting, then the editing backlog grows, a week gets skipped, and the skip becomes permanent. Handing off the edit converts a show from a creative project that depends on your energy into a production schedule that does not.",
      },
      {
        heading: "Set up once, record easily forever",
        body:
          "Most recording problems are setup problems, and they repeat every single week until someone fixes them properly.",
        bullets: [
          "Two or three locked cameras with consistent framing, so the editor is not solving a new puzzle weekly",
          "A dedicated recorder and a mic per speaker, never in-camera audio",
          "A lighting configuration documented and marked on the floor",
          "A slate and a consistent file-naming convention at the top of every take",
        ],
      },
      {
        heading: "Clips are how anyone finds you",
        body:
          "Nobody discovers a podcast by stumbling onto a 70-minute episode. They see a ninety-second clip, like the voice, and subscribe. Three to five self-contained captioned clips per episode is the minimum growth engine, and it is the part most hosts skip because it is the part they hate making.",
      },
    ],
    deliverables: [
      { name: "Finished episode", detail: "Multicam cut, leveled and cleaned, with intro, outro, and lower thirds." },
      { name: "Audio master", detail: "Podcast-spec mix at platform loudness, ready for your host." },
      { name: "3–5 clips", detail: "Vertical, captioned, each standing alone without context." },
      { name: "Chapters and metadata", detail: "Timestamps and a titled description block for YouTube and Apple." },
    ],
    rateIds: ["podcast", "audioclean", "reeledit", "thumbnail", "interview", "sounddesign"],
    relatedWork: ["iheartradio", "gigantic", "teddy"],
    relatedPages: ["podcast-production", "video-editing", "authors-speakers", "youtubers-creators", "course-creators"],
    industries: ["saas", "medical"],
    articles: ["start-a-video-podcast", "how-much-does-video-editing-cost"],
    faqs: [
      {
        q: "Can you edit a show recorded remotely over Zoom or Riverside?",
        a: "Yes. Send the separate participant tracks rather than the platform's combined export — the per-speaker files are what make a clean multicam cut and proper audio levelling possible.",
      },
      {
        q: "Do you build the intro, outro, and graphics package?",
        a: "Yes, once, and then every episode inherits it. Sound design is $100 and animated titles $75, and the one-time template is what keeps the per-episode rate flat.",
      },
      {
        q: "What if I record two episodes one week and none the next?",
        a: "That is normal and fine. Billing is per episode, not a retainer, so batching recording and spacing publication works without penalty.",
      },
    ],
  },

  {
    slug: "authors-speakers",
    kind: "audience",
    title: "Video for Authors, Speakers and Coaches",
    description:
      "Speaker reels, book trailers, keynote capture, and short-form authority content for authors, speakers, and coaches — from a half-day shoot at $500 or event capture from $450.",
    eyebrow: "Who We Work With",
    h1: "The reel that books the stage",
    lede:
      "Speaker reels cut from real audiences, book trailers, keynote capture, and a library of short authority clips that keeps you visible between engagements.",
    priceFrom: "from $450",
    question: "What should a speaker reel include?",
    answer:
      "Two to three minutes maximum: your strongest 20 seconds in the first 20 seconds, wide shots proving a real audience, visible audience reaction, two or three topic segments showing range, a named credential on screen, and clear contact at the end. Bookers decide in the first thirty seconds, so chronological openings lose. Event capture for reel footage starts at $450.",
    facts: [
      { label: "Keynote capture", value: "from $450 for up to 2 hours, $850 with a recap video" },
      { label: "Studio day", value: "$500 half day for authority content and a book trailer" },
      { label: "Reel length", value: "2–3 minutes, with a 60-second version for email" },
      { label: "Clips", value: "$75 per vertical cut; most speakers order 8–12 from one talk" },
    ],
    sections: [
      {
        heading: "Most speaker reels bury the proof",
        body:
          "The common failure is opening with a title card, then a slow build, then the good part at ninety seconds. A booker watching twelve reels never reaches it. Open on the strongest line you have ever delivered, show the room reacting, and only then establish who you are. The credential matters less than the evidence that a crowd responded.",
      },
      {
        heading: "One talk, a year of content",
        body:
          "A single captured keynote is the cheapest content library an author or speaker can buy, provided it is shot to be cut up rather than archived.",
        bullets: [
          "Speaker reel plus a 60-second version for email outreach",
          "Eight to twelve vertical clips, one idea each, captioned",
          "Audiogram and quote cards for platforms where video underperforms",
          "A full chaptered recording for your own reference and for event organizers",
        ],
      },
      {
        heading: "Book trailers and launch assets",
        body:
          "A book launch needs more than a cover reveal: a 45-second trailer, a to-camera piece on why you wrote it, three clips answering the questions interviewers always ask, and vertical cuts for the pre-order push. All of it comes from one half-day studio session at $500 plus editing, and having it ready before launch week is the entire point.",
      },
    ],
    deliverables: [
      { name: "Speaker reel", detail: "Two to three minutes opening on your strongest moment, with a 60-second cut." },
      { name: "Vertical clip library", detail: "Eight to twelve captioned clips from the captured talk." },
      { name: "Book trailer", detail: "A 45-second launch piece plus vertical versions for pre-order." },
      { name: "Authority set", detail: "To-camera pieces answering the questions you are always asked." },
    ],
    rateIds: ["evtessentials", "videohalf", "advedit", "reeledit", "captions", "teleprompter"],
    relatedWork: ["zohran-mamdani", "gigantic", "teddy"],
    relatedPages: ["podcasters", "course-creators", "headshots", "event-coordinators", "video-editing"],
    industries: ["saas", "medical"],
    articles: ["start-a-video-podcast", "headshot-session-guide"],
    faqs: [
      {
        q: "Can you capture a talk at an event we do not control?",
        a: "Usually, with the organizer's permission and a media pass. We need to know the stage lighting situation and whether we can take a feed from the house audio board, because stage audio from a camera position is rarely usable.",
      },
      {
        q: "What if I do not have any footage of myself speaking yet?",
        a: "We shoot a staged talk with a small invited audience, which is how most first reels are made. It is honest as long as the reel does not imply a conference it was not, and it gets you bookable immediately.",
      },
      {
        q: "Do you write the script for a book trailer?",
        a: "Yes. Script writing is $150 and advanced script writing $350, and for a trailer the script is nearly the whole job — forty-five seconds leaves no room for a warm-up.",
      },
    ],
  },

  {
    slug: "course-creators",
    kind: "audience",
    title: "Video Production for Course Creators",
    description:
      "Course video production — curriculum-first shooting, templated graphics, chaptering, captions, and LMS-ready delivery. An 18-video eCourse produced end to end from one template.",
    eyebrow: "Who We Work With",
    h1: "Shoot the curriculum, not the lessons",
    lede:
      "Course libraries built template-first so module twelve costs a fraction of module one — and the whole set looks like one product.",
    priceFrom: "from $900/day",
    question: "How do you film an online course efficiently?",
    answer:
      "Build the template before the content: one graphics package, one set and lighting setup, one script format, one chaptering convention. Then shoot in blocks rather than per lesson — a $900 full day covers six or more presenter modules — with editing against the template at $75 to $125 per hour. The curriculum has to be finished first, which is the step most creators skip and pay for twice.",
    facts: [
      { label: "Shoot day", value: "$900 full day, six or more presenter modules" },
      { label: "Module length", value: "3–6 minutes, one learning objective each" },
      { label: "Proof", value: "An 18-video eCourse delivered end to end for TEDDY" },
      { label: "Delivery", value: "LMS-ready MP4s, caption sidecars, module-numbered naming" },
    ],
    sections: [
      {
        heading: "The curriculum is the production plan",
        body:
          "Courses get expensive when they are filmed before they are finished. Every reshoot, reorder, and renamed module costs a setup. Lock the outline, write the learning objective for each module, and the shoot becomes a schedule rather than a series of decisions — which is the difference between a course that ships and one that stays at 40% complete for a year.",
      },
      {
        heading: "Blocks, not lessons",
        body:
          "Scheduling by module pays for wardrobe continuity, setup, and travel repeatedly. Scheduling by block pays once.",
        bullets: [
          "Presenter block — many modules in one sitting, teleprompter at $125 if the script is fixed",
          "Demonstration block — hands-on footage shot once and used across several modules",
          "Screen-capture block — software walkthroughs recorded clean, annotated in post",
          "Template cards — recaps, quizzes, and transitions that need no footage at all",
        ],
      },
      {
        heading: "Built for completion rates",
        body:
          "A course with low completion generates refunds and no testimonials. Three-to-six minute modules with one objective, chaptering so a learner can return to the exact step, and captions so it can be watched at a desk raise completion more than production polish does. Those are structural choices made before the camera, not fixes in the edit.",
      },
    ],
    deliverables: [
      { name: "Module videos", detail: "Each three to six minutes, one objective, chaptered and captioned." },
      { name: "Graphics template", detail: "Reusable title, lower-third, and recap card system for future modules." },
      { name: "Course bookends", detail: "Consistent intro and outro so the series reads as one product." },
      { name: "Sales assets", detail: "A promo cut and vertical clips from the same footage, for the launch." },
    ],
    rateIds: ["videofull", "teleprompter", "basicedit", "motion", "captions", "archive"],
    relatedWork: ["teddy", "gigantic", "ccwa"],
    relatedPages: ["training-videos", "explainer-videos", "authors-speakers", "youtubers-creators", "motion-graphics"],
    industries: ["saas", "medical"],
    articles: ["explainer-video-guide", "how-much-does-video-editing-cost"],
    faqs: [
      {
        q: "Can you shoot a whole course in one day?",
        a: "A short course, yes — six to eight presenter modules is a realistic full day at $900 when the scripts are locked and the set stays the same. Longer libraries are two or three days, split by block type rather than by module.",
      },
      {
        q: "Do I need to memorize the script?",
        a: "No. A teleprompter at $125 handles fixed scripts, and for conversational delivery we prompt in sections and cut between takes. Memorizing is the slowest option and usually the least natural.",
      },
      {
        q: "What happens when I need to update one module?",
        a: "It gets reshot against the archived template so it matches the rest of the library. The $50 annual project archive exists for this, and it is far cheaper than rebuilding a matched look later.",
      },
    ],
  },

  {
    slug: "ecommerce-brands",
    kind: "audience",
    title: "Video & Photo for Ecommerce and DTC Brands",
    description:
      "Ecommerce creative judged on return — hero product video, UGC-style ads, $40 product photography, listing assets, and rotation sets built for paid social. Proven for 1MD, Hair La Vie, Essential Elements.",
    eyebrow: "Who We Work With",
    h1: "Creative that has to clear a number",
    lede:
      "Product video, UGC-style ads, and listing imagery produced for brands whose creative is measured on cost per acquisition rather than applause.",
    priceFrom: "from $300",
    question: "What video assets does a DTC brand need per product?",
    answer:
      "Five: a silent looping hero video for the product page, a demo answering the top objection, three to five vertical ad variants with different hooks, one UGC-style testimonial cut, and a marketplace listing video if you sell on Amazon. Production-wise that is a demo at $300, product filming at $100 per item, short-form versions at $50, and reel edits at $75 — roughly $1,200 to $2,500 per product line.",
    facts: [
      { label: "Demo video", value: "$300 finished; product filming $100 per product" },
      { label: "Ad variants", value: "$50 short-form version, $75 reel edit, $35 vertical conversion" },
      { label: "Stills", value: "$40 per product, $10 per edited image" },
      { label: "Track record", value: "1MD Nutrition, Hair La Vie, Essential Elements campaigns" },
    ],
    sections: [
      {
        heading: "Creative is the only variable left",
        body:
          "Targeting is increasingly automated and the auction is the auction. What still moves cost per acquisition is the first second of the asset. That reframes production: the goal is not one perfect film but a supply of distinct openings sharing a consistent body, so the account always has something to rotate before frequency kills performance.",
      },
      {
        heading: "What worked across performance accounts",
        body:
          "Three supplement and wellness brands, all judged on return, produced the same lessons — several of them uncomfortable for anyone who likes polish.",
        bullets: [
          "UGC-style framing beats studio polish on cold traffic more often than not",
          "The product belongs on screen before the brand does",
          "Captions carry the claim, because the sound is off",
          "Scale and texture frames reduce returns, which is margin nobody counts as creative work",
        ],
      },
      {
        heading: "One session, the whole funnel",
        body:
          "Shooting ads, product-page video, listing imagery, and stills separately triples setup cost and guarantees they look like different brands. Lit for both motion and stills, one session produces the hero loop, the demo, the ad variants, the marketplace set, and the lifestyle imagery — which is also how a product page and an ad finally match, a trust signal buyers register without naming it.",
      },
    ],
    deliverables: [
      { name: "Hero loop", detail: "Silent, looping product-page video cut to hold attention without audio." },
      { name: "Ad rotation set", detail: "Three to five vertical variants with distinct hooks and swappable end cards." },
      { name: "UGC-style cuts", detail: "Customer-voiced testimonial creative for cold traffic." },
      { name: "Listing and stills pack", detail: "Marketplace-spec images, A+ crops, and lifestyle frames from the same shoot." },
    ],
    rateIds: ["demo", "prodfilm", "prodphoto", "reeledit", "shortform", "testimonial"],
    relatedWork: ["1md-nutrition", "hair-la-vie", "essential-elements"],
    relatedPages: ["product-videos", "product-photography", "amazon-sellers", "advertising-managers", "social-media-video"],
    industries: ["ecommerce"],
    articles: ["video-ad-creative-that-converts", "product-video-that-sells"],
    faqs: [
      {
        q: "Do we ship you products or do you shoot on location?",
        a: "Ship them for studio work — retail condition, two of anything openable, plus packaging and inserts. Items used in a specific environment are better shot where they are used, at $175 per hour lifestyle rate.",
      },
      {
        q: "Can you produce UGC-style creative without hiring creators?",
        a: "Yes. UGC style is a format — handheld, phone-framed, direct address — not a sourcing model, and we shoot it deliberately. For genuine customer content we can also direct and edit footage your customers send in.",
      },
      {
        q: "How quickly can we get new variants when creative fatigues?",
        a: "Two to four business days from existing footage, or 48 hours at a 30% rush. That is why the $50 annual archive matters: a new variant should be an edit, not a new shoot.",
      },
    ],
  },

  {
    slug: "amazon-sellers",
    kind: "audience",
    title: "Video & Photography for Amazon Sellers",
    description:
      "Amazon listing assets — main-image compliant photography at $40 per item, listing video, A+ content crops, and brand-story modules produced to marketplace spec from one session.",
    eyebrow: "Who We Work With",
    h1: "Listings that survive the comparison tab",
    lede:
      "Main images, infographic frames, A+ modules, and listing video produced to marketplace spec — so assets are not rejected, auto-cropped, or quietly outperformed.",
    priceFrom: "$40 per product",
    question: "What images and video does an Amazon listing need?",
    answer:
      "A compliant main image on pure white with the product filling most of the frame, then supporting images covering scale, texture, in-use context, and what is in the box, plus infographic frames carrying the key claims. Listing video showing the product working lifts conversion further, and A+ content needs its own module-sized crops. Photography is $40 per item plus $10 per edited image; product filming is $100 per product.",
    facts: [
      { label: "Photography", value: "$40 per product, $10 per edited image" },
      { label: "Listing video", value: "$100 per product filmed, $300 for a finished demo" },
      { label: "A+ content", value: "Module-sized crops delivered to slot dimensions" },
      { label: "Compliance", value: "Main-image background and framing rules applied at export" },
    ],
    sections: [
      {
        heading: "Marketplace buyers shop the image carousel",
        body:
          "Almost nobody reads the bullet points first. They swipe the carousel, decide whether the product is the right size and quality, and either scroll on or read. That makes the carousel the product page, and it means completeness beats beauty: the frame that shows scale against a hand prevents more returns than any amount of styling.",
      },
      {
        heading: "The carousel that converts",
        body:
          "Shot to answer the objections your reviews already name, in the order a buyer raises them.",
        bullets: [
          "Main image — compliant white background, product filling the frame",
          "Scale frame — the product held or placed beside something known",
          "Texture and material close-up, legible at thumbnail size",
          "In-use context, which is where lifestyle photography earns its $175 hour",
          "Contents layout, labeled, so nobody is surprised by what arrives",
        ],
      },
      {
        heading: "Infographics are design, not photography",
        body:
          "The highest-performing carousel slots are usually composite frames: a photo plus typography carrying a claim, a dimension callout, or a comparison. Those are motion-graphics work at $125 per hour built on the same session's images, and they are the cheapest conversion lift available on a listing because they require no new shooting.",
      },
    ],
    deliverables: [
      { name: "Compliant main images", detail: "Pure-white, correctly framed, at the pixel dimensions the marketplace requires." },
      { name: "Supporting carousel set", detail: "Scale, texture, in-use, and contents frames, retouched per image." },
      { name: "Infographic frames", detail: "Claim and dimension overlays designed on your own photography." },
      { name: "Listing video and A+ crops", detail: "Spec-length demo video plus module-sized images for enhanced content." },
    ],
    rateIds: ["prodphoto", "photoedit", "prodfilm", "demo", "motion", "lifestylephoto"],
    relatedWork: ["1md-nutrition", "hair-la-vie", "essential-elements"],
    relatedPages: ["product-photography", "product-videos", "ecommerce-brands", "advertising-managers", "video-editing"],
    industries: ["ecommerce"],
    articles: ["product-video-that-sells", "video-ad-creative-that-converts"],
    faqs: [
      {
        q: "Will the images meet Amazon's technical requirements?",
        a: "Yes — background, framing, and pixel dimensions are applied at export rather than fixed after a rejection. Tell us the category, since a few have their own additional rules.",
      },
      {
        q: "Can you do a full catalog rather than a few products?",
        a: "Yes, and per-item pricing makes volume efficient: products are grouped by size, surface, and lighting need so repeated angles are shot against a template rather than set up individually.",
      },
      {
        q: "Do you handle video for Sponsored Brands and storefronts?",
        a: "Yes. Those placements have their own length and aspect requirements, and they are built from the same session as the listing video rather than commissioned separately.",
      },
    ],
  },

  {
    slug: "startup-founders",
    kind: "audience",
    title: "Video for Startup Founders",
    description:
      "Founder video that raises and sells — demo videos, founder story films, investor-update content, and launch assets produced lean, from a $500 half day or a $300 product demo.",
    eyebrow: "Who We Work With",
    h1: "Explain it once, properly",
    lede:
      "The demo, the founder story, and the launch assets — produced lean enough for a seed budget and clear enough to stop losing visitors at the homepage.",
    priceFrom: "from $300",
    question: "What video does an early-stage startup actually need?",
    answer:
      "One product demo and one founder story, in that order. The demo answers what it does in under 90 seconds and belongs above the fold; the founder story answers why you and belongs in investor and recruiting conversations. A finished demo is $300, a half-day studio session is $500, and a full founder film is $3,800 — which most companies should defer until after the demo is working.",
    facts: [
      { label: "Product demo", value: "$300 finished; $1,800–$3,500 if fully animated" },
      { label: "Half-day shoot", value: "$500, enough for founder to-camera plus b-roll" },
      { label: "Founder film", value: "from $3,800, worth it once there is traction to describe" },
      { label: "Priority order", value: "Demo, then story, then everything else" },
    ],
    sections: [
      {
        heading: "Most startup homepages lose people to the explanation",
        body:
          "A visitor gives you seconds to establish what the product is before they return to the comparison tab. Text that was written by people who already understand the product rarely does it. A 60 to 90 second demo that shows the problem, names the product, and demonstrates the mechanism in three steps fixes more conversion than a redesign does.",
      },
      {
        heading: "Spend in this order",
        body:
          "Founders routinely buy the expensive asset first. The sequence that returns fastest is the opposite.",
        bullets: [
          "Product demo — the one asset that pays for itself in site conversion",
          "Founder to-camera pieces — cheap, reusable in fundraising, hiring, and sales",
          "Customer testimonial at $250 — the first external proof you can show",
          "Founder story film at $3,800 — once there is a story with traction in it",
        ],
      },
      {
        heading: "Built so a product release does not kill it",
        body:
          "A demo built from raw screen capture is obsolete the week you ship a redesign. Building the UI as animated layers costs slightly more and means a screen, a price, or a feature name can be swapped without reshooting. For a pre-product-market-fit company that difference is the whole lifespan of the asset.",
      },
    ],
    deliverables: [
      { name: "Product demo", detail: "60 to 90 seconds, captioned, working silently for autoplay above the fold." },
      { name: "Founder pieces", detail: "To-camera clips for fundraising, hiring, and sales follow-up." },
      { name: "Launch set", detail: "Vertical cuts and a 30-second version for launch-day distribution." },
      { name: "Layered project", detail: "Editable animation layers so a product change is an edit, not a reshoot." },
    ],
    rateIds: ["demo", "videohalf", "advscript", "motion", "testimonial", "captions"],
    relatedWork: ["gigantic", "teddy", "vpap"],
    relatedPages: ["explainer-videos", "saas-marketers", "brand-films", "product-videos", "motion-graphics"],
    industries: ["saas"],
    articles: ["explainer-video-guide", "why-every-business-needs-a-brand-film"],
    faqs: [
      {
        q: "We are pre-revenue. Is video premature?",
        a: "A $300 demo is not premature if you are driving any traffic at all, because it is the asset that determines whether that traffic understands you. A $3,800 founder film usually is premature until there is traction worth describing.",
      },
      {
        q: "Can you work from our existing screen recordings?",
        a: "Yes, and often that is the fastest path. We clean up pacing, rebuild the UI as animated layers where it is worth future-proofing, add callouts, and script a voiceover over the top.",
      },
      {
        q: "Do you work with technical founders who hate being on camera?",
        a: "Routinely. Voiceover at $150 per minute professional or $40 AI, plus animation and screen work, produces a complete asset with nobody on screen. The founder film can wait until someone is willing.",
      },
    ],
  },

  {
    slug: "saas-marketers",
    kind: "audience",
    title: "Video for SaaS and B2B Software Marketers",
    description:
      "SaaS video — product demos, animated explainers, customer case-study films, feature-release clips, and conference assets built as a system rather than one-off projects.",
    eyebrow: "Who We Work With",
    h1: "Video that survives the product roadmap",
    lede:
      "Demos, explainers, and case-study films built in layers, so a redesign or a renamed feature is an edit rather than a reshoot.",
    priceFrom: "from $300",
    question: "What is the highest-return video for a SaaS company?",
    answer:
      "The customer case-study film, closely followed by the product demo. Case studies convert mid-funnel because a prospect sees a company like theirs describe the outcome in their own words — a $250 testimonial plus $150 interview setup. The demo works top of funnel and belongs above the fold. Feature-release clips are the cheapest recurring asset, produced at $50 to $75 each from existing project files.",
    facts: [
      { label: "Case-study film", value: "$250 testimonial, $150 interview setup, batched 3–4 per day" },
      { label: "Demo", value: "$300 finished; $1,800–$3,500 fully animated" },
      { label: "Release clips", value: "$50–$75 each from templated project files" },
      { label: "Built for", value: "Website, paid, sales follow-up, onboarding, and conference loops" },
    ],
    sections: [
      {
        heading: "Software video ages faster than any other kind",
        body:
          "A demo filled with raw screen capture is dated the week you ship a redesign, which is why so much SaaS video is quietly unusable within a year. Rebuilding the interface as animated layers costs more up front and makes the asset survive the roadmap — a swapped screen, a renamed feature, a new price, all handled as a short edit against an archived project.",
      },
      {
        heading: "A system, by funnel stage",
        body:
          "Each stage needs a different thing, and the mistake is making one film and hoping it does all four jobs.",
        bullets: [
          "Top — 60 to 90 second explainer, silent-capable, above the fold",
          "Mid — customer case-study films, one per segment you sell into",
          "Late — feature deep-dives and security or integration explainers for the buying committee",
          "Post-sale — onboarding and adoption clips, which reduce churn and support load",
        ],
      },
      {
        heading: "Clarity for genuinely unfamiliar products",
        body:
          "Education content for Gigantic required making Web3 and AI concepts land with audiences who had no technical background — the hardest version of this problem. What worked: one idea per scene, labels before motion, one visual metaphor held throughout, and resisting the urge to show the whole interface when a single panel would do.",
      },
    ],
    deliverables: [
      { name: "Product explainer", detail: "60 to 90 seconds, captioned, built in layers for future updates." },
      { name: "Case-study films", detail: "90-second customer stories plus vertical cuts, one per segment." },
      { name: "Release clip template", detail: "Reusable project so each feature launch is an edit, not a project." },
      { name: "Conference loop", detail: "Silent captioned booth version that works in a noisy hall." },
    ],
    rateIds: ["demo", "motion", "testimonial", "interview", "captions", "archive"],
    relatedWork: ["gigantic", "teddy", "anthem"],
    relatedPages: ["explainer-videos", "motion-graphics", "testimonial-videos", "startup-founders", "marketing-directors"],
    industries: ["saas"],
    articles: ["explainer-video-guide", "video-ad-creative-that-converts"],
    faqs: [
      {
        q: "Can you produce video without access to our production environment?",
        a: "Yes. A staging environment, a clickable prototype, or even annotated screenshots is enough — and for anything we rebuild as animated layers, screenshots are often preferable to a live recording.",
      },
      {
        q: "How do we keep a video library current across releases?",
        a: "Template the recurring pieces and archive the projects at $50 a year. Then a release clip is two to four hours of editing against an existing project rather than a new production.",
      },
      {
        q: "Can you batch customer case studies?",
        a: "Yes, three or four interviews in one $900 day with staggered windows, or remotely where customers are distributed. Batching is the only scheduling pattern that reliably gets case studies shot at all.",
      },
    ],
  },

  {
    slug: "political-campaigns",
    kind: "audience",
    title: "Video for Political Campaigns and Advocacy",
    description:
      "Campaign video on campaign timelines — announcement films, weekly content, rapid-response cuts, GOTV spots, and event capture. Produced for Zohran Mamdani, Michael Blake, and VPAP.",
    eyebrow: "Who We Work With",
    h1: "Campaign speed, broadcast standards",
    lede:
      "Announcement films, weekly content, rapid response, and election-night capture — produced on the clock a campaign actually runs on.",
    priceFrom: "from $500",
    question: "How fast can campaign video be produced?",
    answer:
      "Same-day is achievable at a 50% rush when the setup is pre-decided: a known location, a documented lighting configuration, and a locked graphics template. Record in the morning, deliver broadcast and social cuts by evening. The work that makes that possible happens weeks earlier — building the template and the b-roll library — not on the day the news breaks.",
    facts: [
      { label: "Production", value: "$500 half day, $900 full day, second camera $500" },
      { label: "Rush", value: "48-hour +30%, same-day +50%" },
      { label: "Event capture", value: "from $450; livestream setup $500" },
      { label: "Track record", value: "Zohran Mamdani, Michael Blake, Virginia Public Access Project" },
    ],
    sections: [
      {
        heading: "The clock is the constraint",
        body:
          "Campaign video is not harder than commercial video; it is faster, and everything about the process has to be designed for that. Decide the look once, build the template once, bank the b-roll early, and then the urgent piece is an assembly job. Campaigns that skip that preparation end up shooting a response video in a hallway on a phone.",
      },
      {
        heading: "The pieces a cycle needs",
        body:
          "Mapped to the calendar, so nothing is being invented during the week it is due.",
        bullets: [
          "Announcement film — the one high-production piece, worth doing properly",
          "Weekly content — the candidate on an issue, cut vertically, shot in batches",
          "Rapid response — same-day statements against a pre-built template",
          "GOTV and election-night capture, including the speech nobody gets a second take of",
        ],
      },
      {
        heading: "Shot at moments that do not repeat",
        body:
          "An acceptance speech watched by the whole country happens once. So does a primary night, a concession, a union endorsement. Coverage of those is a logistics problem — positions agreed in advance, audio taken from the board, redundant recording running, and a clip out within the hour, because the window where it travels is measured in hours.",
      },
    ],
    deliverables: [
      { name: "Announcement film", detail: "The cycle's hero piece, with broadcast and vertical versions." },
      { name: "Weekly vertical set", detail: "Captioned issue clips batched from one shoot, scheduled across weeks." },
      { name: "Rapid-response template", detail: "Pre-built graphics and setup so a same-day statement looks deliberate." },
      { name: "Event capture", detail: "Multicam coverage with board audio, clipped and delivered within the hour." },
    ],
    rateIds: ["videohalf", "secondcam", "livestream", "advedit", "captions", "evtreel"],
    relatedWork: ["zohran-mamdani", "michael-blake", "vpap"],
    relatedPages: ["washington-dc", "pr-firms", "nonprofit-directors", "livestream-production", "event-coordinators", "richmond-va"],
    industries: [],
    articles: ["internal-communications-video-guide", "event-content-checklist"],
    faqs: [
      {
        q: "Can you work on a campaign budget?",
        a: "Yes, and the way to do it is to spend once on the announcement and the template, then produce weekly content in batches at half-day rates. The expensive pattern is commissioning each piece as its own project.",
      },
      {
        q: "Do you handle compliance disclaimers and ad specs?",
        a: "Yes. Disclaimers are built into the templates with the correct duration and legibility, and broadcast and digital placements each get exports to their own spec. Final legal review stays with your counsel.",
      },
      {
        q: "How quickly can a clip get out from an event?",
        a: "Within the hour for a social cut when we are staffed for it, because the window where a moment travels is short. The full edit follows the next day.",
      },
    ],
  },

  {
    slug: "venue-managers",
    kind: "audience",
    title: "Video & Photo for Venues and Event Spaces",
    description:
      "Venue marketing media — walkthroughs by configuration, setup and capacity documentation, aerial context, and real-event galleries that book weddings, corporate events, and conferences.",
    eyebrow: "Who We Work With",
    h1: "Book the room from the website",
    lede:
      "Walkthroughs per configuration, aerial context, and real-event galleries — the three things planners look for before they will schedule a site visit.",
    priceFrom: "from $450",
    question: "What media does an event venue need to book more events?",
    answer:
      "Three things, in order: a walkthrough video per configuration — ceremony, banquet, conference, reception — so planners can see capacity rather than guess at it; aerial context showing parking, grounds, and surroundings; and galleries from real events showing the room actually in use. Photography starts at $250 per property, event coverage at $450, and aerials at $300.",
    facts: [
      { label: "Venue photography", value: "$250 per property, $10 per edited image" },
      { label: "Real-event coverage", value: "from $450, the gallery planners trust most" },
      { label: "Aerials", value: "$300 for grounds, parking, and surrounding context" },
      { label: "Walkthroughs", value: "One per configuration, not one per room" },
    ],
    sections: [
      {
        heading: "Planners are solving for capacity and flow",
        body:
          "A gallery of beautiful empty rooms does not answer the question a planner is asking: does 180 seated fit with a dance floor, where does catering stage, how far is the load-in from the parking, and what happens if it rains. Media that answers those gets a site visit booked. Media that only looks nice gets saved to a mood board.",
      },
      {
        heading: "Shoot by configuration",
        body:
          "A room shot once empty serves nobody well. The same room set three ways is three assets, and each one converts a different enquiry.",
        bullets: [
          "Ceremony and banquet layouts with visible seat counts",
          "Conference and theatre setups with sightlines and AV positions visible",
          "Cocktail and reception flow, including the bar and the transition spaces",
          "Weather alternate — the indoor plan, which is what every outdoor venue is asked about",
        ],
      },
      {
        heading: "Real events outperform styled shoots",
        body:
          "Styled shoots photograph beautifully and read as marketing. A real wedding or a real conference in your space, with real guests and real light, is the asset that makes a planner believe the room works. Event coverage from $450 is the cheapest way to build that library, and it gives you content to share with the vendors who were there.",
      },
    ],
    deliverables: [
      { name: "Configuration walkthroughs", detail: "One video per layout, captioned with capacity and dimensions." },
      { name: "Aerial context set", detail: "Grounds, parking, approach, and surroundings from the air." },
      { name: "Real-event gallery", detail: "Images from live events showing the space in genuine use." },
      { name: "Planner-ready pack", detail: "Images and clips organized by configuration for sales conversations." },
    ],
    rateIds: ["realestate", "evtessentials", "drone", "videohalf", "photoedit", "evtreel"],
    relatedWork: ["visit-tappahannock", "essential-elements"],
    relatedPages: ["wedding-planners", "event-coordinators", "property-managers", "restaurant-owners", "drone-video"],
    industries: ["restaurants", "real-estate"],
    articles: ["event-content-checklist", "real-estate-video-guide"],
    faqs: [
      {
        q: "Can you shoot during a real event without disturbing it?",
        a: "Yes, and it is the better footage. We work from the edges, use available light where possible, and coordinate with the planner so coverage of the room never competes with the couple's or client's own photographer.",
      },
      {
        q: "How often should venue media be refreshed?",
        a: "Every two to three years, or immediately after a renovation. Real-event galleries should be added continuously, because a planner looking at events from four years ago reads the venue as quiet.",
      },
      {
        q: "Do you capture capacity details in the media?",
        a: "Yes, as on-screen captions and in the file organization — seated counts, square footage, and configuration names — because that is the information a planner is actually scanning for.",
      },
    ],
  },

  {
    slug: "franchise-marketers",
    kind: "audience",
    title: "Video for Franchise and Multi-Location Brands",
    description:
      "Franchise video systems — one brand template, localized per location. Templated assets, swappable end cards, and location shoots that stay on brand without a national production budget each time.",
    eyebrow: "Who We Work With",
    h1: "One brand, fifty locations, one look",
    lede:
      "A template built once at the brand level, then localized per location — so franchisees get usable assets and corporate keeps control of the look.",
    priceFrom: "from $500 per location",
    question: "How do multi-location brands keep video consistent?",
    answer:
      "By producing a template rather than a video. Corporate funds one brand-level production that establishes the look, the graphics package, the music, and the structure; each location is then shot to the same shot list at a half-day rate of $500 and cut against that template with swappable end cards for address, phone, and offers. Consistency comes from the template, not from policing franchisees.",
    facts: [
      { label: "Per location", value: "from $500 half day shot to the brand shot list" },
      { label: "Brand template", value: "One-time build — graphics, music, structure, end cards" },
      { label: "Localization", value: "Swappable end cards at $35–$75 per version" },
      { label: "Travel", value: "First 25 round-trip miles included, then $0.75/mile" },
    ],
    sections: [
      {
        heading: "The franchise content problem",
        body:
          "Corporate produces national assets nobody local can use, so franchisees make their own, and within a year the brand is represented by fifty different fonts, music beds, and production standards. Both halves are rational responses to a missing middle: a template that is specific enough to be on brand and flexible enough to be local.",
      },
      {
        heading: "What the template defines",
        body:
          "Decided once, applied everywhere, and cheap to apply because none of it is being redesigned per location.",
        bullets: [
          "Shot list every location shoots to, so the cuts intercut cleanly",
          "Graphics, typography, and music bed locked at brand level",
          "End-card system carrying address, phone, hours, and local offers",
          "Approval path so a franchisee can publish without a national review",
        ],
      },
      {
        heading: "Retail content at national scale",
        body:
          "A full-stack content engine for LL Flooring meant producing for many locations and channels without the look drifting. The mechanism that held it together was exactly this: a documented template, a repeatable shot list, and a library organized so the same asset was never reshot by two teams who did not know about each other.",
      },
    ],
    deliverables: [
      { name: "Brand template", detail: "Graphics, music, structure, and end-card system, documented for reuse." },
      { name: "Location films", detail: "Per-location cuts against the template, intercuttable with every other." },
      { name: "Localized end cards", detail: "Address, phone, hours, and offer versions per market." },
      { name: "Shared asset library", detail: "Organized store so locations can pull approved assets themselves." },
    ],
    rateIds: ["videohalf", "motion", "titles", "vertical", "archive", "calendar"],
    relatedWork: ["ll-flooring", "dominion-energy", "essential-elements"],
    relatedPages: ["marketing-directors", "property-managers", "gyms-studios", "restaurant-owners", "social-media-management"],
    industries: ["restaurants", "gyms", "automotive"],
    articles: ["social-media-content-calendar-guide", "how-much-does-video-production-cost"],
    faqs: [
      {
        q: "Can franchisees order directly from you?",
        a: "Yes, against the corporate template and shot list, which is usually the arrangement that works: corporate controls the look, the location pays for its own shoot, and nothing needs a national approval cycle.",
      },
      {
        q: "How do you keep fifty locations looking the same?",
        a: "The template, the shot list, and a documented lighting and lens configuration. Consistency is a production-standards problem, and solving it once is cheaper than reviewing fifty submissions.",
      },
      {
        q: "Do you travel to locations outside Virginia?",
        a: "Yes, with travel billed at $0.75 per mile beyond the first 25 round-trip miles and overnight at $250 per night, quoted in the proposal. For distant clusters we schedule several locations into one trip.",
      },
    ],
  },

  {
    slug: "youtubers-creators",
    kind: "audience",
    title: "Editing & Production for YouTubers and Creators",
    description:
      "Creator production support — long-form editing at $600 per video, Shorts at $175, thumbnails at $50, and channel systems that let you publish weekly without editing until 2am.",
    eyebrow: "Who We Work With",
    h1: "Publish weekly without editing all night",
    lede:
      "Long-form edits at $600, Shorts at $175, thumbnails at $50 — handed off so the only thing you have to do is make the thing.",
    priceFrom: "from $175",
    question: "When should a creator hire an editor?",
    answer:
      "When editing is the reason your upload schedule slips. A finished long-form YouTube edit is $600, Shorts are $175 each, reel edits $75, and thumbnails $50 — so a weekly long-form plus three Shorts runs about $1,125 a week. The economics work once a channel earns anything at all, because the alternative cost is the growth lost to an inconsistent schedule.",
    facts: [
      { label: "Long form", value: "$600 per edited YouTube video" },
      { label: "Shorts and reels", value: "$175 per Short, $75 per reel edit" },
      { label: "Thumbnails", value: "$50 each, designed for click-through" },
      { label: "Optimization", value: "$75 per video for titling, chapters, and metadata" },
    ],
    sections: [
      {
        heading: "Consistency is the growth lever",
        body:
          "Channels do not stall because any one video was bad; they stall because three weeks passed. Handing off the edit converts your channel from something that depends on your energy to something that depends on your schedule — and the algorithm rewards the second far more than the first.",
      },
      {
        heading: "Hand off the system, not just the files",
        body:
          "An editor who gets a folder of clips and no context produces a timeline. An editor working inside your system produces your video.",
        bullets: [
          "A documented style — pacing, cut rhythm, b-roll density, caption treatment",
          "A graphics template so titles and lower thirds stay identical across uploads",
          "A naming and folder convention, which removes most of the back-and-forth",
          "A review loop with timestamped notes rather than a list of vague impressions",
        ],
      },
      {
        heading: "Shorts are not trimmed long-form",
        body:
          "A Short cut out of the middle of a long video rarely performs, because it lacks its own hook. Shorts at $175 are built as their own pieces: a cold open in the first second, one idea, captions carrying it, and an ending that does not depend on having watched anything else.",
      },
    ],
    deliverables: [
      { name: "Long-form edit", detail: "Finished upload with graphics, captions, sound mix, and chapters." },
      { name: "Shorts set", detail: "Standalone vertical pieces with their own hooks, not trims." },
      { name: "Thumbnail options", detail: "Two to three designed options per video for A/B testing." },
      { name: "Metadata pack", detail: "Title variants, description, chapters, and tags for each upload." },
    ],
    rateIds: ["ytlong", "ytshort", "reeledit", "thumbnail", "ytopt", "captions"],
    relatedWork: ["iheartradio", "teddy", "hair-la-vie"],
    relatedPages: ["video-editing", "podcasters", "course-creators", "social-media-video", "motion-graphics"],
    industries: ["saas", "ecommerce"],
    articles: ["how-much-does-video-editing-cost", "short-form-video-strategy-2026"],
    faqs: [
      {
        q: "How do I send footage every week without it being a hassle?",
        a: "A shared private transfer folder with an agreed naming convention, uploaded as you finish filming. Hard-drive handoff at $25 works for high-volume channels where upload time is the bottleneck.",
      },
      {
        q: "Can you match the style I already edit in?",
        a: "Yes. Send three recent uploads and, if you have them, your project files. Matching an established style is faster than designing one and keeps your returning audience from noticing a change.",
      },
      {
        q: "What is the turnaround per video?",
        a: "Three to five business days standard, with a fixed weekly slot once we are in rhythm. Rush is +30% for 48 hours when an upload date cannot move.",
      },
    ],
  },

  {
    slug: "corporate-communications",
    kind: "audience",
    title: "Video for Corporate Communications Teams",
    description:
      "Internal and external comms video — executive messaging, all-hands recaps, change communication, policy explainers, and crisis-ready templates, with multi-stakeholder review built in.",
    eyebrow: "Who We Work With",
    h1: "Messages that land past the inbox",
    lede:
      "Executive messaging, all-hands recaps, change communication, and policy explainers — produced with a review process that survives six approvers.",
    priceFrom: "from $500",
    question: "How long should an internal communications video be?",
    answer:
      "Under 90 seconds for most internal messages, and under 30 for anything on digital signage or in a chat channel. Internal video competes with the inbox, not with television, so specificity and brevity beat production value. Build messages as a series with a consistent template rather than as one-off films, so employees learn the format and the per-video cost falls.",
    facts: [
      { label: "Production", value: "$500 half day, $900 full day, teleprompter $125" },
      { label: "Ideal length", value: "Under 90 seconds internal, under 30 for signage" },
      { label: "Review", value: "Timestamped comments, version history, recorded approvals" },
      { label: "Accessibility", value: "Captions $50, subtitles $40 per additional language" },
    ],
    sections: [
      {
        heading: "The format is the hard part",
        body:
          "Comms teams get asked for a video and produce a film: an intro, music, a leader walking through a corridor, and five minutes later the point. Employees watch twenty seconds of it. The fix is structural — lead with the decision, say who it affects, say what happens next, and stop. A consistent sixty-second format trains people to watch because it respects their time.",
      },
      {
        heading: "What a comms video library should contain",
        body:
          "Built in advance, so the urgent ones are assemblies rather than productions.",
        bullets: [
          "Leadership update series on a fixed cadence and a fixed template",
          "Change and reorganization explainers with motion graphics rather than bullet slides",
          "Policy and benefits explainers that replace the annual all-hands slide deck",
          "A crisis-ready setup: known room, documented lighting, locked graphics template",
        ],
      },
      {
        heading: "Review that does not consume your week",
        body:
          "Six stakeholders leaving notes in six email threads is why comms projects slip. Every project here gets a review room where comments attach to a timecode, versions stack in order, and approvals are recorded against a named person — so the third round is visibly the third round and the conversation about scope stays factual.",
      },
    ],
    deliverables: [
      { name: "Message videos", detail: "Sub-90-second cuts in a consistent template, captioned." },
      { name: "Signage versions", detail: "Silent, caption-driven 15 to 30 second cuts for lobby and floor screens." },
      { name: "Chaptered long record", detail: "Full town-hall or presentation capture, navigable by topic." },
      { name: "Crisis template", detail: "Pre-built graphics and documented setup for a same-day statement." },
    ],
    rateIds: ["videohalf", "teleprompter", "motion", "captions", "subtitles", "livestream"],
    relatedWork: ["exxonmobil", "dominion-energy", "anthem"],
    relatedPages: ["washington-dc", "corporate-video", "hr-recruiting", "pr-firms", "livestream-production", "training-videos"],
    industries: ["medical", "saas"],
    articles: ["internal-communications-video-guide", "hybrid-event-video-guide"],
    faqs: [
      {
        q: "Can you produce video for an internal audience only, never published publicly?",
        a: "Yes, and it is a large share of this work. Deliverables sit behind access-controlled links with short-lived signed URLs, nothing goes into a portfolio without written permission, and hard-drive delivery is available where policy requires it.",
      },
      {
        q: "How do you handle messages that have to go out the same day?",
        a: "With a pre-decided setup: a known room, documented lighting, and a locked graphics template. Then same-day is a 50% rush on an assembly job rather than an improvised production.",
      },
      {
        q: "Do you caption and translate for a global workforce?",
        a: "Yes. Captions are $50 per video and additional-language subtitles $40 per language, delivered burned-in and as sidecar files for players that render their own.",
      },
    ],
  },
];
