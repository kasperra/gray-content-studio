import type { LandingPage } from "../landing";

/* ============================================================
   LOCATION MONEY PAGES — /locations/<slug>

   Local pages are the easiest thing on a marketing site to get
   wrong, because the lazy version — one template with the city
   name swapped — is a doorway page, and search engines have been
   filtering those for years. So every page here has to carry
   something only true of that market:

   - a real travel figure, computed from the rate card's own rule
     (first 25 round-trip miles included, then $0.75/mile) and the
     round-trip driving distance from the studio at 815 Porter
     Street, Richmond. Those numbers are the single most useful
     thing a local buyer can read, and nobody else publishes them.
   - the actual airspace or permit situation, which genuinely
     differs: eastern Henrico sits under Richmond International's
     controlled airspace, Virginia Beach borders NAS Oceana, and
     Washington DC is inside a Special Flight Rules Area where
     drone flight is effectively prohibited.
   - the industries and venue types that market really has, named
     specifically enough that a local reader recognizes them.

   If a new location page cannot carry all three, it should not
   exist — a thin local page does not just fail to rank, it dilutes
   the ones that would have.
   ============================================================ */

export const LOCATION_PAGES: LandingPage[] = [
  {
    slug: "richmond-va",
    kind: "location",
    title: "Video Production in Richmond, VA",
    description:
      "Richmond video production and photography studio — commercial, brand, corporate, event, and social content from $1,400. Based in Manchester, serving the whole Richmond metro with no travel fee.",
    eyebrow: "Service Areas",
    h1: "A Richmond video production studio",
    lede:
      "Based at 815 Porter Street in Manchester, shooting across the metro — Scott's Addition to Church Hill, downtown to the West End — with Fortune 500 production credits and a published rate card.",
    place: "Richmond",
    region: "Richmond, Virginia",
    priceFrom: "from $1,400",
    question: "How much does a video production company in Richmond, VA cost?",
    answer:
      "In Richmond, a half-day videographer is $500 and a full day $900, monthly social content packages start at $1,400, brand films at $3,800, and full commercial campaigns at $6,500. Event photography starts at $450. Gray Content Studio is based in Manchester at 815 Porter Street, so the entire Richmond metro falls inside the included 25 round-trip miles and carries no travel charge.",
    facts: [
      { label: "Studio", value: "815 Porter Street, Richmond, VA 23224 (Manchester)" },
      { label: "Travel in metro Richmond", value: "No charge — inside the included 25 round-trip miles" },
      { label: "Shoot rates", value: "$500 half day, $900 full day, $600 photographer add-on" },
      { label: "Local credits", value: "Dominion Energy, VPAP, CCWA, Visit Tappahannock" },
    ],
    sections: [
      {
        heading: "What Richmond actually shoots",
        body:
          "Richmond is a Fortune 500 town with a small-business personality, and the production work splits accordingly. Corporate and utility work downtown and in the West End. Healthcare across the VCU Health and Bon Secours systems. State government and advocacy around Capitol Square. Then the part that gives the city its reputation: breweries and distilleries in Scott's Addition, independent restaurants in Carytown and Jackson Ward, trades and home services across the counties, and a nonprofit sector that punches well above the metro's size.",
      },
      {
        heading: "Locations worth knowing about before you book",
        body:
          "Richmond rewards knowing where the light is and which addresses need paperwork. Permit coordination is $150 per permit and location scouting $150 per location when a shoot needs either.",
        bullets: [
          "Scott's Addition — industrial brick and roll-up doors, excellent for product and brand work",
          "Manchester and the floodwall — skyline across the James, best in the last hour of light",
          "Libby Hill and Church Hill — the postcard view, and a city park, so plan around foot traffic",
          "Capitol Square and state buildings — access rules that are worth confirming a week ahead",
          "Belle Isle and the river — strong b-roll, and a hike-in that affects what kit comes along",
        ],
      },
      {
        heading: "Drone work in the city",
        body:
          "Much of the Richmond area sits under controlled airspace tied to Richmond International, which means authorization requested in advance rather than a decision made on the morning of the shoot. Downtown flights also have to account for crowds and buildings. Standard aerial is $300 and FPV $500, and we check the airspace at scouting so the answer is known before the date is confirmed.",
      },
    ],
    deliverables: [
      { name: "Local shoot day", detail: "Crew, camera, lighting, and audio anywhere in the metro with no travel fee." },
      { name: "Finished masters", detail: "4K and platform versions delivered through a review room, not a file dump." },
      { name: "Aerials where permitted", detail: "Part 107 flight with airspace authorization requested in advance." },
      { name: "Same-week social selects", detail: "Fast-turn vertical cuts for anything time-sensitive, from $200." },
    ],
    rateIds: ["videohalf", "videofull", "photoaddon", "drone", "advedit", "evtessentials"],
    relatedWork: ["dominion-energy", "vpap", "ccwa"],
    relatedPages: [
      "washington-dc", "law-firms", "associations", "video-production",
      "henrico-va",
      "chesterfield-va",
      "short-pump-va",
      "ashland-va",
      "petersburg-va",
    ],
    industries: ["restaurants", "medical", "contractors"],
    articles: ["richmond-va-filming-permits", "how-much-does-video-production-cost", "video-production-process-explained"],
    faqs: [
      {
        q: "Are you actually based in Richmond?",
        a: "Yes — 815 Porter Street in Manchester, on the south side of the James. That matters practically: the whole metro falls inside the included 25 round-trip miles, so a Richmond shoot has no travel line on the invoice.",
      },
      {
        q: "Do you shoot for businesses outside the city limits?",
        a: "Constantly. Henrico, Chesterfield, Hanover, and Ashland are all routine, with travel either included or a few dollars. Further out — Charlottesville, Williamsburg, Hampton Roads, Northern Virginia — is quoted at $0.75 per mile beyond the first 25 round-trip miles.",
      },
      {
        q: "Can you handle a Fortune 500 brand's requirements locally?",
        a: "Yes. Production for ExxonMobil, Anthem, Dominion Energy, and LL Flooring means working inside brand guidelines, legal review, insurance requirements, and multi-stakeholder approval chains, which is a process difference rather than an equipment one.",
      },
      {
        q: "How quickly can you get on site in Richmond?",
        a: "Typically two to three business days for a standard shoot day, and same-week for urgent work at a 30% to 50% rush. Being based in the city rather than driving in is most of why that is possible.",
      },
    ],
  },

  {
    slug: "henrico-va",
    kind: "location",
    title: "Video Production in Henrico County, VA",
    description:
      "Video production and photography across Henrico County — Innsbrook, Glen Allen, Short Pump, and the West Broad corridor. Corporate, medical, and retail content from a Richmond-based studio.",
    eyebrow: "Service Areas",
    h1: "Video production in Henrico County",
    lede:
      "Innsbrook office parks, West Broad retail, and the medical offices in between — shot by a studio twenty minutes away, with travel measured in single-digit dollars.",
    place: "Henrico County",
    region: "Henrico County, Virginia",
    priceFrom: "from $500",
    question: "Do you cover Henrico County for video and photography?",
    answer:
      "Yes. Henrico is a routine service area from the studio in Richmond's Manchester neighborhood — Innsbrook, Glen Allen, Short Pump, Highland Springs, and the West Broad Street corridor. A half-day shoot is $500 and a full day $900, with travel typically under $15 at $0.75 per mile beyond the included 25 round-trip miles. Drone work in eastern Henrico requires airspace authorization because of Richmond International.",
    facts: [
      { label: "Travel", value: "Typically $5–$20, depending on where in the county" },
      { label: "Shoot rates", value: "$500 half day, $900 full day" },
      { label: "Airspace note", value: "Eastern Henrico is under Richmond International's controlled airspace" },
      { label: "Common work", value: "Corporate, medical and dental, retail, professional services" },
    ],
    sections: [
      {
        heading: "The county's three distinct markets",
        body:
          "Henrico is really three production markets. Innsbrook and the Glen Allen corporate parks need executive messaging, recruiting video, and conference content. The West Broad and Short Pump retail corridor needs product, social, and commercial work. And the practices scattered along both — dental, orthopedic, dermatology, veterinary — need provider introductions and patient-trust content, which is the single most under-produced category in the county.",
      },
      {
        heading: "Office-park shooting, realistically",
        body:
          "Corporate campuses are easy to shoot and easy to make look generic. What separates usable footage from stock-looking footage is access planning, done before the day.",
        bullets: [
          "Conference rooms with exterior glass — excellent light, and a reflection problem worth solving in advance",
          "Lobby and atrium shooting usually needs building management sign-off, not just the tenant's",
          "Parking-structure and campus exteriors are best in the first or last hour of light",
          "A pre-lit interview room beats a scenic one, because executives arrive with forty minutes, not a day",
        ],
      },
      {
        heading: "Drone and the airport",
        body:
          "Richmond International sits in eastern Henrico, which puts a meaningful part of the county inside controlled airspace. Aerial work there needs authorization requested ahead of the shoot, and in a few spots close to the approach paths it will not be approved at all. We check at scouting and plan an elevated ground alternative where flight is off the table.",
      },
    ],
    deliverables: [
      { name: "Shoot day in county", detail: "Crew and kit on site with travel quoted in the proposal, not added later." },
      { name: "Executive interview set", detail: "Pre-lit room, two cameras, teleprompter if the message is fixed." },
      { name: "Retail and product content", detail: "Vertical social cuts and product video from the same visit." },
      { name: "Aerials where approved", detail: "Part 107 flight with authorization requested before the date is locked." },
    ],
    rateIds: ["videohalf", "videofull", "interview", "teleprompter", "drone", "headshots"],
    relatedWork: ["ll-flooring", "dominion-energy", "anthem"],
    relatedPages: ["richmond-va", "short-pump-va", "glen-allen-va", "corporate-video", "headshots"],
    industries: ["medical", "real-estate", "automotive"],
    articles: ["internal-communications-video-guide", "headshot-session-guide"],
    faqs: [
      {
        q: "What does travel to Henrico cost?",
        a: "Usually between $5 and $20. The first 25 round-trip miles are included and the rest bills at $0.75 per mile, so a Glen Allen or Short Pump address is a few dollars rather than a day-rate surcharge.",
      },
      {
        q: "Can you fly a drone in Henrico?",
        a: "In much of it, with authorization requested in advance. Eastern Henrico is under Richmond International's controlled airspace and some positions near the approach paths will not be approved. We confirm at scouting rather than on the day.",
      },
      {
        q: "Do you shoot in office buildings with security requirements?",
        a: "Yes, routinely. Send the building's requirements at booking — COI with specific limits, named additional insureds, badge or escort rules — and we will have the paperwork issued before load-in.",
      },
    ],
  },

  {
    slug: "chesterfield-va",
    kind: "location",
    title: "Video Production in Chesterfield County, VA",
    description:
      "Video and photography across Chesterfield County — Midlothian, Chester, the Hull Street corridor, and Brandermill. Built for contractors, trades, dealerships, and home-service businesses.",
    eyebrow: "Service Areas",
    h1: "Video production in Chesterfield County",
    lede:
      "Home services, trades, dealerships, and family practices across Midlothian, Chester, and the Hull Street corridor — shot where the work actually happens.",
    place: "Chesterfield County",
    region: "Chesterfield County, Virginia",
    priceFrom: "from $500",
    question: "Do you shoot video in Chesterfield County?",
    answer:
      "Yes, routinely — Midlothian, Chester, Brandermill, Woodlake, and the Hull Street corridor are all short trips from the studio in Richmond's Manchester neighborhood, and much of northern Chesterfield falls inside the included 25 round-trip miles. A half-day shoot is $500, a full day $900, and job-site drone footage is $300 where airspace allows.",
    facts: [
      { label: "Travel", value: "Often included; otherwise typically under $20" },
      { label: "Shoot rates", value: "$500 half day, $900 full day, drone $300" },
      { label: "Strongest fit", value: "Contractors, trades, home services, dealerships, family practices" },
      { label: "Best format", value: "Job-site before-and-after films and customer testimonials" },
    ],
    sections: [
      {
        heading: "The county's best marketing asset is its job sites",
        body:
          "Chesterfield runs on home services and trades — roofing, HVAC, remodeling, hardscaping, pools, landscaping — and every one of them has the same problem: the best proof of quality disappears the day the job is finished. A single visit at completion produces a before-and-after film, a customer testimonial, drone footage of the property, and a month of social content, and it costs less than a week of lead-generation spend.",
      },
      {
        heading: "Shooting on an active job site",
        body:
          "Job-site shooting is its own discipline, and the difference between useful footage and liability is mostly planning.",
        bullets: [
          "Completion day is the shoot day — clean site, finished work, homeowner usually available",
          "Homeowner release collected on the day, covering the property as well as any faces",
          "Aerial before-and-after from the same position, which is the single most persuasive pairing",
          "Crew-at-work footage shot around the actual sequence rather than staged for camera",
        ],
      },
      {
        heading: "Retail and family businesses along Hull Street",
        body:
          "South of the river, the Hull Street and Midlothian Turnpike corridors carry dealerships, dental and family practices, fitness studios, and independent restaurants. Those businesses compete locally on trust, which makes provider introductions, customer testimonials at $250, and a steady vertical content cadence worth more than a single polished commercial.",
      },
    ],
    deliverables: [
      { name: "Job-site package", detail: "Before-and-after film, drone stills and motion, plus a homeowner testimonial." },
      { name: "Testimonial set", detail: "Customer interviews cut to 90 seconds plus three vertical clips." },
      { name: "Social batch", detail: "Four to eight vertical pieces from the same visit, captioned." },
      { name: "Releases and records", detail: "Signed property and personal releases filed with the project." },
    ],
    rateIds: ["videohalf", "drone", "testimonial", "interview", "reeledit", "evtreel"],
    relatedWork: ["ll-flooring", "visit-tappahannock"],
    relatedPages: ["home-builders", "manufacturers", "richmond-va", "midlothian-va", "testimonial-videos", "drone-video", "social-media-video"],
    industries: ["contractors", "automotive", "gyms"],
    articles: ["contractor-video-marketing", "drone-video-what-to-know"],
    faqs: [
      {
        q: "Can you shoot several job sites in one day?",
        a: "Yes, and it is the efficient way to do it. Three or four sites within the county on one $900 day, each getting stills, aerial, and a short walkthrough — which is a quarter of content from a single booking.",
      },
      {
        q: "Do homeowners have to agree to be filmed?",
        a: "They have to agree to the property being filmed, and we collect a written release on the day. Many are happy to give a testimonial as well, which is usually the most valuable thing on the site.",
      },
      {
        q: "Is drone allowed over residential property?",
        a: "Generally yes under Part 107, with the property owner's permission and outside controlled airspace restrictions. We check the airspace for the specific address at scouting rather than assuming.",
      },
    ],
  },

  {
    slug: "short-pump-va",
    kind: "location",
    title: "Video & Photography in Short Pump, VA",
    description:
      "Video and photo production in Short Pump — retail and restaurant content, medical and dental practice video, fitness studios, and real estate media across Richmond's West End.",
    eyebrow: "Service Areas",
    h1: "Video production in Short Pump",
    lede:
      "Retail, restaurants, practices, and studios across the West End — content shot for a market that researches on a phone before it drives anywhere.",
    place: "Short Pump",
    region: "Short Pump, Henrico County, Virginia",
    priceFrom: "from $500",
    question: "Do you work with businesses in Short Pump?",
    answer:
      "Yes. Short Pump and the surrounding West End are a short trip from the studio in Manchester, with travel typically under $10 at $0.75 per mile beyond the included 25 round-trip miles. The common work here is retail and restaurant social content from $1,400 a month, medical and dental practice video, fitness and studio content, and real estate media at $250 per property.",
    facts: [
      { label: "Travel", value: "Typically under $10" },
      { label: "Monthly content", value: "from $1,400 for a half day and 4–8 finished pieces" },
      { label: "Practice video", value: "Provider introductions and patient-trust films from $500" },
      { label: "Real estate", value: "$250 per property photography, $300 aerials" },
    ],
    sections: [
      {
        heading: "A market that decides on a phone",
        body:
          "Short Pump households research before they drive. That makes the deciding assets a map profile with current photographs, a handful of vertical videos that show what the place is actually like, and reviews with faces attached — not a brochure website. It is a cheap advantage to buy, because most of the competition still has three-year-old stock photos.",
      },
      {
        heading: "The categories that benefit most",
        body:
          "Densely competitive, service-led, and all winning or losing on perceived quality before the first visit.",
        bullets: [
          "Dental, orthodontic, dermatology, and veterinary practices — provider introductions and patient stories",
          "Fitness, pilates, and boutique studios — class-energy reels and member transformation stories",
          "Restaurants and breweries — dish films, atmosphere, and current map photography",
          "Retail and home furnishings — product video and seasonal campaign content",
        ],
      },
      {
        heading: "Shooting around retail hours",
        body:
          "Retail and hospitality shooting works best outside trading hours, which usually means early morning in a restaurant or a Monday in a studio. We plan the shot list to fit a two-to-four hour window so a single session covers a month of content without a day of lost trade.",
      },
    ],
    deliverables: [
      { name: "Vertical content batch", detail: "Four to eight captioned pieces from one session, sized per platform." },
      { name: "Map and profile photography", detail: "Current exterior, interior, and detail images for local search profiles." },
      { name: "Provider or staff introductions", detail: "Short to-camera films that build trust before the first visit." },
      { name: "Seasonal campaign set", detail: "A promo cut with swappable end cards for dates and offers." },
    ],
    rateIds: ["igreel", "lifestylephoto", "videohalf", "testimonial", "calendar", "photoedit"],
    relatedWork: ["essential-elements", "1md-nutrition"],
    relatedPages: ["henrico-va", "glen-allen-va", "richmond-va", "social-media-video", "restaurant-owners"],
    industries: ["medical", "restaurants", "gyms"],
    articles: ["restaurant-video-marketing", "social-media-content-calendar-guide"],
    faqs: [
      {
        q: "Can you shoot at a retail location without closing it?",
        a: "Yes, though early morning before opening gives better footage and no customer-consent issues. For a two-to-four hour window we plan a shot list tight enough that trade is barely affected.",
      },
      {
        q: "What does a month of content cost for a single location?",
        a: "From $1,400 — one half-day shoot producing four to eight finished pieces with captions and thumbnails. Adding posting and community management typically brings it to $1,800 to $2,400.",
      },
      {
        q: "Do you photograph for Google Business Profiles?",
        a: "Yes, and it is frequently the highest-return shoot a local business can book: a recognizable exterior, a true interior, and ten good detail images, all from one short session.",
      },
    ],
  },

  {
    slug: "glen-allen-va",
    kind: "location",
    title: "Video Production in Glen Allen, VA",
    description:
      "Corporate video production in Glen Allen and Innsbrook — executive messaging, recruiting video, conference and training content, team headshots at $100 a person, and livestreamed all-hands.",
    eyebrow: "Service Areas",
    h1: "Video production in Glen Allen",
    lede:
      "Innsbrook corporate parks, training rooms, and conference spaces — executive messaging, recruiting film, and internal comms produced with an enterprise review process.",
    place: "Glen Allen",
    region: "Glen Allen, Henrico County, Virginia",
    priceFrom: "from $500",
    question: "Do you produce corporate video in Glen Allen and Innsbrook?",
    answer:
      "Yes — Glen Allen and the Innsbrook office parks are a routine service area, with travel typically under $15 from the Richmond studio. Common engagements are executive and all-hands messaging, recruiting and onboarding video, training libraries, conference and livestream coverage at $500 setup, and matched team headshots at $100 per person.",
    facts: [
      { label: "Travel", value: "Typically $5–$15" },
      { label: "Production", value: "$500 half day, $900 full day, second camera $500" },
      { label: "Livestream", value: "$500 setup plus crew for all-hands and conferences" },
      { label: "Headshots", value: "$100 per person, or a $250 on-site station at an event" },
    ],
    sections: [
      {
        heading: "Corporate-park work is a process problem",
        body:
          "Shooting in Glen Allen is technically straightforward. What slows projects down is everything around the camera: building access, an executive with forty minutes, a brand team and a legal reviewer who have not yet seen the script, and six stakeholders leaving notes in separate emails. Those are the parts we plan for first, because they are what actually determine whether a launch date holds.",
      },
      {
        heading: "What a single day in the park can produce",
        body:
          "Corporate shoot days are usually underbooked. With a deliverable manifest agreed in advance, one day covers far more than the project that prompted it.",
        bullets: [
          "Executive message plus a sub-90-second internal cut and a signage version",
          "Two or three recruiting role videos from the same floor",
          "Training or process modules against a templated graphics package",
          "A matched headshot session for everyone in the building that day",
        ],
      },
      {
        heading: "All-hands, conferences, and the replay",
        body:
          "Livestream setup is $500 plus crew, with local full-quality recording running in parallel — and most Glen Allen all-hands are hybrid now, with a room in Innsbrook and a workforce spread across three time zones. The replay is where the value is: a chaptered on-demand cut, a 90-second recap for the people who registered but did not attend, and speaker clips. Budgeting for that edit at the same time as the stream is the difference between an asset and a four-hour file.",
      },
    ],
    deliverables: [
      { name: "Executive message set", detail: "Primary cut plus internal, signage, and social versions." },
      { name: "Recruiting role videos", detail: "60 to 90 seconds per position, captioned and vertical-ready." },
      { name: "Streamed event and replay", detail: "Live program, chaptered on-demand cut, recap, and speaker clips." },
      { name: "Matched headshots", detail: "Consistent portraits with the setup documented for future hires." },
    ],
    rateIds: ["videohalf", "secondcam", "livestream", "teleprompter", "headshots", "captions"],
    relatedWork: ["dominion-energy", "exxonmobil", "anthem"],
    relatedPages: ["financial-firms", "henrico-va", "richmond-va", "corporate-video", "corporate-communications", "livestream-production"],
    industries: ["medical", "saas"],
    articles: ["internal-communications-video-guide", "hybrid-event-video-guide"],
    faqs: [
      {
        q: "Can you work within our building's insurance and access requirements?",
        a: "Yes. Send the required limits and additional-insured language at booking and we will have the certificate issued before load-in, along with whatever badge or escort process the building runs.",
      },
      {
        q: "How much of an executive's time do you need?",
        a: "Forty minutes on camera is workable if we pre-light the room before they arrive. Two cameras mean a safety cut always exists, and a teleprompter at $125 handles a fixed message.",
      },
      {
        q: "Can you stream an all-hands to remote employees?",
        a: "Yes. Stream setup is $500 plus crew, to your platform of choice, with a parallel local recording so the replay and clips come from a clean master rather than the compressed stream. Most of the Glen Allen conference rooms we work in have a usable house feed, which we confirm at load-in.",
      },
    ],
  },

  {
    slug: "midlothian-va",
    kind: "location",
    title: "Video & Photography in Midlothian, VA",
    description:
      "Video and photo production in Midlothian — family practices, home services, dealerships, studios, and real estate media across Westchester Commons and the Village of Midlothian.",
    eyebrow: "Service Areas",
    h1: "Video production in Midlothian",
    lede:
      "Family practices, home services, studios, and listings across Midlothian and Westchester Commons — local content for a market that buys on trust and referral.",
    place: "Midlothian",
    region: "Midlothian, Chesterfield County, Virginia",
    priceFrom: "from $250",
    question: "Do you serve Midlothian for video and photography?",
    answer:
      "Yes. Midlothian is a routine service area from the Richmond studio, with travel typically under $20 at $0.75 per mile beyond the included 25 round-trip miles. The common work is family and dental practice video, home-service job-site content with $300 drone footage, studio and fitness reels, and real estate media at $250 per property.",
    facts: [
      { label: "Travel", value: "Typically $10–$20" },
      { label: "Real estate", value: "$250 per property, $300 aerials, $175 per reel" },
      { label: "Practice video", value: "Provider introductions and patient stories from $500" },
      { label: "Job-site content", value: "Before-and-after plus testimonial from one completion-day visit" },
    ],
    sections: [
      {
        heading: "A referral market, which changes what video is for",
        body:
          "Midlothian businesses get most of their customers through recommendation, which means video is not primarily a discovery tool — it is a confirmation tool. Somebody has already been told about you and is checking. The assets that matter are the ones that make that check go well: a face, a current photo set, and two or three customers saying the specific thing your referrals already say about you.",
      },
      {
        heading: "The work that recurs here",
        body:
          "Service businesses with local catchments, all competing on the same two or three streets.",
        bullets: [
          "Dental, pediatric, and family practices — provider introductions and patient-trust films",
          "Home services and remodeling — completion-day job-site packages with aerial before-and-after",
          "Studios, salons, and fitness — class and treatment reels plus staff introductions",
          "Residential listings — stills, tour, aerials, and two verticals per property",
        ],
      },
      {
        heading: "One visit, a quarter of content",
        body:
          "For a single-location business, the efficient pattern is one half-day session at $500 producing a provider or owner introduction, three or four vertical pieces, a current photo set for the map profile, and a testimonial if a customer is available. That is a quarter of content rather than a single asset, and it is the same cost as a week of lead-generation spend.",
      },
    ],
    deliverables: [
      { name: "Owner or provider introduction", detail: "A 60 to 90 second trust film for the site and the map profile." },
      { name: "Vertical content set", detail: "Three or four captioned pieces from the same visit." },
      { name: "Current photo set", detail: "Exterior, interior, and detail images for local search and the website." },
      { name: "Customer testimonial", detail: "A 90-second interview cut plus vertical clips, where a customer is available." },
    ],
    rateIds: ["videohalf", "testimonial", "lifestylephoto", "realestate", "drone", "igreel"],
    relatedWork: ["ll-flooring", "essential-elements"],
    relatedPages: ["home-builders", "chesterfield-va", "richmond-va", "testimonial-videos", "real-estate-video", "social-media-video"],
    industries: ["medical", "contractors", "real-estate"],
    articles: ["contractor-video-marketing", "headshot-session-guide"],
    faqs: [
      {
        q: "What is the smallest sensible project?",
        a: "A half-day shoot at $500, or a $250 property shoot. Below that, travel and setup cost more than the deliverable is worth, and we will say so rather than sell a session that cannot succeed.",
      },
      {
        q: "Can you shoot a practice without filming patients?",
        a: "Yes, and most practices prefer it. Provider introductions, facility b-roll, and staff pieces need no patients at all. Where a patient story is wanted, consent is written and they see the cut before publication.",
      },
      {
        q: "Do you handle the posting afterwards?",
        a: "If you want. Uploads are $20 per post, scheduling $10, and calendar planning $300 a month. Many local businesses take production only and post themselves.",
      },
    ],
  },

  {
    slug: "ashland-va",
    kind: "location",
    title: "Video Production in Ashland, VA",
    description:
      "Video and photography in Ashland and Hanover County — Main Street businesses, Randolph-Macon, agritourism, wineries, and event coverage from $450, with travel of about $5.",
    eyebrow: "Service Areas",
    h1: "Video production in Ashland",
    lede:
      "Main Street businesses, Randolph-Macon, farms and wineries across Hanover — a fifteen-minute drive from the studio, and the travel line reads about five dollars.",
    place: "Ashland",
    region: "Ashland, Hanover County, Virginia",
    priceFrom: "from $450",
    question: "How much is travel for a shoot in Ashland?",
    answer:
      "About $5. Ashland is roughly 16 miles from the studio at 815 Porter Street, which makes a round trip about 32 miles; the first 25 are included and the remainder bills at $0.75 per mile. So an Ashland shoot costs effectively the same as a Richmond one — $500 for a half day, $900 for a full day, event coverage from $450.",
    facts: [
      { label: "Travel", value: "About $5 round trip from the Richmond studio" },
      { label: "Shoot rates", value: "$500 half day, $900 full day" },
      { label: "Event coverage", value: "from $450 for up to 2 hours" },
      { label: "Local character", value: "Train through the middle of town — plan audio around it" },
    ],
    sections: [
      {
        heading: "A town with a railway down the middle of it",
        body:
          "Ashland is genuinely charming to shoot and has one specific technical quirk: the tracks run between the two sides of Main Street, and freight comes through regularly. That is an audio planning issue, not an obstacle — interviews get scheduled with a buffer, pro audio at $150 means a recoverable take, and the train itself is often the best b-roll in town.",
      },
      {
        heading: "What Hanover County needs produced",
        body:
          "A mix of small-town retail, a liberal arts college, and a working agricultural county.",
        bullets: [
          "Main Street retail and restaurants — vertical content and current map photography",
          "Randolph-Macon events, admissions content, and campus b-roll",
          "Farms, wineries, and agritourism — seasonal content shot at harvest or bloom, not whenever",
          "Weddings and private events at country venues, covered from $450",
        ],
      },
      {
        heading: "Seasonal businesses need seasonal shooting",
        body:
          "Agritourism content has a short capture window and a long usage window. Footage of a field in bloom, a harvest, or a holiday market has to be shot in the two weeks it exists, then used all year. Planning those visits in advance costs nothing and is the only way to have the right content at the right moment.",
      },
    ],
    deliverables: [
      { name: "Local shoot day", detail: "Half or full day with travel at single-digit dollars, quoted in the proposal." },
      { name: "Seasonal capture", detail: "Scheduled visits at bloom, harvest, or peak season for year-round use." },
      { name: "Event coverage", detail: "Photo and optional recap video for markets, weddings, and campus events." },
      { name: "Map and website photography", detail: "Current images that make a small business findable and credible." },
    ],
    rateIds: ["videohalf", "evtessentials", "lifestylephoto", "drone", "igreel", "photoedit"],
    relatedWork: ["visit-tappahannock", "ccwa"],
    relatedPages: ["richmond-va", "henrico-va", "event-coordinators", "restaurant-owners", "wedding-planners"],
    industries: ["restaurants", "real-estate"],
    articles: ["event-content-checklist", "restaurant-video-marketing"],
    faqs: [
      {
        q: "Is it more expensive to shoot in Ashland than in Richmond?",
        a: "By about five dollars. The first 25 round-trip miles are included and Ashland is roughly 32 miles round trip, so the travel line is negligible rather than a surcharge.",
      },
      {
        q: "Can you work around the trains for interviews?",
        a: "Yes. We schedule a buffer, record to a separate audio recorder so a ruined take is recoverable, and usually end up using a passing train as b-roll. It is a known quantity, not a surprise.",
      },
      {
        q: "Do you cover events at Hanover venues and farms?",
        a: "Yes, from $450 for up to two hours, or $850 with a vertical recap video. Rural venues often want aerial context at $300, which is worth confirming for airspace in advance.",
      },
    ],
  },

  {
    slug: "petersburg-va",
    kind: "location",
    title: "Video Production in Petersburg & the Tri-Cities, VA",
    description:
      "Video and photography in Petersburg, Colonial Heights, Hopewell, and Chester — manufacturing, historic Old Towne, nonprofits, and small business, with travel under $20.",
    eyebrow: "Service Areas",
    h1: "Video production in Petersburg and the Tri-Cities",
    lede:
      "Manufacturing floors, Old Towne storefronts, and the nonprofits between them — twenty-five miles from the studio, with travel under twenty dollars.",
    place: "Petersburg",
    region: "Petersburg, Virginia",
    priceFrom: "from $500",
    question: "Do you cover Petersburg and the Tri-Cities area?",
    answer:
      "Yes — Petersburg, Colonial Heights, Hopewell, and Chester are all short trips from the Richmond studio, with travel around $17 at $0.75 per mile beyond the included 25 round-trip miles. The work here skews toward manufacturing and industrial facilities, Old Towne small business, workforce and nonprofit storytelling, and recruiting video for employers hiring at scale.",
    facts: [
      { label: "Travel", value: "About $17 round trip from the Richmond studio" },
      { label: "Shoot rates", value: "$500 half day, $900 full day" },
      { label: "Strong fit", value: "Manufacturing, logistics, healthcare, workforce programs" },
      { label: "Locations", value: "Old Towne historic district, riverfront, industrial corridors" },
    ],
    sections: [
      {
        heading: "Industrial facilities film better than people expect",
        body:
          "Manufacturing and logistics sites look impressive on camera and are almost never shot well. Scale, process, and precision are inherently cinematic, and the footage does triple duty: recruiting, customer confidence, and executive communication. The constraints are real but manageable — safety briefings, PPE, mixed lighting, machine noise — and planning for them is most of the job.",
      },
      {
        heading: "What a facility shoot needs",
        body:
          "Agreed before arrival, because a site walk on the morning of the shoot costs half a day.",
        bullets: [
          "Safety briefing and PPE for crew, arranged in advance rather than at the gate",
          "A site walk to identify the three or four positions that tell the process story",
          "Audio plan for machine noise — lavs, a separate recorder, and a quiet room for interviews",
          "Clearance on what cannot be filmed, which is faster to agree than to fix in the edit",
        ],
      },
      {
        heading: "Workforce and nonprofit storytelling",
        body:
          "The Tri-Cities has a dense network of workforce programs, community colleges, and nonprofits whose funding depends on telling individual stories well. Work for Community College Workforce Alliance was exactly that: a real person describing a real decision, specific enough that someone in the same position recognizes themselves — the structure that moves enrollment and funding alike.",
      },
    ],
    deliverables: [
      { name: "Facility film", detail: "Process and scale footage cut for recruiting, sales, and internal use." },
      { name: "Recruiting role videos", detail: "60 to 90 seconds per position, showing the actual work." },
      { name: "Story films", detail: "Participant or employee stories for funding and enrollment." },
      { name: "Compliance record", detail: "Safety sign-off, releases, and filming restrictions documented." },
    ],
    rateIds: ["videofull", "interview", "audio", "drone", "advedit", "captions"],
    relatedWork: ["ccwa", "dominion-energy", "exxonmobil"],
    relatedPages: ["manufacturers", "richmond-va", "chesterfield-va", "recruitment-videos", "corporate-video", "nonprofit-directors"],
    industries: ["contractors", "medical"],
    articles: ["internal-communications-video-guide", "nonprofit-video-fundraising"],
    faqs: [
      {
        q: "Can you shoot inside an operating plant?",
        a: "Yes, with a safety briefing and PPE arranged in advance. We plan positions from a site walk, work around the production schedule rather than interrupting it, and agree what cannot be filmed before the camera comes out.",
      },
      {
        q: "How do you handle interviews in a loud facility?",
        a: "Lavalier microphones into a separate recorder, and a quiet room nearby for anything that has to be intelligible. Floor audio becomes texture under the cut rather than the source of the dialogue.",
      },
      {
        q: "What does travel to Petersburg add?",
        a: "About $17. Petersburg is roughly 24 miles each way, so a round trip of 48 miles leaves 23 billable at $0.75 after the included 25.",
      },
    ],
  },

  {
    slug: "williamsburg-va",
    kind: "location",
    title: "Video Production in Williamsburg, VA",
    description:
      "Video and photography in Williamsburg, Yorktown, and Jamestown — hospitality and tourism content, wedding-venue media, William & Mary, and event coverage, with travel about $56.",
    eyebrow: "Service Areas",
    h1: "Video production in Williamsburg",
    lede:
      "Hospitality, venues, and tourism content across the Historic Triangle — fifty miles from the studio, travel about fifty-six dollars, and permits worth confirming early.",
    place: "Williamsburg",
    region: "Williamsburg, Virginia",
    priceFrom: "from $450",
    question: "Do you travel to Williamsburg for video production?",
    answer:
      "Yes. Williamsburg is about 50 miles from the studio at 815 Porter Street in Richmond, so a round trip of roughly 100 miles bills about $56 in travel after the included 25 miles at $0.75 per mile. Shoot rates are unchanged — $500 half day, $900 full day, event coverage from $450 — and filming in Colonial Williamsburg or on National Park Service land requires permission arranged in advance.",
    facts: [
      { label: "Travel", value: "About $56 round trip from the Richmond studio" },
      { label: "Shoot rates", value: "$500 half day, $900 full day, event coverage from $450" },
      { label: "Permits", value: "Colonial Williamsburg and NPS sites need advance permission" },
      { label: "Strong fit", value: "Hotels, venues, wineries, attractions, W&M, weddings" },
    ],
    sections: [
      {
        heading: "A tourism economy, which changes the brief",
        body:
          "Williamsburg sells an experience to people who have not arrived yet, which makes destination content a different craft from local service marketing. The job is to make a stranger picture themselves there: the room, the walk, the meal, the light at the hour they would actually be visiting. Work for Visit Tappahannock was the same problem at a smaller scale, and the lesson transfers — show the place, do not describe it.",
      },
      {
        heading: "Permits and property rules",
        body:
          "The Historic Triangle has more filming restrictions than almost anywhere else in the state, and they are entirely manageable if asked about early.",
        bullets: [
          "Colonial Williamsburg requires permission for commercial filming on its property",
          "Jamestown and Yorktown involve National Park Service permitting for commercial work",
          "Drone flight over NPS land is prohibited, and several areas have further restrictions",
          "Permit coordination is $150 per permit, which is cheap relative to being turned away",
        ],
      },
      {
        heading: "Venue and wedding media",
        body:
          "Williamsburg's venues compete nationally for destination weddings and conferences, which means their media has to answer capacity and flow questions, not just look pretty. Walkthroughs per configuration, aerial context where permitted, and galleries from real events are what get a site visit booked — and event coverage from $450 is the cheapest way to build that library.",
      },
    ],
    deliverables: [
      { name: "Destination content", detail: "Place-led film and stills that make a visitor picture being there." },
      { name: "Venue configuration media", detail: "Walkthroughs per layout with capacity captions, plus a real-event gallery." },
      { name: "Event coverage", detail: "Photo and recap video for conferences, weddings, and attractions." },
      { name: "Permit handling", detail: "Advance permission arranged for restricted property, at $150 per permit." },
    ],
    rateIds: ["videohalf", "evtstory", "lifestylephoto", "drone", "permit", "evtreel"],
    relatedWork: ["visit-tappahannock", "essential-elements"],
    relatedPages: ["breweries-wineries", "hampton-roads", "richmond-va", "venue-managers", "wedding-planners", "event-coordinators"],
    industries: ["restaurants", "real-estate"],
    articles: ["event-content-checklist", "real-estate-video-guide"],
    faqs: [
      {
        q: "Can you film in the Colonial Williamsburg historic area?",
        a: "With permission arranged in advance, which their own filming policy governs. We handle the request at $150 per permit; what we will not do is show up and hope, because that ends in a wasted trip.",
      },
      {
        q: "Can you fly a drone in Williamsburg?",
        a: "In some places, not others. Flight over National Park Service land is prohibited, and several areas carry further restrictions. We confirm the specific address at scouting and plan an elevated ground alternative where flight is off the table.",
      },
      {
        q: "Is it cheaper to book a full day given the drive?",
        a: "Usually, yes. Travel is charged once per trip, so a $900 full day absorbs it far better than a $500 half day — and the Historic Triangle has enough in a short radius to fill a day productively.",
      },
    ],
  },

  {
    slug: "charlottesville-va",
    kind: "location",
    title: "Video Production in Charlottesville, VA",
    description:
      "Video and photography in Charlottesville and Albemarle County — wineries and breweries, UVA-adjacent business, Downtown Mall retail, startups, and estate real estate. Travel about $86.",
    eyebrow: "Service Areas",
    h1: "Video production in Charlottesville",
    lede:
      "Wineries along the mountain roads, Downtown Mall retail, UVA-adjacent business, and estate property — seventy miles out, travel about eighty-six dollars.",
    place: "Charlottesville",
    region: "Charlottesville, Virginia",
    priceFrom: "from $500",
    question: "Do you work in Charlottesville?",
    answer:
      "Yes. Charlottesville is about 70 miles from the Richmond studio, so a round trip of roughly 140 miles bills about $86 in travel after the included 25 miles at $0.75 per mile. Shoot rates are the same — $500 half day, $900 full day — and because travel is charged once per trip, a full day or two scheduled locations make the economics considerably better than a single short shoot.",
    facts: [
      { label: "Travel", value: "About $86 round trip from the Richmond studio" },
      { label: "Overnight", value: "$250 per night for multi-day or early-call productions" },
      { label: "Strong fit", value: "Wineries, breweries, hospitality, startups, estate property" },
      { label: "Light note", value: "Mountain terrain shortens golden hour — schedule tighter than you would in Richmond" },
    ],
    sections: [
      {
        heading: "Terrain changes the schedule",
        body:
          "Charlottesville sits against the Blue Ridge, and the mountains take the sun earlier than a flat horizon does. Golden hour is shorter and ends faster, which matters for vineyard, estate, and exterior work where the light is the product. We schedule the hero exteriors first and build the rest of the day around them, rather than saving them for an hour that will not exist.",
      },
      {
        heading: "What Albemarle County actually books",
        body:
          "A wine-and-hospitality economy, a research university, and a surprisingly dense startup scene.",
        bullets: [
          "Wineries and breweries along the Monticello Wine Trail and Route 151 — seasonal capture at bloom and harvest",
          "Hospitality, inns, and event venues selling to destination visitors",
          "Startups and research spin-outs needing demos and founder films",
          "Estate and farm property, where aerial context is most of the listing",
        ],
      },
      {
        heading: "Make the trip earn itself",
        body:
          "Travel bills once per trip, so the efficient Charlottesville booking is a full day, or two or three clients scheduled on the same visit. For recurring work — a winery shooting four times a year with the seasons — we plan the calendar in advance so each visit is a full day and the content arrives when it is relevant.",
      },
    ],
    deliverables: [
      { name: "Full-day production", detail: "Crew and kit for a day that absorbs the travel properly." },
      { name: "Seasonal capture plan", detail: "Scheduled visits at bloom, harvest, and peak season for year-round content." },
      { name: "Aerial property context", detail: "Part 107 flight for estates, vineyards, and grounds where approved." },
      { name: "Content batch", detail: "Vertical pieces, stills, and a hero film from a single visit." },
    ],
    rateIds: ["videofull", "lifestylephoto", "drone", "overnight", "igreel", "colorgrade"],
    relatedWork: ["visit-tappahannock", "gigantic", "essential-elements"],
    relatedPages: ["breweries-wineries", "richmond-va", "fredericksburg-va", "restaurant-owners", "startup-founders", "drone-video"],
    industries: ["restaurants", "real-estate", "saas"],
    articles: ["restaurant-video-marketing", "drone-video-what-to-know"],
    faqs: [
      {
        q: "What does travel to Charlottesville cost?",
        a: "About $86 for the round trip — roughly 140 miles, with the first 25 included and the rest at $0.75 per mile. Overnight travel, when a call time makes a same-day drive unsafe, is $250 per night.",
      },
      {
        q: "Can you shoot several businesses in one trip?",
        a: "Yes, and it is the sensible way to do it. Travel is charged once per trip, so two or three clients on the same visit split a cost that is already modest.",
      },
      {
        q: "Do you shoot wineries at harvest?",
        a: "Yes, and harvest is worth booking months ahead because the window is short and every winery wants the same two weeks. Footage shot then gets used all year.",
      },
    ],
  },

  {
    slug: "fredericksburg-va",
    kind: "location",
    title: "Video Production in Fredericksburg, VA",
    description:
      "Video and photography in Fredericksburg, Stafford, and Spotsylvania — historic downtown retail, home services, medical practices, and commuter-market businesses. Travel about $68.",
    eyebrow: "Service Areas",
    h1: "Video production in Fredericksburg",
    lede:
      "Historic downtown retail, home services across Stafford and Spotsylvania, and businesses selling to a commuter market — sixty miles up I-95, travel about sixty-eight dollars.",
    place: "Fredericksburg",
    region: "Fredericksburg, Virginia",
    priceFrom: "from $500",
    question: "Do you cover Fredericksburg and the I-95 corridor?",
    answer:
      "Yes. Fredericksburg is about 58 miles from the Richmond studio, which puts travel around $68 for the round trip after the included 25 miles at $0.75 per mile. Shoot rates are unchanged at $500 half day and $900 full day. Because the drive runs on I-95, call times are planned around traffic rather than mileage, and early calls are often scheduled with overnight travel at $250.",
    facts: [
      { label: "Travel", value: "About $68 round trip from the Richmond studio" },
      { label: "Shoot rates", value: "$500 half day, $900 full day" },
      { label: "Scheduling note", value: "I-95 traffic, not distance, sets the call time" },
      { label: "Strong fit", value: "Downtown retail, home services, medical, breweries, venues" },
    ],
    sections: [
      {
        heading: "A market split between two orbits",
        body:
          "Fredericksburg sells to two different customers: people who live and work locally, and people who commute to Northern Virginia or DC and are home only at the edges of the day. That affects content more than it affects production — the second group researches at night on a phone, which puts the weight on current photography, short vertical video, and a profile that answers questions without a phone call.",
      },
      {
        heading: "What gets produced here",
        body:
          "Historic downtown, sprawling suburban counties, and the service businesses that span both.",
        bullets: [
          "Downtown retail, restaurants, and breweries — vertical content and current map photography",
          "Home services and remodeling across Stafford and Spotsylvania — completion-day job-site packages",
          "Medical, dental, and veterinary practices — provider introductions and patient-trust films",
          "Venues and event spaces selling into both the local and the Northern Virginia market",
        ],
      },
      {
        heading: "Traffic is a production variable",
        body:
          "On I-95 the difference between a 7am and a 9am departure can be an hour and a half, which is why call times here get set from traffic patterns rather than mileage. For an early call or a late wrap, overnight travel at $250 is usually cheaper than the risk of a crew arriving late to a window that cannot move.",
      },
    ],
    deliverables: [
      { name: "Shoot day", detail: "Half or full day with travel and call time planned around the corridor." },
      { name: "Local content batch", detail: "Vertical pieces, stills, and an owner introduction from one visit." },
      { name: "Job-site package", detail: "Before-and-after film, aerials, and a homeowner testimonial." },
      { name: "Map and profile photography", detail: "Current images for the local search results that drive calls." },
    ],
    rateIds: ["videohalf", "videofull", "overnight", "testimonial", "lifestylephoto", "drone"],
    relatedWork: ["ll-flooring", "visit-tappahannock"],
    relatedPages: ["richmond-va", "northern-virginia", "charlottesville-va", "chesterfield-va", "social-media-video"],
    industries: ["contractors", "restaurants", "medical"],
    articles: ["contractor-video-marketing", "restaurant-video-marketing"],
    faqs: [
      {
        q: "What does travel to Fredericksburg cost?",
        a: "About $68 for the round trip — roughly 116 miles, with the first 25 included and the rest at $0.75 per mile. Overnight at $250 is sometimes the better call for an early start.",
      },
      {
        q: "Can you be on site early in the morning?",
        a: "Yes, and for anything before about 9am we will usually recommend overnight travel rather than fighting I-95. It costs $250 and removes the one variable neither of us controls.",
      },
      {
        q: "Do you shoot in Stafford and Spotsylvania too?",
        a: "Yes, they are part of the same trip. Travel is charged once, so scheduling two or three nearby locations on one visit is the efficient way to use the drive.",
      },
    ],
  },

  {
    slug: "virginia-beach-va",
    kind: "location",
    title: "Video Production in Virginia Beach, VA",
    description:
      "Video and photography in Virginia Beach — oceanfront hospitality, Town Center business, military-adjacent companies, and event coverage. Travel about $139, with NAS Oceana airspace to plan around.",
    eyebrow: "Service Areas",
    h1: "Video production in Virginia Beach",
    lede:
      "Oceanfront hospitality, Town Center business, and the companies serving a military community — with real airspace constraints worth knowing before you plan a drone shot.",
    place: "Virginia Beach",
    region: "Virginia Beach, Virginia",
    priceFrom: "from $500",
    question: "Do you travel to Virginia Beach for shoots?",
    answer:
      "Yes. Virginia Beach is about 105 miles from the Richmond studio, so travel for the round trip is about $139 after the included 25 miles at $0.75 per mile, and multi-day work adds overnight at $250 per night. Shoot rates are unchanged. Drone flight near the oceanfront has to account for NAS Oceana's airspace, which means authorization requested in advance and some positions that will not be approved.",
    facts: [
      { label: "Travel", value: "About $139 round trip from the Richmond studio" },
      { label: "Overnight", value: "$250 per night — usually the right call for a two-day shoot" },
      { label: "Airspace", value: "NAS Oceana and local airfields require advance authorization" },
      { label: "Strong fit", value: "Hospitality, tourism, hotels, restaurants, events, military-adjacent business" },
    ],
    sections: [
      {
        heading: "Shooting a coastline is a logistics exercise",
        body:
          "Oceanfront work is governed by things you cannot negotiate with: tide, wind, salt, crowds, and the fact that the good light at the beach is sunrise, not sunset, because the water faces east. A beach shoot that is scheduled for 6am and lit by the sun coming up over the water is a different product from one scheduled at 4pm for convenience.",
      },
      {
        heading: "What the market books",
        body:
          "A tourism economy layered over a large military and defense community.",
        bullets: [
          "Hotels and resorts — room, amenity, and destination content for booking decisions",
          "Restaurants and oceanfront hospitality — seasonal content captured before the season starts",
          "Town Center professional services — corporate, recruiting, and executive messaging",
          "Conferences and events at the Convention Center, covered from $450",
        ],
      },
      {
        heading: "Drone near a master jet base",
        body:
          "NAS Oceana is an active naval air station in the middle of the city, and the airspace reflects that. Aerial work is possible in parts of Virginia Beach with authorization requested ahead of the shoot, and genuinely impossible in others. The honest version of this answer is given at scouting rather than after a wasted trip, and where flight is off the table we plan an elevated ground alternative.",
      },
    ],
    deliverables: [
      { name: "Multi-day production", detail: "Two-day schedule with overnight, which makes the travel economics work." },
      { name: "Sunrise exteriors", detail: "Oceanfront shooting at the hour the light actually works." },
      { name: "Hospitality media", detail: "Room, amenity, dining, and destination content from one visit." },
      { name: "Aerials where approved", detail: "Authorization requested in advance, with a ground alternative planned." },
    ],
    rateIds: ["videofull", "overnight", "lifestylephoto", "evtstory", "drone", "colorgrade"],
    relatedWork: ["visit-tappahannock", "essential-elements", "1md-nutrition"],
    relatedPages: ["hampton-roads", "norfolk-va", "williamsburg-va", "venue-managers", "restaurant-owners"],
    industries: ["restaurants", "real-estate", "gyms"],
    articles: ["restaurant-video-marketing", "drone-video-what-to-know"],
    faqs: [
      {
        q: "What does a Virginia Beach shoot cost including travel?",
        a: "A full day at $900 plus about $139 of travel, with overnight at $250 if the schedule needs an early call or a second day. Because travel is charged once per trip, a two-day booking is substantially better value than two separate visits.",
      },
      {
        q: "Can you fly a drone at the oceanfront?",
        a: "Sometimes, with authorization requested in advance — NAS Oceana's airspace covers a large part of the city and some positions will not be approved. We check the specific location at scouting and plan accordingly.",
      },
      {
        q: "When is the best time to shoot the beach?",
        a: "Sunrise. The water faces east, so the light that makes oceanfront footage look like a travel campaign happens at 6am, before the crowds. Afternoon beach footage is flat and busy.",
      },
    ],
  },

  {
    slug: "norfolk-va",
    kind: "location",
    title: "Video Production in Norfolk, VA",
    description:
      "Video and photography in Norfolk — downtown and NEON district business, maritime and port industry, ODU, healthcare systems, and event coverage. Travel about $121 from Richmond.",
    eyebrow: "Service Areas",
    h1: "Video production in Norfolk",
    lede:
      "Downtown corporate, the NEON arts district, port and maritime industry, and the healthcare systems that employ much of the city — ninety miles out, travel about one hundred twenty dollars.",
    place: "Norfolk",
    region: "Norfolk, Virginia",
    priceFrom: "from $500",
    question: "Do you shoot in Norfolk?",
    answer:
      "Yes. Norfolk is about 93 miles from the Richmond studio, putting travel for the round trip at roughly $121 after the included 25 miles at $0.75 per mile. Shoot rates are unchanged at $500 half day and $900 full day, with overnight at $250 for multi-day work. Drone flight near Naval Station Norfolk and the airport requires authorization and in places is not permitted at all.",
    facts: [
      { label: "Travel", value: "About $121 round trip from the Richmond studio" },
      { label: "Shoot rates", value: "$500 half day, $900 full day, overnight $250" },
      { label: "Airspace", value: "Naval Station Norfolk and Norfolk International require advance planning" },
      { label: "Strong fit", value: "Corporate, maritime and logistics, healthcare, higher education, nonprofits" },
    ],
    sections: [
      {
        heading: "An industrial port and a downtown, in the same frame",
        body:
          "Norfolk gives you cranes, container ships, and shipyards alongside a compact downtown and the brick-and-mural texture of the NEON district. That is an unusually wide visual range within a few miles, and it means a single day can produce industrial scale, urban exteriors, and interview locations without long moves between them.",
      },
      {
        heading: "What gets produced here",
        body:
          "Logistics, healthcare, education, and a nonprofit sector tied to the military community.",
        bullets: [
          "Port, maritime, and logistics operations — process and scale footage for recruiting and sales",
          "Healthcare systems — provider introductions, patient stories, and internal communications",
          "Higher education — admissions content, campus b-roll, and event capture",
          "Downtown professional services and the NEON district's creative businesses",
        ],
      },
      {
        heading: "Security-sensitive sites",
        body:
          "A lot of Norfolk's economy touches defense, and filming near naval facilities carries restrictions that are not negotiable. The practical approach is to ask early: establish what can be in frame, get written permission where a site requires it, and plan the aerial question specifically, because much of the airspace around the naval station and the airport is either controlled or closed.",
      },
    ],
    deliverables: [
      { name: "Multi-location day", detail: "Industrial, urban, and interview locations in one schedule." },
      { name: "Operations film", detail: "Process and scale footage for recruiting, sales, and investor use." },
      { name: "Interview set", detail: "Pre-lit room, two cameras, clean audio away from the floor noise." },
      { name: "Clearance record", detail: "Written permissions and filming restrictions documented with the project." },
    ],
    rateIds: ["videofull", "overnight", "interview", "audio", "advedit", "captions"],
    relatedWork: ["dominion-energy", "exxonmobil", "anthem"],
    relatedPages: ["hampton-roads", "virginia-beach-va", "richmond-va", "corporate-video", "recruitment-videos"],
    industries: ["medical", "contractors"],
    articles: ["internal-communications-video-guide", "video-production-process-explained"],
    faqs: [
      {
        q: "Can you film near the naval station?",
        a: "Near, with care; on the installation, only with official permission arranged through the facility. Restrictions on what can be in frame are real, and we establish them before the shoot rather than during it.",
      },
      {
        q: "What does travel to Norfolk cost?",
        a: "About $121 for the round trip — roughly 186 miles, with the first 25 included and the rest at $0.75 per mile. Overnight is $250 and usually worth it for a two-day schedule.",
      },
      {
        q: "Can you cover an event and shoot corporate content on the same trip?",
        a: "Yes, and it is the efficient way to use the drive. Travel is charged once per trip, so stacking an event, an interview block, and b-roll across two days splits the cost across several deliverables.",
      },
    ],
  },

  {
    slug: "hampton-roads",
    kind: "location",
    title: "Video Production in Hampton Roads, VA",
    description:
      "Video and photography across Hampton Roads — Norfolk, Virginia Beach, Chesapeake, Newport News, Hampton, Portsmouth, and Suffolk. Multi-day scheduling that spreads travel across the region.",
    eyebrow: "Service Areas",
    h1: "Video production across Hampton Roads",
    lede:
      "Seven cities, one trip — Norfolk to Newport News scheduled as a block, so the travel is paid once and the week produces a region's worth of content.",
    place: "Hampton Roads",
    region: "Hampton Roads, Virginia",
    priceFrom: "from $900/day",
    question: "Do you cover the whole Hampton Roads region?",
    answer:
      "Yes — Norfolk, Virginia Beach, Chesapeake, Portsmouth, Suffolk, Newport News, and Hampton. From the Richmond studio the region is 90 to 110 miles out, so travel runs roughly $120 to $140 per trip plus $250 per overnight. The efficient pattern is a multi-day block covering several cities or several clients on one visit, since travel is charged once per trip rather than per location.",
    facts: [
      { label: "Travel", value: "$120–$140 per trip, plus $250 per overnight" },
      { label: "Best booking", value: "Two to three day block covering multiple locations" },
      { label: "Airspace", value: "Naval air, Oceana, and two international airports — all need advance planning" },
      { label: "Strong fit", value: "Defense and shipbuilding, port and logistics, healthcare, hospitality, higher ed" },
    ],
    sections: [
      {
        heading: "One region, seven cities, one travel charge",
        body:
          "Hampton Roads is the clearest case for block scheduling. A single visit can cover a Norfolk interview block, a Newport News facility, a Virginia Beach oceanfront sunrise, and a Chesapeake job site — four deliverable sets sharing one travel line and one overnight. Booked separately, each would carry its own trip, which is the most avoidable cost in regional production.",
      },
      {
        heading: "What the region produces",
        body:
          "An economy built on defense, water, and health care, with a tourism layer on the coast.",
        bullets: [
          "Shipbuilding, defense, and logistics — scale and process footage for recruiting and sales",
          "Healthcare systems across all seven cities — provider, patient, and internal content",
          "Hospitality and tourism on the coast — destination and venue media",
          "Higher education and workforce programs — admissions, enrollment, and student stories",
        ],
      },
      {
        heading: "Planning around tunnels, bridges, and airspace",
        body:
          "Moving between the southside and the peninsula means a tunnel or a bridge, and the schedule has to respect that rather than assume twenty minutes. Airspace is similarly real: naval air, NAS Oceana, Norfolk International, and Newport News all shape where a drone can fly. Both are planning problems, solved at scouting, and both are why a regional block is scheduled by geography rather than by client convenience.",
      },
    ],
    deliverables: [
      { name: "Multi-day block", detail: "Two to three days covering several cities on one travel charge." },
      { name: "Per-location deliverables", detail: "Each site gets its own finished set, scheduled in one plan." },
      { name: "Regional b-roll library", detail: "Shared footage of the water, port, bridges, and skylines." },
      { name: "Aerial plan", detail: "Airspace checked per location in advance, with ground alternatives where needed." },
    ],
    rateIds: ["videofull", "overnight", "secondcam", "drone", "advedit", "archive"],
    relatedWork: ["dominion-energy", "exxonmobil", "visit-tappahannock"],
    relatedPages: ["norfolk-va", "virginia-beach-va", "williamsburg-va", "richmond-va", "corporate-video"],
    industries: ["medical", "contractors", "restaurants"],
    articles: ["video-production-process-explained", "drone-video-what-to-know"],
    faqs: [
      {
        q: "Can you shoot in several Hampton Roads cities on one trip?",
        a: "Yes, and you should. Travel is charged once per trip, so a two or three day block covering Norfolk, Virginia Beach, and the peninsula costs far less than three separate visits for the same deliverables.",
      },
      {
        q: "How do you schedule around the tunnels?",
        a: "By geography, not by client preference. Southside work gets grouped, peninsula work gets grouped, and the crossing happens once a day at a time chosen for traffic rather than convenience.",
      },
      {
        q: "Is drone work possible across the region?",
        a: "In many places with advance authorization, and not at all in others — naval air, NAS Oceana, and two international airports all constrain the airspace. We check per location at scouting and plan alternatives where flight is not approved.",
      },
    ],
  },

  {
    slug: "northern-virginia",
    kind: "location",
    title: "Video Production in Northern Virginia",
    description:
      "Video production in Northern Virginia — Tysons, Reston, Arlington, Alexandria, and Fairfax. Corporate, association, government-contractor, and tech content, with DC-area airspace restrictions explained.",
    eyebrow: "Service Areas",
    h1: "Video production in Northern Virginia",
    lede:
      "Tysons and Reston corporate, Arlington and Alexandria associations, and the contractor and tech economy around them — with the one constraint nobody mentions until it is too late: the airspace.",
    place: "Northern Virginia",
    region: "Northern Virginia",
    priceFrom: "from $900/day",
    question: "Can you fly a drone in Northern Virginia?",
    answer:
      "Mostly no, close to DC. Washington National Airport anchors a Special Flight Rules Area covering a 30-mile radius around the capital, and drone flight within the inner 15-nautical-mile ring needs an FAA and TSA waiver, so it is effectively off the table — which includes Arlington, Alexandria, and much of Fairfax County. Beyond that ring, flight is possible with normal airspace authorization. We confirm per address at scouting and plan elevated ground alternatives where flight is off the table.",
    facts: [
      { label: "Travel", value: "About $142 round trip from the Richmond studio, plus $250 overnight" },
      { label: "Shoot rates", value: "$500 half day, $900 full day, second camera $500" },
      { label: "Drone", value: "Needs an FAA and TSA waiver inside the inner ring around DC" },
      { label: "Strong fit", value: "Associations, government contractors, SaaS, law firms, healthcare" },
    ],
    sections: [
      {
        heading: "An association and contractor economy",
        body:
          "Northern Virginia's buyers are unusually process-heavy: associations with boards and member committees, government contractors with compliance and security requirements, and enterprise software companies with brand and legal review. The production is straightforward; what matters is working inside those approval chains without the schedule collapsing — which is the same discipline that enterprise work for ExxonMobil, Anthem, and Dominion Energy required.",
      },
      {
        heading: "What the region books",
        body:
          "Mostly corporate, mostly recurring, and mostly judged on reliability rather than on reel.",
        bullets: [
          "Association annual meetings, member stories, and advocacy content",
          "Government contractor recruiting and capability videos, with cleared-site restrictions",
          "SaaS and tech product video, case studies, and conference content",
          "Executive messaging and internal communications for distributed workforces",
        ],
      },
      {
        heading: "The airspace, in detail",
        body:
          "This is the single most common surprise on a Northern Virginia shoot. The Special Flight Rules Area around Washington extends 30 miles, and inside the inner 15-nautical-mile ring unmanned flight is not permitted without an FAA and TSA waiver. Arlington, Alexandria, and much of Fairfax sit inside it. Further out — Loudoun, western Prince William — flight is generally possible with authorization. Asking at scouting rather than on the day is the whole difference.",
      },
    ],
    deliverables: [
      { name: "Multi-day production", detail: "Blocked schedule so one trip covers several locations or clients." },
      { name: "Executive and interview set", detail: "Pre-lit rooms, two cameras, clean audio, teleprompter where needed." },
      { name: "Review-room delivery", detail: "Timestamped comments and recorded approvals for committee review." },
      { name: "Airspace assessment", detail: "Per-address flight feasibility with a ground alternative planned." },
    ],
    rateIds: ["videofull", "overnight", "secondcam", "teleprompter", "captions", "livestream"],
    relatedWork: ["exxonmobil", "anthem", "vpap"],
    relatedPages: ["washington-dc", "fredericksburg-va", "richmond-va", "corporate-communications", "saas-marketers"],
    industries: ["saas", "medical"],
    articles: ["internal-communications-video-guide", "drone-video-what-to-know"],
    faqs: [
      {
        q: "What does travel to Northern Virginia cost?",
        a: "About $142 for the round trip, roughly 215 miles with the first 25 included and the rest at $0.75 per mile. Overnight at $250 is usually the right call, because a same-day drive plus a full shoot day in that traffic is not a good plan.",
      },
      {
        q: "Can you film at a secure or cleared facility?",
        a: "With the facility's permission and process. Tell us the requirements at booking — escort rules, device restrictions, what cannot be in frame — and we will plan the shot list and the kit around them.",
      },
      {
        q: "Is a drone really off the table in Arlington and Alexandria?",
        a: "Inside the inner ring of the DC Special Flight Rules Area, yes. That covers Arlington, Alexandria, and much of Fairfax. Outside it, flight is possible with authorization. We confirm the specific address rather than generalizing.",
      },
    ],
  },

  /* The figures for permits, insurance and airspace on this page were read
     from the agencies' own pages on 2026-12-23: D.C. Code § 2-1204.11d and
     entertainment.dc.gov (fees, $1M certificate), 54 U.S.C. 100905 and
     nps.gov/nama (Park Service), faa.gov (drones). The statute and the
     National Mall's page do not fully agree on small crews, and the copy says
     so on purpose. Re-check all four when revising. The example budgets add up
     from modules/pricing/data.ts. */
  {
    slug: "washington-dc",
    kind: "location",
    title: "Video Production Company Serving Washington, DC",
    description:
      "Washington, DC video production with published prices: $500 half day, $900 full day, about $143 travel. Corporate, association, nonprofit and event video, with DC permits handled.",
    eyebrow: "Service Areas",
    h1: "Washington, DC video production with the prices on the page",
    lede:
      "Corporate, association, nonprofit and event video for DC organizations. We are based in Richmond, about two hours south, and we would rather tell you that and the travel cost now than on the invoice.",
    ctaLabel: "Get a DC Quote",
    place: "Washington, DC",
    region: "Washington, District of Columbia",
    priceFrom: "from $500",
    question: "How much does video production cost in Washington, DC?",
    answer:
      "With Gray Content Studio, a DC shoot costs $500 for a half day or $900 for a full day, plus about $143 in travel from Richmond. A single edited interview video typically totals around $1,750, and a two-camera corporate shoot with editing around $3,400. Filming in public space can add a city permit, set by DC law at $30 per production plus $150 per day per location.",
    facts: [
      { label: "Shoot rates", value: "$500 half day, $900 full day, second camera $500" },
      { label: "Travel", value: "About $143 round trip; overnight stay $250 when a schedule needs one" },
      { label: "Event coverage", value: "$450, $850 or $1,400 for 2, 4 or 6 hours, plus travel" },
      { label: "City film permit", value: "$30 application plus $150 per day per location in public space" },
      { label: "Permit coordination", value: "$150 per permit, on top of the agency's own fee" },
      { label: "Drone", value: "Not allowed in the city without an FAA and TSA waiver" },
    ],
    sections: [
      {
        heading: "What a DC project costs, start to finish",
        body:
          "Plenty of production companies want a call before they give a number. These are three common projects built from our public rate card, with travel included, so you can check a budget before you talk to anyone.",
        bullets: [
          "One interview, edited: half day, lighting, audio, 6 hours of advanced editing and travel comes to $1,743",
          "Corporate video: full day, second camera, lighting, audio, 10 hours of advanced editing, one overnight and travel comes to $3,393",
          "Evening gala or reception: six hours of photo and video coverage, one overnight and travel comes to $1,793",
          "Editing only, from footage you already have: $75 to $125 per hour, with no travel at all",
        ],
      },
      {
        heading: "Corporate video production in DC",
        body:
          "Headquarters and government-affairs offices here need executive messages, internal updates, recruiting films and stakeholder pieces that several people will review. We work to brand guidelines and staged approvals, the way we have for ExxonMobil, Anthem and Dominion Energy. Interviews are lit and tested before your executive walks in, because the person on camera usually has thirty minutes and a car waiting.",
      },
      {
        heading: "Associations, nonprofits and advocacy",
        body:
          "Much of the city's video exists to move a member, a donor or a legislator. That calls for real people, careful wording and speed when a vote is moved up. Our related work includes a brand video and app showcase for the Virginia Public Access Project, the edit of Zohran Mamdani's acceptance speech, and weekly content for Michael Blake's congressional campaign.",
        bullets: [
          "Member and beneficiary stories, with consent settled before filming",
          "Issue explainers with the bill number and call to action kept editable",
          "Annual meetings, with interviews filmed while members are in town",
          "Same-day edits at a 50% rush when the news will not wait",
        ],
      },
      {
        heading: "Filming permits in DC: three landlords, three answers",
        body:
          "Who controls the ground decides which permission you need, and a single block can change hands. Allow a few weeks if a shoot depends on public space.",
        bullets: [
          "City streets, sidewalks and city parks: a film permit from the Office of Cable Television, Film, Music and Entertainment, with a certificate showing $1 million liability per occurrence",
          "The National Mall and memorials: National Park Service land. Federal law now exempts some crews of fewer than six using handheld gear, but the Mall's own permit page still asks for one, so we confirm in writing first",
          "Capitol grounds, congressional offices and federal buildings: permission from the office in charge of that building",
          "Your own office or a hotel: the owner or venue, which is by far the quickest route",
        ],
      },
      {
        heading: "Drone shots, and what to use in their place",
        body:
          "The FAA treats the airspace around Washington as national defense airspace. Close to the city, a drone flight needs both an FAA and TSA waiver and a reason that justifies one, so we do not build a schedule around getting it. A rooftop with building permission, a high office window, licensed aerial footage or a gimbal shot at street level will usually do the same job in the edit.",
      },
      {
        heading: "When to hire a DC-based crew, and when to hire us",
        body:
          "If you need a camera on site in an hour, or a different small shoot every few days, hire someone in the District. We make sense when the shoot can be scheduled, when you want filming and editing from one team, or when a full day can be packed with several videos. Travel is a fixed $143 or so, which matters much less across four videos than across one.",
      },
    ],
    deliverables: [
      { name: "Corporate and executive video", detail: "Lit interviews with b-roll, captioned, in web, internal and social versions." },
      { name: "Association and advocacy films", detail: "Member stories and issue explainers, with graphics you can revise later." },
      { name: "Event and conference coverage", detail: "Edited photos, a recap video and clips, with same-day selects for $200." },
      { name: "Statement and press video", detail: "A finished statement, soundbites, transcript and social cuts." },
      { name: "Permit and access plan", detail: "Who controls each location, what they need, and a fallback if they say no." },
      { name: "Remote editing", detail: "Send footage from any DC shoot and review the cut online." },
    ],
    steps: [
      { name: "Send the basics", text: "Date, address, who is on camera and where the video will be used. You get a personal reply within one business day." },
      { name: "Get an itemized quote", text: "Shoot, crew, editing, travel and permits on separate lines, from the same rate card you can see on this site." },
      { name: "Clear the location", text: "Building access, certificates of insurance and any permits are arranged before the date is final." },
      { name: "Film", text: "We arrive early to set up. For an early call in DC we recommend staying the night before, at $250." },
      { name: "Review online", text: "Everyone comments in one place with timestamps. One revision round is included." },
      { name: "Receive every version", text: "The main video, shorter cuts and captions, sized for wherever they will run." },
    ],
    rateIds: [
      "videohalf",
      "videofull",
      "secondcam",
      "lighting",
      "audio",
      "advedit",
      "evtspotlight",
      "permit",
      "overnight",
    ],
    relatedWork: ["vpap", "zohran-mamdani", "anthem"],
    relatedPages: [
      "corporate-video",
      "associations",
      "nonprofit-directors",
      "event-coordinators",
      "political-campaigns",
      "pr-firms",
      "northern-virginia",
    ],
    industries: ["medical", "saas"],
    articles: [
      "video-production-process-explained",
      "how-to-compare-video-production-quotes",
      "conference-video-coverage-guide",
      "nonprofit-video-fundraising",
    ],
    faqs: [
      {
        q: "Is your video production company based in Washington, DC?",
        a: "No. Our studio is at 815 Porter Street in Richmond, Virginia, about two hours south. We travel to DC for scheduled shoots at roughly $143 round trip, and edit remotely for DC clients at no travel cost.",
      },
      {
        q: "Do you need a permit to film in Washington, DC?",
        a: "In public space, generally yes. The city's film office issues permits for streets and sidewalks, at $30 per production plus $150 per day per location under the DC Code, and requires a certificate of insurance. Private offices and hotels need only the owner's permission.",
      },
      {
        q: "Can you film on the National Mall?",
        a: "Yes, with planning. The Mall is National Park Service land and some areas, such as inside parts of the memorials, are off limits to filming. A 2025 federal law exempts certain crews of fewer than six from permits, but the park's page still asks for one, so we get the answer in writing first.",
      },
      {
        q: "Can you get an aerial shot of the Capitol or the Mall?",
        a: "Not realistically by drone. Flying there takes an FAA and TSA waiver with a strong justification. We plan a rooftop or high window with building permission, or license existing aerial footage, and decide which before the shoot.",
      },
      {
        q: "How far ahead should we book a DC shoot?",
        a: "Two to three weeks is comfortable for an office or hotel. Allow more when a permit, a federal building or a well-known landmark is involved, because those timelines belong to the agency and not to us.",
      },
      {
        q: "Can you cover a DC press conference and deliver the same day?",
        a: "Yes, if access is arranged beforehand and our schedule allows. Same-day delivery adds 50% to the project. Tell us which outlets or platforms will use the files so that they are exported correctly the first time.",
      },
    ],
  },
];
