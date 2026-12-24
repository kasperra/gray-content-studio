import type { LandingPage } from "../landing";

/* ============================================================
   AUDIENCE MONEY PAGES, SECOND SET — /for/<slug>

   Buyers with a real presence in Central Virginia whose purchase is
   shaped by a rule, a gatekeeper or a season that a general page
   cannot address: bar advertising rules, plant safety, legislative
   calendars, student releases, resident consent, the SEC marketing
   rule, build schedules, harvest.

   Same rules as audiences.ts. Two extra ones:
   - Do not imply past clients in a sector. The case studies linked
     here are for comparable work and the copy says so where it matters.
   - Regulatory lines describe what to route to the client's own
     compliance reviewer. They are not legal advice and must not
     drift into sounding like it.
   ============================================================ */

export const LOCAL_AUDIENCE_PAGES: LandingPage[] = [
  {
    slug: "law-firms",
    kind: "audience",
    title: "Law Firm Video & Attorney Headshots",
    description:
      "Attorney profile videos, firm films and matching headshots for Virginia law firms. Published rates from $100 per headshot and $250 per testimonial, planned around partner time and ethics review.",
    eyebrow: "Who We Work With",
    h1: "Video for law firms that partners will sit for",
    lede:
      "A prospective client is choosing a person, often on a bad day. We film attorneys answering the questions those clients actually ask, in a schedule measured in minutes per partner.",
    priceFrom: "from $500",
    question: "What videos should a law firm have on its website?",
    answer:
      "Start with attorney profile videos of 60 to 90 seconds, then short answers to the questions clients ask at intake, then one firm film for the homepage. A half-day shoot is $500 and a full day $900, with headshots at $100 per person in the same visit. Editing is quoted separately by the hour. Every script and cut should go through the firm's own advertising review.",
    facts: [
      { label: "Shoot rates", value: "$500 half day, $900 full day" },
      { label: "Attorney headshots", value: "$100 per person, matched across the firm" },
      { label: "Teleprompter", value: "$125 per shoot, for scripted statements" },
      { label: "Partner time", value: "Plan on 20 to 30 minutes each, scheduled back to back" },
    ],
    sections: [
      {
        heading: "Why the attorney bio page matters most",
        body:
          "Referred clients still look you up, and they land on a biography listing schools and admissions. That page confirms credentials without answering what the client is wondering, which is what it would be like to sit across a desk from you. A short profile video answers it directly, and it works for the referral who has three names on a list.",
      },
      {
        heading: "Built for advertising review",
        body:
          "Virginia's Rule 7.1 prohibits false or misleading communications about a lawyer's services, and firms read it with different degrees of caution. We build the review into the schedule instead of discovering it at the end.",
        bullets: [
          "Scripts or talking points sent to your reviewer before the shoot",
          "Case results and client testimonials flagged early, since they need the most care",
          "Disclaimers designed into the frame at a readable size",
          "A rough cut for ethics review before color, sound and graphics are finished",
        ],
      },
      {
        heading: "How a shoot day runs at a firm",
        body:
          "We light one conference room and leave it set. Attorneys rotate through for a few minutes of interview, then step to a second position for a headshot. Nobody has to memorize anything, and somebody called into a hearing can swap slots without collapsing the day. Client files, whiteboards and screens are cleared from frame before the camera is on.",
      },
      {
        heading: "What to film once the profiles are done",
        body:
          "Ask whoever answers the phone for the ten questions they hear every week: what a consultation costs, how long a matter takes, what to bring. One short answer per question gives each practice-area page something useful, and it saves your intake staff from repeating it.",
      },
    ],
    deliverables: [
      { name: "Attorney profile videos", detail: "60 to 90 seconds each, captioned, sized for the bio page and LinkedIn." },
      { name: "Matched headshots", detail: "One lighting setup recorded so later hires can be matched to it." },
      { name: "Intake answer clips", detail: "Short single-question videos for practice-area pages." },
      { name: "Review cut", detail: "A captioned draft for your ethics reviewer before finishing work begins." },
    ],
    rateIds: ["videohalf", "videofull", "headshots", "teleprompter", "lighting", "basicedit"],
    relatedWork: ["anthem", "vpap"],
    relatedPages: ["headshots", "corporate-video", "financial-firms", "richmond-va"],
    articles: ["headshot-session-guide", "how-to-prepare-for-a-video-shoot"],
    faqs: [
      {
        q: "Can attorneys be filmed without a script?",
        a: "Yes, and most come across better that way. We ask questions from off camera and cut the answers together. A teleprompter is available at $125 for a statement whose exact wording has been approved in advance.",
      },
      {
        q: "Can a law firm use client testimonials in video?",
        a: "That is a question for your ethics reviewer, because the answer depends on what is said and how it is presented. We can film testimonials with written consent and any disclaimer your reviewer requires, and we suggest settling the wording before the client is booked.",
      },
      {
        q: "How many attorneys can you film in one day?",
        a: "Eight to twelve is realistic for a short profile and a headshot each, provided the room stays lit and people arrive on schedule. A larger firm is usually better served by two days than by shortening every interview.",
      },
    ],
  },

  {
    slug: "manufacturers",
    kind: "audience",
    title: "Video Production for Manufacturers",
    description:
      "Plant tours, process films, recruiting video and safety training for Virginia manufacturers. Filmed around production, with escorts, PPE and proprietary-process review planned before the day.",
    eyebrow: "Who We Work With",
    h1: "Show the plant to people who cannot visit",
    lede:
      "Buyers, recruits and auditors all want to see the floor. A well-planned shoot day gives you the plant tour, the recruiting video and a stills library without stopping the line.",
    priceFrom: "from $900",
    question: "How much does a manufacturing plant video cost?",
    answer:
      "Plan on a $900 full shoot day, plus $200 for lighting and $150 for professional audio, with editing at $75 to $125 per hour. A two to three minute plant film typically lands between $2,000 and $4,000 depending on graphics and how many areas are filmed. Adding a photographer to the same day is $600, which is far cheaper than arranging a second visit.",
    facts: [
      { label: "Full shoot day", value: "$900, up to 8 hours on the floor" },
      { label: "Second camera", value: "$500 per day, useful for a process that runs once" },
      { label: "Photographer add-on", value: "$600 per day alongside the video crew" },
      { label: "Exterior aerials", value: "$300, subject to airspace and site approval" },
    ],
    sections: [
      {
        heading: "Three audiences, one day on the floor",
        body:
          "The same footage serves people who want very different things. Planning for all of them before the shoot is what turns a single plant film into a year of usable material.",
        bullets: [
          "Buyers and engineers want capability: tolerances, capacity, inspection, the machines themselves",
          "Recruits want to know who they would work beside and what the shift looks like",
          "Customers' quality teams want evidence that the process is controlled",
          "Trade-show visitors want something that makes sense on a loop with no sound",
        ],
      },
      {
        heading: "Safety and access are settled first",
        body:
          "Before the date is confirmed we ask for your visitor requirements: PPE, induction, escort rules, areas where electronics are restricted, and insurance limits. The shot list is walked with your floor lead, who knows which cell is running on the day and where a tripod would be in a forklift route.",
      },
      {
        heading: "Protecting what should not be on camera",
        body:
          "Customer part numbers, control screens, drawings and proprietary fixtures appear in the background of ordinary shots. We agree a no-film list in advance, and your engineering lead sees a rough cut specifically to check for them. That review happens before anything leaves the private review link.",
      },
      {
        heading: "Making a loud room usable",
        body:
          "Interviews on a running floor usually sound terrible. We record people in a quieter space, then film them at work and lay the interview over it. Natural machine sound is recorded separately and mixed low, so the plant still sounds like a plant and the person can be understood.",
      },
    ],
    deliverables: [
      { name: "Plant or capability film", detail: "Two to three minutes for the website, sales meetings and RFQ responses." },
      { name: "Silent trade-show loop", detail: "Captioned and paced to work without audio in a busy hall." },
      { name: "Recruiting cut", detail: "Built from the same day, led by employees and the work itself." },
      { name: "Process b-roll library", detail: "Labeled clips by area so marketing can reuse them later." },
    ],
    rateIds: ["videofull", "secondcam", "photoaddon", "lighting", "audio", "drone"],
    relatedWork: ["exxonmobil", "dominion-energy"],
    relatedPages: ["corporate-video", "training-videos", "recruitment-videos", "petersburg-va", "chesterfield-va"],
    industries: ["contractors"],
    articles: ["how-to-write-a-video-production-brief", "videographer-day-rate-explained"],
    faqs: [
      {
        q: "Do we have to stop production for filming?",
        a: "Rarely. We work with a small crew and film cells as they run. The exceptions are a shot that needs a camera inside a guarded area or a machine cycled on cue, and those are agreed with your floor lead ahead of time.",
      },
      {
        q: "Can the same shoot produce safety training?",
        a: "Yes, if it is planned for. Training needs correct procedure filmed step by step, which is slower than capturing general footage. Have the approved procedure in hand and a subject expert on set, and allow a separate block of the day.",
      },
      {
        q: "Can you film a process that only happens once?",
        a: "Yes. A second camera operator is $500 for the day and worth it for an installation, a pour or a first article, because there is no second take. We walk the sequence beforehand so both positions are chosen on purpose.",
      },
    ],
  },

  {
    slug: "associations",
    kind: "audience",
    title: "Video for Trade & Professional Associations",
    description:
      "Conference coverage, member stories and advocacy video for Virginia trade and professional associations. Event packages from $450, with clips planned around session, renewal and conference dates.",
    eyebrow: "Who We Work With",
    h1: "Give members a reason to renew that they can see",
    lede:
      "The annual conference, the General Assembly session and the renewal notice all land on fixed dates. We plan production backwards from them.",
    priceFrom: "from $450",
    question: "What video should a trade association produce?",
    answer:
      "Prioritize three things: member stories that show what membership did for a real business, short policy explainers timed to the legislative session, and conference coverage that sells next year's registration. Event coverage runs $450 for two hours, $850 for four and $1,400 for six. Filming member interviews during the conference is the most economical option, because the members are already in the building.",
    facts: [
      { label: "Conference coverage", value: "$450, $850 or $1,400 for 2, 4 or 6 hours" },
      { label: "Interview setup", value: "$150 per interview position" },
      { label: "Finished testimonial", value: "$250 per video" },
      { label: "Same-day social selects", value: "$200, while attendees are still posting" },
    ],
    sections: [
      {
        heading: "The conference is your cheapest production day",
        body:
          "Members who would take weeks to schedule are all in one hotel for two days. Put an interview position near registration and book ten-minute slots during breaks. You leave with a year of member stories, along with the recap and sponsor images you were already paying for.",
      },
      {
        heading: "Advocacy video that a member will forward",
        body:
          "Policy explainers fail when they are written for the people who already know the bill. The version that travels is one member describing what a change would do to their business, in under a minute, with the bill number on screen.",
        bullets: [
          "Film member stories before session opens, when owners have time",
          "Keep the opening general so the clip survives an amendment",
          "Leave the bill number and call to action as editable graphics",
          "Deliver square, vertical and widescreen so chapters can post natively",
        ],
      },
      {
        heading: "Working with a board and a small staff",
        body:
          "Association communications teams are often one or two people with a committee behind them. We ask for a single named approver, put every comment in one timestamped review link, and hold the script stage open for committee input, because changes to a script cost little and changes to a finished edit cost real money.",
      },
      {
        heading: "Sponsor proof, handled deliberately",
        body:
          "Exhibitors and sponsors renew when they can see what they received. Send us the sponsor list with its tiers and we photograph signage, booths with people in them, and named sessions as a separate checklist. Your staff can then assemble each sponsor's follow-up in minutes.",
      },
    ],
    deliverables: [
      { name: "Conference recap", detail: "60 to 90 seconds, built to open next year's registration campaign." },
      { name: "Member story series", detail: "Short testimonials filmed on site and released through the year." },
      { name: "Policy explainers", detail: "Under a minute each, with graphics that can be revised as a bill moves." },
      { name: "Sponsor image set", detail: "Sorted by sponsor for renewal conversations." },
    ],
    rateIds: ["evtessentials", "evtstory", "evtspotlight", "interview", "testimonial", "evtsameday"],
    relatedWork: ["vpap", "ccwa"],
    relatedPages: ["washington-dc", "event-coordinators", "livestream-production", "testimonial-videos", "richmond-va"],
    articles: ["conference-video-coverage-guide", "hybrid-event-video-guide"],
    faqs: [
      {
        q: "Can you interview members during our annual conference?",
        a: "Yes, and we recommend it. We need a room or a quiet corner away from the main hall, a sign-up sheet with ten-minute slots, and somebody on staff to walk people over. Eight to twelve interviews in a day is a sensible target.",
      },
      {
        q: "Can we get clips during the legislative session on short notice?",
        a: "Often, yes. Rush delivery adds 30% for 48 hours and 50% for same day. Filming general member footage before session starts helps a great deal, since a fast clip then needs only a new line and new graphics.",
      },
      {
        q: "Can chapters use the footage too?",
        a: "Yes. Tell us at the start and we deliver versions with an open space for a chapter name or logo. That keeps local posts consistent and saves each chapter from cropping its own copy.",
      },
    ],
  },

  {
    slug: "schools-colleges",
    kind: "audience",
    title: "Video for Schools & Colleges",
    description:
      "Enrollment films, program videos, student stories and commencement coverage for Virginia schools and colleges. Planned around the academic calendar, media releases and accessible captions.",
    eyebrow: "Who We Work With",
    h1: "Let prospective students see themselves there",
    lede:
      "Enrollment decisions are made by a student and a family looking for evidence of fit. We film real students in real programs, on a schedule that respects term dates.",
    priceFrom: "from $500",
    question: "What makes an effective college or school enrollment video?",
    answer:
      "One student, one specific story, and enough of the actual classroom to judge the place by. Keep the main film under two minutes and cut separate 30-second versions for each program. A half-day shoot is $500, a full day $900, and a finished student testimonial $250. Film in September, October or April, when campus is full and the light is good.",
    facts: [
      { label: "Student testimonial", value: "$250 per finished video" },
      { label: "Shoot rates", value: "$500 half day, $900 full day" },
      { label: "Captions", value: "$50 per video, extra languages $40 each" },
      { label: "Best filming windows", value: "Early fall and mid spring, during normal classes" },
    ],
    sections: [
      {
        heading: "Specific beats sweeping",
        body:
          "Drone shot, quad, laughing students, slogan: every institution has that film, and swapping the logo would not change it. What a competitor cannot copy is a particular student explaining why they nearly quit and who talked them out of it. Our feature videos for the Community College Workforce Alliance were built on student and program stories for that reason.",
      },
      {
        heading: "Releases and minors",
        body:
          "Permission is the part that derails school shoots, so it is handled first. Your institution's media policy governs, and our plan is built around it.",
        bullets: [
          "Signed releases collected before the day, with a parent or guardian signing for minors",
          "A visible marker for students who must not be filmed, agreed with the teacher",
          "Rooms framed so opted-out students can still take part, off camera",
          "No names, schedules or records on screen unless you have approved them",
        ],
      },
      {
        heading: "One campus day, several programs",
        body:
          "Program directors each want a video and few have the budget alone. Pooling a full day across four or five programs brings the cost of each down sharply. We film one interview and one active class per program, then share campus footage between all of them.",
      },
      {
        heading: "Accessible from the first export",
        body:
          "Public institutions carry accessibility obligations for the video they publish, and retrofitting captions across a library is miserable work. Human-checked captions are $50 per video. Tell us if your standards also call for transcripts or audio description, because description is far easier to plan into the edit than to squeeze in afterward.",
      },
    ],
    deliverables: [
      { name: "Enrollment film", detail: "Under two minutes, for the admissions page and open-house events." },
      { name: "Program videos", detail: "One short cut per program, sharing a common campus library." },
      { name: "Student stories", detail: "Individual testimonials for email, social and counselor outreach." },
      { name: "Caption files", detail: "Checked by a person and supplied separately for your own player." },
    ],
    rateIds: ["testimonial", "videohalf", "videofull", "captions", "subtitles", "eventphoto"],
    relatedWork: ["ccwa", "teddy"],
    relatedPages: ["course-creators", "testimonial-videos", "livestream-production", "charlottesville-va"],
    articles: ["how-to-prepare-for-a-video-shoot", "repurpose-existing-video-footage"],
    faqs: [
      {
        q: "Can you film during regular classes?",
        a: "Yes, with the instructor's agreement and releases in place. A small crew at the edge of the room stops being interesting within about ten minutes, and what follows is much more natural than a staged lesson.",
      },
      {
        q: "Do you cover commencement and athletics?",
        a: "Yes. Event photography is $150 per hour, video coverage $175 per hour, and a livestream setup $500 for families who cannot attend. Commencement dates cluster in May, so reserve early.",
      },
      {
        q: "Can we work through a purchase order?",
        a: "Usually. Send your vendor requirements with the inquiry, including the W-9, insurance limits and any registration steps, and we will confirm what is needed before a filming date is set.",
      },
    ],
  },

  {
    slug: "senior-living",
    kind: "audience",
    title: "Video & Photography for Senior Living",
    description:
      "Community tours, resident stories and staff recruiting video for senior living communities. Resident consent and dignity come first, with photo and video captured in one visit from $500.",
    eyebrow: "Who We Work With",
    h1: "Reassure the daughter searching at eleven at night",
    lede:
      "The first visit to your community is usually made online, by an adult child, under stress. Honest video of ordinary days answers what a brochure cannot.",
    priceFrom: "from $500",
    question: "What should a senior living community video show?",
    answer:
      "Show an ordinary day: residents doing things they chose, staff who know their names, a real meal, and a room that has been lived in. Families are judging warmth and safety. Keep the tour under three minutes and pair it with short staff introductions. A half-day shoot is $500, a full day $900, and a photographer on the same day adds $600.",
    facts: [
      { label: "Half-day shoot", value: "$500, suited to one building or neighborhood" },
      { label: "Photographer add-on", value: "$600, replacing stock images on the same visit" },
      { label: "Finished testimonial", value: "$250 per family or resident story" },
      { label: "Consent", value: "Written release for every recognizable resident" },
    ],
    sections: [
      {
        heading: "Stock photography is costing you tours",
        body:
          "Families have seen the same silver-haired couple laughing at a salad on four other websites. When the pictures are obviously not your residents, people wonder what else is not quite true. Real rooms and real faces, photographed kindly, do more than any adjective in the copy.",
      },
      {
        heading: "Consent, capacity and dignity",
        body:
          "This is the part we slow down for. Permission to film a resident must come from someone able to give it, and a signature from last year does not settle how somebody feels this morning.",
        bullets: [
          "Releases reviewed by your team, with the authorized representative signing where one is needed",
          "Consent checked again in person on the day, and a no is final",
          "Health details, medication, charts and door names kept out of frame",
          "Memory care filmed only where your leadership is comfortable with it, often through staff alone",
        ],
      },
      {
        heading: "Timed to the rhythm of the building",
        body:
          "Late morning is generally the best window. Residents are up, the light is good, and activities are under way before lunch. We keep the crew to one or two people with quiet equipment, avoid shift change, and film the dining room before service as well as during it.",
      },
      {
        heading: "The same visit can help you hire",
        body:
          "Staffing is as pressing as occupancy for many communities. Caregivers describing why they stayed make a persuasive recruiting video, and families watching the same clip see precisely who would be looking after their parent. Filming both on one day costs little extra, and staff interviews need far less consent work than resident ones.",
      },
    ],
    deliverables: [
      { name: "Community tour", detail: "Under three minutes, for your website and inquiry follow-up emails." },
      { name: "Family and resident stories", detail: "Short testimonials recorded only with proper consent." },
      { name: "Staff introductions", detail: "Brief clips of the people a family will actually meet." },
      { name: "Photo library", detail: "Real rooms, meals and activities to replace stock images." },
    ],
    rateIds: ["videohalf", "videofull", "photoaddon", "testimonial", "lifestylephoto", "captions"],
    relatedWork: ["anthem", "ccwa"],
    relatedPages: ["property-managers", "hr-recruiting", "testimonial-videos", "henrico-va"],
    industries: ["medical"],
    articles: ["how-to-prepare-for-a-video-shoot", "how-to-choose-a-video-production-company"],
    faqs: [
      {
        q: "What if a resident changes their mind after filming?",
        a: "Tell us before delivery and we take them out of the edit. If a video is already published, take it down first, then we can recut it without them. Keep releases and footage labeled by name so that is quick to do.",
      },
      {
        q: "Can you film without showing any residents?",
        a: "Yes. Staff, rooms, grounds, meals and hands at work can carry a tour on their own. It is a sound choice for memory care, and for a new community that has not filled yet.",
      },
      {
        q: "How do families usually see these videos?",
        a: "Mostly in the follow-up after an inquiry and on the community page. We suggest sending the tour in the first reply, since the person who called often needs to show it to a brother or sister who lives elsewhere.",
      },
    ],
  },

  {
    slug: "financial-firms",
    kind: "audience",
    title: "Video for Financial Advisors & Credit Unions",
    description:
      "Advisor introductions, member stories and plain-English explainers for financial advisors, banks and credit unions. Production built around compliance review, with rates published up front.",
    eyebrow: "Who We Work With",
    h1: "Financial video that survives compliance",
    lede:
      "The script gets approved, then the edit changes a line, then everything goes back around. We run production so your reviewer sees the right thing at the right stage.",
    priceFrom: "from $500",
    question: "Can financial advisors use video and testimonials in marketing?",
    answer:
      "Yes, with review. The SEC's Marketing Rule lets registered investment advisers use testimonials and endorsements if disclosure and oversight conditions are met, while broker-dealers follow FINRA's communications rules and firms often set stricter policies. Have your compliance team approve the script first and the final cut second. Shoots start at $500 for a half day, and a teleprompter is $125.",
    facts: [
      { label: "Half-day shoot", value: "$500, enough for several advisor introductions" },
      { label: "Teleprompter", value: "$125, for wording that has been approved exactly" },
      { label: "Script writing", value: "$150 per script, or $350 for complex topics" },
      { label: "Extra revision round", value: "$75, if compliance reopens a finished cut" },
    ],
    sections: [
      {
        heading: "Two approvals, in the right order",
        body:
          "Trouble starts when compliance first sees a project as a finished video. By then a single word means a new edit, or a new shoot. A two-gate process prevents that, and gives your reviewer clean records.",
        bullets: [
          "Gate one: the full script, on-screen text and disclosures, approved before filming",
          "Filming to that script, with approved alternates for lines likely to be questioned",
          "Gate two: the finished cut, checked against the approved script",
          "Final files, transcript and version history handed over for your archive",
        ],
      },
      {
        heading: "Advisor introductions win the second meeting",
        body:
          "People choosing an advisor compare several who look identical on paper. A ninety-second introduction covering who you work with, how you charge and what a first meeting involves lets the wrong prospects rule themselves out and the right ones arrive half decided. It contains no performance claims, which also makes it one of the easier things to get approved.",
      },
      {
        heading: "Explainers for the questions branches repeat",
        body:
          "Credit unions and community banks answer the same few questions all day: how to dispute a charge, what a share certificate is, what to bring to a mortgage appointment. Short explainers take pressure off the phones. Keep rates and dates out of the narration and in editable graphics so that a change does not retire the video.",
      },
      {
        heading: "Disclosures people can read",
        body:
          "Six lines of tiny text for two seconds satisfies nobody. We design disclosures as part of the layout, size them for a phone and hold them long enough to be read. Vertical versions get their own treatment, because text that fits a widescreen frame rarely fits a reel.",
      },
    ],
    deliverables: [
      { name: "Advisor introductions", detail: "Around ninety seconds each, for bio pages and meeting confirmations." },
      { name: "Service explainers", detail: "Short answers with rates and dates kept in editable graphics." },
      { name: "Member or client stories", detail: "Filmed once your compliance team has cleared the approach." },
      { name: "Compliance package", detail: "Approved script, transcript, final files and version history." },
    ],
    rateIds: ["videohalf", "teleprompter", "script", "advscript", "headshots", "revision"],
    relatedWork: ["anthem", "gigantic"],
    relatedPages: ["law-firms", "explainer-videos", "corporate-communications", "headshots", "glen-allen-va"],
    articles: ["how-to-write-a-video-production-brief", "how-to-compare-video-production-quotes"],
    faqs: [
      {
        q: "Do you know our compliance rules?",
        a: "Your compliance team is the authority, and we do not give legal or regulatory advice. What we bring is a process that suits review, along with experience producing brand-compliant work for regulated clients including Anthem.",
      },
      {
        q: "What happens if compliance rejects a line after filming?",
        a: "Often the line can be cut or covered with an approved alternate recorded on the day. An additional revision round is $75. This is the reason we film a safe version of any sentence your reviewer hesitated over.",
      },
      {
        q: "Can several branches share one production?",
        a: "Yes. Film the common material once, then record a short piece for each branch or advisor. A full day at $900 split across several locations is considerably better value than separate visits.",
      },
    ],
  },

  {
    slug: "home-builders",
    kind: "audience",
    title: "Video & Drone for Home Builders",
    description:
      "Model home tours, community aerials, build-progress footage and homeowner stories for custom and production builders around Richmond. Drone from $300 and property photography from $250.",
    eyebrow: "Who We Work With",
    h1: "Sell the home before the drywall is up",
    lede:
      "Buyers commit to something that does not exist yet. Finished homes, visible build quality and happy owners on camera are what make that feel safe.",
    priceFrom: "from $250",
    question: "What video does a home builder need?",
    answer:
      "Four pieces cover most of the sale: a model home tour, a community aerial, a build-quality film shot before the walls close, and homeowner stories. Property photography is $250, standard drone footage $300, a half-day shoot $500 and a finished testimonial $250. Shoot the framing and mechanical stages when they happen, because that footage cannot be recreated once the drywall is hung.",
    facts: [
      { label: "Property photography", value: "$250 per home" },
      { label: "Drone footage", value: "$300 standard, $500 for FPV fly-through" },
      { label: "Homeowner testimonial", value: "$250 per finished video" },
      { label: "Half-day shoot", value: "$500, one model home plus streetscape" },
    ],
    sections: [
      {
        heading: "Film the parts you cover up",
        body:
          "The things that separate a careful builder from a cheap one are hidden by closing day: framing, flashing, insulation, how the ducts were sealed. A site superintendent explaining them at the open-wall stage is the strongest sales video a builder can own, and it takes about an hour to film.",
      },
      {
        heading: "Plan the shoot around the build schedule",
        body:
          "Construction dates slip, so we tie filming to milestones instead of calendar days and confirm the week before.",
        bullets: [
          "Site and lot aerials before clearing, for a proper before-and-after",
          "Open walls, once rough-ins pass inspection and before insulation covers them",
          "Finished interiors after staging and final clean, in good daylight",
          "Exteriors when the landscaping has filled in, even if that is a later visit",
        ],
      },
      {
        heading: "Community aerials that answer real questions",
        body:
          "A buyer looking at a new community wants to know what is behind the lot and how far the road is. Aerials that show the entrance, amenities, tree lines and nearby schools or shops are more useful than a slow orbit. Parts of the Richmond area need airspace authorization, so we check each site before promising a flight date.",
      },
      {
        heading: "Homeowners, six months in",
        body:
          "The best time to film an owner is once the boxes are gone and the punch list is closed. By then they can speak to how the warranty calls went, and that is precisely what the next buyer is worried about. Ask at the walkthrough, book for later.",
      },
    ],
    deliverables: [
      { name: "Model home tour", detail: "Widescreen for the website, vertical for social and listing agents." },
      { name: "Community aerials", detail: "Stills and video for the sales center, signage and portals." },
      { name: "Build-quality film", detail: "Your superintendent on site, explaining what gets covered up." },
      { name: "Homeowner stories", detail: "Short testimonials recorded in the finished house." },
    ],
    rateIds: ["realestate", "drone", "fpv", "videohalf", "testimonial", "igreel"],
    relatedWork: ["ll-flooring"],
    relatedPages: ["real-estate-video", "drone-video", "realtors", "chesterfield-va", "midlothian-va"],
    industries: ["contractors", "real-estate"],
    articles: ["contractor-video-marketing", "drone-video-what-to-know"],
    faqs: [
      {
        q: "Can you document one build from lot to closing?",
        a: "Yes. Most builders need four or five short visits tied to milestones instead of constant filming. Each is quoted from the same rate card, and the visits can be combined with other sites on the same day.",
      },
      {
        q: "Can we reuse a model home tour across communities?",
        a: "Yes, when the plan is the same. We keep the community name and pricing in graphics so they can be changed, and leave the neighborhood footage as a separate opening that can be swapped.",
      },
      {
        q: "Do rooms need to be staged before filming?",
        a: "Staging helps a great deal in living areas and the main bedroom. If the budget is limited, stage those and let the kitchen and bathrooms carry themselves. Empty rooms look smaller on camera than they do in person.",
      },
    ],
  },

  {
    slug: "breweries-wineries",
    kind: "audience",
    title: "Video for Breweries, Wineries & Distilleries",
    description:
      "Taproom, vineyard and release video for Virginia breweries, wineries and distilleries. Monthly content from $1,400 and bottle photography at $40 per product, planned around releases and harvest.",
    eyebrow: "Who We Work With",
    h1: "Make people want to be there on Saturday",
    lede:
      "You are selling an afternoon as much as a glass. We film the pour, the place and the people who make it, then hand you enough to post until the next release.",
    priceFrom: "from $500",
    question: "What content works best for a brewery or winery?",
    answer:
      "Three kinds earn their keep: release videos for each new product, footage of the place full of people, and short pieces with the maker. A half-day shoot at $500 can capture all three, bottle or can photography is $40 per product, and a monthly content package starts at $1,400. Film harvest or brew day when it happens, then use that footage year round.",
    facts: [
      { label: "Half-day shoot", value: "$500, covering production and the taproom" },
      { label: "Bottle and can photography", value: "$40 per product" },
      { label: "Single vertical reel", value: "$175" },
      { label: "Monthly content", value: "from $1,400 for a shoot plus finished short-form" },
    ],
    sections: [
      {
        heading: "The release calendar is the content calendar",
        body:
          "You already have a reason to post every few weeks. Photograph each release before it goes on sale, film the maker giving two sentences on what it tastes like, and capture the first pour. One session can cover the next three or four releases if the cans or labels are ready.",
      },
      {
        heading: "Season decides what you can film",
        body:
          "Some footage exists for only a couple of weeks a year. Missing it means waiting twelve months, so those dates go on the calendar first.",
        bullets: [
          "Harvest and crush, usually late August into October in Virginia, on short notice",
          "Bud break and full canopy for vineyards, which look bare in winter",
          "A busy patio on a warm evening, for next spring's first posts",
          "Barrel room, canning line and brew days, which hold up in any month",
        ],
      },
      {
        heading: "Alcohol rules worth planning for",
        body:
          "Alcohol advertising is regulated federally by the TTB and in Virginia by the ABC, platforms add their own age restrictions, and industry codes ask that people shown drinking be clearly of age. Send us your requirements before the shoot. We cast and frame accordingly, leave space for required statements, and give you a cut to check before it runs as an ad.",
      },
      {
        heading: "Do not forget the private events",
        body:
          "Weddings, rehearsal dinners and company parties can be worth more than a weekend of tasting flights, and planners decide from pictures. Photograph the event space set for guests, at the time of day it is normally booked, and give it its own page with capacity listed.",
      },
    ],
    deliverables: [
      { name: "Release set", detail: "Product photos and a short vertical video for each new product." },
      { name: "Place film", detail: "One to two minutes of the taproom, vineyard or distillery at its best." },
      { name: "Maker clips", detail: "Brief pieces with the brewer, winemaker or distiller." },
      { name: "Event-space gallery", detail: "The room set for guests, for planners and private bookings." },
    ],
    rateIds: ["videohalf", "prodphoto", "igreel", "lifestylephoto", "drone", "calendar"],
    relatedWork: ["visit-tappahannock", "dominion-energy"],
    relatedPages: ["restaurant-owners", "venue-managers", "product-photography", "charlottesville-va", "williamsburg-va"],
    industries: ["restaurants"],
    articles: ["restaurant-video-marketing", "how-to-prepare-for-a-video-shoot"],
    faqs: [
      {
        q: "Can you film while the taproom is open?",
        a: "Yes, and a full room is usually what you want. We post a notice at the entrance, keep the crew small and ask anyone clearly recognizable for permission. Close-up product work is done before opening.",
      },
      {
        q: "Can you be available on short notice for harvest?",
        a: "We try to be. Give us the likely window early and we will hold flexible dates, then confirm when you have a pick date. Travel beyond the first 25 round-trip miles is $0.75 per mile.",
      },
      {
        q: "Do bottles need to be finished and labeled for photos?",
        a: "Yes, final labels on clean, undamaged bottles or cans. Send two or three of each so there is a spare. If the label is late we can photograph everything else and add that product to the next session.",
      },
    ],
  },
];
