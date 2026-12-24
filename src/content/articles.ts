/* ============================================================
   ARTICLES — /blog/<slug>

   This file owns the BlogPost type as well as the posts, and it
   imports only articles-buying.ts, which takes its type back. content/site.ts re-exports both so every
   existing import keeps working; the dependency runs one way only
   (site → articles), which is what keeps a cycle impossible.

   Shape, and why:

   - `question` + `answer` render as the first thing in the article,
     before the body. An article that buries its answer under eight
     hundred words of context loses the answer box to a worse page
     that leads with one, and loses the citation in a generated
     summary entirely.
   - `blocks` replaced a flat string[] of paragraphs. Headings, lists
     and tables are what make a long article extractable: a crawler
     and an assistant both navigate by structure, and a wall of <p>
     has none.
   - `faqs` emit FAQPage per article. Keep them distinct from the
     landing pages' questions and from each other.
   - `updated` renders as a visible date and feeds dateModified.
     A pricing article with no modified date reads as stale whether
     or not it is.
   ============================================================ */

import { BUYING_ARTICLES } from "./articles-buying";

export type ArticleBlock =
  | { kind: "h2"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "note"; text: string }
  | { kind: "table"; caption: string; head: string[]; rows: string[][] };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  /** First published, ISO date. Feeds datePublished and the index sort. */
  date: string;
  /** Last substantive revision. Feeds dateModified and renders visibly. */
  updated?: string;
  category: string;
  readMinutes: number;
  /** The query this article is written to answer. Rendered as a heading. */
  question: string;
  /** 40–70 words, extractable, leading with the answer and a number. */
  answer: string;
  blocks: ArticleBlock[];
  faqs: { q: string; a: string }[];
  /** Landing-page slugs, any family — resolved in the article footer. */
  related?: string[];
  /** Other article slugs to surface as further reading. */
  articles?: string[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-much-does-video-production-cost",
    title: "How Much Does Video Production Actually Cost in 2026?",
    description:
      "A transparent breakdown of what goes into video production pricing — the four cost layers, real line-item rates, and how to budget for content that pays for itself.",
    date: "2026-06-15",
    updated: "2026-12-01",
    category: "Pricing",
    readMinutes: 3,
    question: "How much does video production cost?",
    answer:
      "Professional video production costs $500 for a half-day shoot and $900 for a full day, with editing at $75 to $125 per hour. Finished pieces: a product demo $300, a testimonial $250, an edited long-form YouTube video $600, a 30 to 60 second commercial $1,500, and a brand film $3,800. Monthly social content packages start at $1,400 and full commercial campaigns at $6,500.",
    blocks: [
      {
        kind: "p",
        text: "Ask ten production companies what a video costs and you will get ten answers, usually after three discovery calls. We think that is backwards. Here is how video pricing actually works, using our own public rate card as the example.",
      },
      { kind: "h2", text: "The four cost layers" },
      {
        kind: "p",
        text: "Every video project has four cost layers: pre-production, production, post-production, and delivery. A quote that undercuts everyone else usually dropped one of them, and you will feel it in the final cut.",
      },
      {
        kind: "ul",
        items: [
          "Pre-production — strategy from $250, scripting from $150, storyboards $200, shot list $100, location scouting $150 per location",
          "Production — half-day videographer $500, full day $900, second camera $500, lighting package $200, professional audio $150, drone $300",
          "Post-production — basic editing $75 per hour, advanced $125, color correction $100, color grading $150, sound design $100, motion graphics $125 per hour",
          "Delivery — captions $50, vertical conversion $35, 4K export $20, extra revision round $75, raw footage $200",
        ],
      },
      { kind: "h2", text: "What finished pieces actually cost" },
      {
        kind: "p",
        text: "Line items are useful for understanding a quote, but most buyers want the price of a thing rather than the price of its parts. These are finished deliverables, all layers included.",
      },
      {
        kind: "table",
        caption: "Typical finished-piece pricing",
        head: ["Deliverable", "Starting price"],
        rows: [
          ["Vertical reel, short, or TikTok", "$175"],
          ["Customer testimonial video", "$250"],
          ["Product demo video", "$300"],
          ["Podcast episode (video)", "$350"],
          ["Edited long-form YouTube video", "$600"],
          ["Monthly social content package", "$1,400"],
          ["Commercial, 30 to 60 seconds", "$1,500"],
          ["Brand film, 2 to 3 minutes", "$3,800"],
          ["Full commercial campaign", "$6,500"],
        ],
      },
      { kind: "h2", text: "What makes one quote triple another" },
      {
        kind: "p",
        text: "Concept complexity first, then shoot days, then talent. A founder-to-camera spot in one location with a lighting package and a teleprompter is the floor. Add casting at $300, talent coordination at $75 per person, permits at $150 each, a second operator at $500 a day, drone at $300, and a multi-day schedule, and the number moves by thousands rather than hundreds — which is why the scope conversation matters more than the hourly rate.",
      },
      { kind: "h2", text: "The rush premium, and when to pay it" },
      {
        kind: "p",
        text: "Rush delivery is 30% for 48 hours and 50% for same day. It is worth paying when the content is tied to a date that cannot move — a listing going live, an announcement, an event whose recap stops being news by Tuesday. It is not worth paying to recover from a late approval, because the same money spent on an extra shoot day produces more.",
      },
      { kind: "h2", text: "The question that actually sets the budget" },
      {
        kind: "p",
        text: "Not what does video cost, but what does the video need to do. A brand film that wins two enterprise contracts pays for itself hundreds of times over. A reel that dies at 200 views was expensive at any price. Start from the business outcome and the budget conversation gets straightforward — and the services worth cutting become obvious rather than agonising.",
      },
      {
        kind: "note",
        text: "Every number in this article comes from the same 86-line rate card our calculator and our proposal builder read from. You can assemble a real estimate for your own scope without talking to anyone.",
      },
    ],
    faqs: [
      {
        q: "Why do some production companies refuse to give prices?",
        a: "Usually because the price is set after they learn your budget. Published rates make that impossible, which is the point. It also means a buyer can compare scope rather than comparing vibes across three discovery calls.",
      },
      {
        q: "Is a cheaper videographer ever the right call?",
        a: "Yes, for a known, simple deliverable — a single interview, a straightforward event, social clips from an existing setup. The risk rises with the number of moving parts, because that is where pre-production discipline, redundancy, and a proper edit stop being optional.",
      },
      {
        q: "How much should a small business budget annually for video?",
        a: "A workable floor is one monthly content package at $1,400 plus one anchor piece a year — a brand film at $3,800 or a commercial at $1,500. That is roughly $20,000 to $22,000 a year and produces something publishable every week rather than one film that ages.",
      },
    ],
    related: ["video-production", "commercial-production", "marketing-directors", "richmond-va"],
    articles: ["how-much-does-video-editing-cost", "video-production-process-explained"],
  },

  {
    slug: "why-every-business-needs-a-brand-film",
    title: "Why Every Business Needs a Brand Film (Not Just Ads)",
    description:
      "Ads interrupt. Brand films convince. Why the story video on your homepage may be the highest-leverage marketing asset you own, and what one costs to make.",
    date: "2026-05-20",
    updated: "2026-12-01",
    category: "Strategy",
    readMinutes: 3,
    question: "What is a brand film and why does a business need one?",
    answer:
      "A brand film is a two-to-three minute story video about who a company is and why it exists, as opposed to a commercial, which sells a specific offer. Businesses need one because buyers research before they make contact, and film demonstrates competence that text can only claim. One production serves the homepage, the sales deck, pre-roll, and a dozen social cutdowns, from $3,800.",
    blocks: [
      {
        kind: "p",
        text: "Your prospects research you before they ever talk to you. By the time someone books a call they have seen your website, your socials, and your reviews. The question is what impression that research left, and nothing shapes it faster than a brand film.",
      },
      { kind: "h2", text: "What a brand film is doing that an ad cannot" },
      {
        kind: "p",
        text: "A brand film answers the three questions every buyer asks silently: who are these people, do they understand my problem, and can I trust them with my money. An ad cannot do that, because an ad is asking for a decision. A film is earning the right to ask.",
      },
      { kind: "h2", text: "The arithmetic favours film" },
      {
        kind: "p",
        text: "A brand film lives on your homepage, plays in your sales deck, opens your webinars, runs as pre-roll, and cuts down into a dozen social clips. One production, years of use, every channel. Compare that to the same money spent on one month of paid placement, and the comparison is not close for a business with a long sales cycle.",
      },
      {
        kind: "ul",
        items: [
          "Homepage — the asset that decides whether a researcher keeps reading",
          "Sales deck and proposals — embedded where a prospect is already evaluating",
          "Recruiting — candidates make the same trust judgment buyers do",
          "Social — four to eight vertical cutdowns from the same footage",
          "Paid pre-roll — the 30-second version, cut as its own piece rather than trimmed",
        ],
      },
      { kind: "h2", text: "Who benefits most, and it is not who you think" },
      {
        kind: "p",
        text: "The businesses that benefit most are the ones that think they are not visual: contractors, B2B services, medical practices, trades, professional firms. When nobody in a category is telling their story well, the first one who does owns the attention of everyone comparison-shopping in it. That is a cheaper competitive advantage to buy than it sounds.",
      },
      { kind: "h2", text: "The part that goes wrong" },
      {
        kind: "p",
        text: "Most brand films fail in the interview, not in the edit. Founders recite the About page, employees give safe answers, and the result is narrated by adjectives. The fix is process: pre-interview off camera, build questions around specific moments rather than values, and shoot long enough that people stop performing. The strongest line in a brand film is almost always the one the subject did not plan to say.",
      },
      { kind: "h2", text: "What it costs and how long it lasts" },
      {
        kind: "p",
        text: "A brand film starts at $3,800, including brand discovery, scripting, a full production day, advanced editing, color grading, motion graphics, and social cutdowns. Expect three to four years of life, longer if the film is interview-led rather than built around offices, products, or staff who may leave. Shoot more interview and less tour, and the asset ages slower.",
      },
    ],
    faqs: [
      {
        q: "How is a brand film different from an About Us video?",
        a: "An About Us video explains the company. A brand film makes someone feel something specific about working with it, usually through one person telling one story. The difference shows up in what the viewer remembers twenty minutes later.",
      },
      {
        q: "Can a brand film work without the founder on camera?",
        a: "Yes, through employees, customers, voiceover, and process footage, though it is harder. A film carried by someone who was there is more persuasive than one carried by narration, which is why we push for a human even when the business would rather not supply one.",
      },
      {
        q: "How long should a brand film be?",
        a: "Two to three minutes for the main cut. Beyond three, completion falls off sharply for viewers who do not already know you. The 60-second and 30-second versions delivered alongside it usually accumulate more total watch time than the long one.",
      },
    ],
    related: ["brand-films", "testimonial-videos", "startup-founders", "marketing-directors"],
    articles: ["how-much-does-video-production-cost", "video-production-process-explained"],
  },

  {
    slug: "short-form-video-strategy-2026",
    title: "The Short-Form Video Strategy That Actually Works",
    description:
      "Reels, Shorts, and TikTok reward consistency over virality. The production system that keeps brands posting weekly without burning out, and what it costs to run.",
    date: "2026-04-10",
    updated: "2026-12-01",
    category: "Social Media",
    readMinutes: 2,
    question: "How do you produce short-form video consistently without burning out?",
    answer:
      "Batch it. One well-planned half-day shoot yields eight to twelve finished pieces when it is shot with the edit in mind — multiple setups, varied framings, and hooks captured deliberately rather than hoped for in the edit. That converts posting from a weekly scramble into a calendar task. A monthly package at $1,400 covers the shoot plus four to eight finished pieces.",
    blocks: [
      {
        kind: "p",
        text: "Every brand knows it should be posting short-form video. Most last three weeks. The problem is never ideas — it is production burnout: shooting, editing, captioning, and posting is a part-time job nobody was hired for.",
      },
      { kind: "h2", text: "Batching is the whole answer" },
      {
        kind: "p",
        text: "One well-planned half day yields eight to twelve pieces of short-form content when it is shot with the edit already in mind: multiple setups, varied framings, hooks captured deliberately, and verticals framed in camera rather than cropped out of a 16:9 master afterwards.",
      },
      { kind: "h2", text: "Platform-native beats cross-posted, measurably" },
      {
        kind: "p",
        text: "A vertical edit with burned-in captions, a hook inside the first second and a half, and platform-specific pacing consistently outperforms the same footage exported once and blasted everywhere. The extra edit cost is small — $35 for a vertical conversion, $75 for a reel edit — and the reach difference is not.",
      },
      {
        kind: "ul",
        items: [
          "Hook in the first 1.5 seconds, framed for a thumb already in motion",
          "Captions burned in and positioned clear of each platform's interface",
          "Safe zones respected, so no text lands under a username or a CTA bar",
          "Native aspect per platform, framed in camera rather than cropped later",
          "Sound chosen per platform, because what works on TikTok dies on LinkedIn",
        ],
      },
      { kind: "h2", text: "Consistency compounds, and the tenth week is where it shows" },
      {
        kind: "p",
        text: "Algorithms reward accounts that post reliably and audiences trust brands they see weekly. Results rarely appear in week two; they appear around week ten. That is why short-form is worth structuring as a monthly commitment rather than a campaign — the cadence is the product, and a single viral attempt is not a strategy.",
      },
      { kind: "h2", text: "A cadence you can actually sustain" },
      {
        kind: "ol",
        items: [
          "Pick three to five content pillars, each with a repeatable format rather than a one-off idea",
          "Book one half-day shoot a month and shoot against the whole month's list",
          "Publish three to five times a week, mixing produced pieces with reposts and stills",
          "Review monthly: which pillar performed, which hook format held attention, what changes next month",
        ],
      },
      {
        kind: "note",
        text: "The most common mistake is setting a daily cadence in month one. Three posts a week sustained for six months beats daily posting abandoned in week four, every time.",
      },
    ],
    faqs: [
      {
        q: "How many pieces of content can really come out of one shoot?",
        a: "Eight to twelve finished verticals from a half day, if the shot list is built backwards from the deliverable list. Shooting first and deciding afterwards typically yields three or four, which is why the planning is the part worth paying for.",
      },
      {
        q: "Do we need to be on every platform?",
        a: "No. Two platforms done properly beat five done thinly. Pick where your buyers actually are, publish native edits there, and add a third only when the first two are running without effort.",
      },
      {
        q: "Is it better to post fewer, higher-production pieces?",
        a: "Not for short-form. Production value has a low ceiling in the feed and consistency has a high one. Spend the budget on cadence and captions before spending it on polish.",
      },
    ],
    related: ["social-media-video", "social-media-management", "restaurant-owners", "gyms-studios"],
    articles: ["social-media-content-calendar-guide", "video-ad-creative-that-converts"],
  },

  /* Three phases, seven steps. The seven match PROCESS_STEPS in site.ts, so
     this and /process never give two different counts. The cost example adds
     up from modules/pricing/data.ts: 650 + 1,250 + 1,920 = 3,820. */
  {
    slug: "video-production-process-explained",
    title: "Video Production Process: 3 Phases, 7 Steps, Real Costs",
    description:
      "The video production process explained: the three phases, the seven steps inside them, who does what, a week-by-week schedule, and what each phase costs on a real budget.",
    date: "2026-11-02",
    updated: "2026-12-23",
    category: "Process",
    readMinutes: 5,
    question: "What is the video production process?",
    answer:
      "The video production process has three phases: pre-production, where the video is planned; production, where it is filmed; and post-production, where it is edited and delivered. Inside those are seven steps: discovery, strategy and script, planning, filming, editing, delivery and distribution. Most business videos take three to six weeks, with only a day or two of filming.",
    blocks: [
      { kind: "h2", text: "The three phases at a glance" },
      {
        kind: "table",
        caption: "The three phases of video production",
        head: ["Phase", "What happens", "Typical time"],
        rows: [
          ["Pre-production", "Goal, script, plan", "1 to 3 weeks"],
          ["Production", "Filming", "1 to 2 days"],
          ["Post-production", "Edit, review, deliver", "1 to 3 weeks"],
        ],
      },
      {
        kind: "p",
        text: "People buying their first video are often surprised by how little of it is filming. The camera is out for a day. The weeks on either side decide whether that day was worth paying for.",
      },

      { kind: "h2", text: "Phase 1: Pre-production" },
      {
        kind: "p",
        text: "Pre-production is everything that happens before filming. Changes here cost a conversation. The same changes after the shoot can cost another shoot.",
      },
      { kind: "h3", text: "Step 1. Discovery" },
      {
        kind: "p",
        text: "Agree on what the video is for, who will watch it and where. You should come out of this step able to finish one sentence: after watching, this person will do this thing. If you cannot, it is too early to write a script.",
      },
      { kind: "h3", text: "Step 2. Strategy and script" },
      {
        kind: "p",
        text: "The idea becomes words and a list of files. For an interview-led video the script is a set of questions and the points each answer has to reach. Read any script aloud with a timer, because a page that looks short usually runs long. Script writing is $150, or $350 for complex subjects.",
      },
      { kind: "h3", text: "Step 3. Planning the shoot" },
      {
        kind: "ul",
        items: [
          "Shot list, built backwards from the finished videos you need",
          "Locations checked for light, noise, power and parking",
          "Permits, insurance certificates and building access",
          "People booked into time slots, with releases signed",
          "A running order for the day, and a plan for bad weather",
        ],
      },

      { kind: "h2", text: "Phase 2: Production" },
      { kind: "h3", text: "Step 4. Filming" },
      {
        kind: "p",
        text: "Production is the shoot itself: capturing the interviews, action, sound and extra footage, called b-roll, that the edit will need. Expect about 45 minutes of setup before the first shot. A half day is $500 and a full day $900.",
      },
      {
        kind: "p",
        text: "Your job on the day is to have people in place on time and one person available who can make decisions. Before the crew packs up, go through the shot list together. It is the last cheap moment to notice that something is missing.",
      },

      { kind: "h2", text: "Phase 3: Post-production" },
      { kind: "h3", text: "Step 5. Editing" },
      {
        kind: "p",
        text: "Editing happens in two passes. The first cut settles the story: what is said, in what order, and how long it runs. Only once that is agreed do color, sound, music and graphics go on. Comment on structure in the first pass, since moving a scene after the finishing work means doing that work twice.",
      },
      { kind: "h3", text: "Step 6. Review and delivery" },
      {
        kind: "p",
        text: "Collect everyone's notes into one list, with timestamps, and send it once. After the changes you receive the main video plus each version you planned, such as vertical cuts, captioned files and shorter edits.",
      },
      { kind: "h3", text: "Step 7. Distribution" },
      {
        kind: "p",
        text: "Put the video where the person from step 1 will see it, which might be a homepage, a sales email or a paid campaign. Decide this before filming, because a video made for a website and one made for a phone are framed differently from the start.",
      },

      { kind: "h2", text: "What each phase costs: a worked example" },
      {
        kind: "p",
        text: "This is a two-minute company video with one full shoot day, priced line by line from our public rate card.",
      },
      {
        kind: "table",
        caption: "Cost of a two-minute company video by phase",
        head: ["Phase", "What is in it", "Cost"],
        rows: [
          ["Pre-production", "Strategy, script, shot list, scouting", "$650"],
          ["Production", "Full day, lighting, audio", "$1,250"],
          ["Post-production", "12 hours of editing, finishing, 2 verticals", "$1,920"],
          ["Total", "", "$3,820"],
        ],
      },
      {
        kind: "p",
        text: "Half the money is spent after the camera has gone home. That is why a quote that only mentions a day rate tells you very little, and why cutting the planning to save $650 is usually the wrong saving.",
      },

      { kind: "h2", text: "An example five-week schedule" },
      {
        kind: "table",
        caption: "Example video production schedule by week",
        head: ["Week", "Production team", "You"],
        rows: [
          ["1", "Discovery, concept", "Share goal and examples"],
          ["2", "Script, shot list", "Approve the script"],
          ["3", "Scouting, then filming", "Book people and rooms"],
          ["4", "First cut", "Send one list of notes"],
          ["5", "Finishing, all versions", "Final approval, publish"],
        ],
      },
      {
        kind: "p",
        text: "Simple social videos move faster, often one to two weeks after the shoot. Commercials with casting, permits or several locations take four to six weeks. In most projects the longest delay is a wait for approval, so put those dates in the calendar at the start.",
      },

      { kind: "h2", text: "Who does what" },
      {
        kind: "ul",
        items: [
          "Producer: runs the schedule, budget, permits and people",
          "Director: decides how it looks and gets good performances",
          "Camera operator: films it, and often lights it on small shoots",
          "Sound recordist: makes sure every word is usable",
          "Editor: builds the story, then finishes picture and sound",
          "You: supply access, facts and one person who can say yes",
        ],
      },
      {
        kind: "p",
        text: "On a small business video, one or two people may cover several of these roles. That is normal. What matters is that each job belongs to somebody.",
      },

      { kind: "h2", text: "Where the process goes wrong" },
      {
        kind: "ol",
        items: [
          "A senior approver sees the video for the first time at the final cut. Show them the script",
          "Somebody asks for a vertical version after a shoot framed only for widescreen",
          "Three people send conflicting notes. Name one person to settle them",
          "The deadline is set without counting backwards through review time",
        ],
      },
      {
        kind: "note",
        text: "Planning a video now? Write down the goal, the audience, the deadline and who approves it. With those four lines, any production company can give you a sensible quote.",
      },
    ],
    faqs: [
      {
        q: "What is video production?",
        a: "Video production is the work of planning, filming and editing a video for a particular purpose. It covers everything from a short social clip made by one person to a commercial with a full crew. The scale changes, but the three phases stay the same.",
      },
      {
        q: "What are the three stages of video production?",
        a: "Pre-production, production and post-production. The first covers planning and scripting, the second covers filming, and the third covers editing, review and delivery. Some guides list five or seven stages, which are the same work divided more finely.",
      },
      {
        q: "Which stage of video production takes the longest?",
        a: "Usually post-production or pre-production, at one to three weeks each. Filming is the shortest, often a single day. Waiting for approvals can outlast all of them, which is why one named decision-maker saves so much time.",
      },
      {
        q: "Can you skip pre-production on a small video?",
        a: "You can shorten it, though not skip it. For a quick social clip it might be twenty minutes agreeing on the point, the opening line and the shots. With no plan at all, those decisions get made during the shoot, when time costs the most.",
      },
      {
        q: "How many revisions are normal?",
        a: "One round after the first cut is standard with us, and each further round is $75. Sending notes as a single list keeps most projects within that. Structural changes should come first, before color and sound are finished.",
      },
    ],
    related: ["video-production", "corporate-video", "washington-dc", "marketing-directors", "photoshoot-producers"],
    articles: [
      "how-to-write-a-video-production-brief",
      "how-much-does-video-production-cost",
      "how-to-prepare-for-a-video-shoot",
    ],
  },

  {
    slug: "how-much-does-video-editing-cost",
    title: "How Much Does Video Editing Cost?",
    description:
      "Editing rates explained — hourly versus flat-rate, what basic and advanced editing actually mean, and what finishing lines like color grading and sound design cost.",
    date: "2026-10-18",
    updated: "2026-12-01",
    category: "Pricing",
    readMinutes: 3,
    question: "How much does video editing cost per hour?",
    answer:
      "Video editing costs $75 per hour for straightforward assembly and $125 per hour for advanced work involving multicam, motion graphics, or heavy restructuring. Flat-rate deliverables: a reel or TikTok edit $75, a short-form version $50, a podcast episode $350, and an edited long-form YouTube video $600. Finishing is separate: color correction $100, grading $150, audio cleanup $75, sound design $100, captions $50.",
    blocks: [
      {
        kind: "p",
        text: "Editing is the service people most often buy on its own, and the one where quotes vary the most wildly, because the same word covers two very different jobs.",
      },
      { kind: "h2", text: "Basic versus advanced, concretely" },
      {
        kind: "p",
        text: "Basic editing at $75 an hour is assembly: selects, trimming, a straightforward structure, titles, and a music bed. Advanced at $125 covers multicam synchronisation, motion graphics, screen replacements, restructuring a piece whose shape has to be found rather than followed, and any work where the edit is making the argument rather than presenting it.",
      },
      { kind: "h2", text: "When to buy a flat rate instead" },
      {
        kind: "p",
        text: "Hourly suits unpredictable projects. For repeatable formats, flat rates are safer for both sides, because they remove the incentive to argue about hours.",
      },
      {
        kind: "table",
        caption: "Flat-rate editing deliverables",
        head: ["Deliverable", "Price"],
        rows: [
          ["Vertical conversion of an existing cut", "$35"],
          ["Short-form version", "$50"],
          ["Reel or TikTok edit", "$75"],
          ["Animated titles for a video", "$75"],
          ["Thumbnail design", "$50"],
          ["Podcast episode edit (video)", "$350"],
          ["Long-form YouTube video, edited", "$600"],
        ],
      },
      { kind: "h2", text: "Finishing is not included in the edit, and should not be" },
      {
        kind: "p",
        text: "An ungraded cut reads as amateur even when the camerawork was good, and bad audio loses viewers faster than bad picture. Color correction at $100 fixes mismatched cameras and white balance; a $150 grade gives the piece a look. Audio cleanup at $75 removes room noise and hum; $100 of sound design adds the texture that makes a cut feel produced rather than assembled. Pricing them separately means you can see what you are choosing to skip.",
      },
      { kind: "h2", text: "What makes an edit take longer than quoted" },
      {
        kind: "ul",
        items: [
          "Unorganised footage with no slate, no naming convention, and no note on what matters",
          "In-camera audio instead of a separate recorder, which turns levelling into repair",
          "Notes arriving in three waves rather than one list",
          "No script or structure, so the shape has to be discovered in the timeline",
          "Missing assets — logos as flattened PNGs, unlicensed music, no brand fonts",
        ],
      },
      { kind: "h2", text: "How to get a cheaper edit honestly" },
      {
        kind: "p",
        text: "Organise the handoff. A folder structure, a naming convention, a short note on the goal and the audience, and the three moments you know must be in it will take real hours out of a bill. So will recording clean audio and slating takes. None of that is glamorous and all of it is cheaper than paying someone else to solve it.",
      },
    ],
    faqs: [
      {
        q: "Can I send phone footage?",
        a: "Yes, and a lot of good work starts there. Modern phone video holds up well in a graded edit; the limiting factor is almost always audio, so a cheap external microphone does more for the final result than a better camera would.",
      },
      {
        q: "Do you need the original files or will exports do?",
        a: "Originals, wherever possible. Exported or re-compressed footage loses latitude in grading and gains artefacts, and once that is baked in no amount of post recovers it.",
      },
      {
        q: "What is the turnaround on an edit?",
        a: "Three to five business days for a standard piece, or 48 hours at a 30% rush. Long-form and multicam projects are quoted with a date at the start rather than estimated as they go.",
      },
    ],
    related: ["video-editing", "motion-graphics", "youtubers-creators", "podcasters"],
    articles: ["how-much-does-video-production-cost", "start-a-video-podcast"],
  },

  {
    slug: "video-ad-creative-that-converts",
    title: "Video Ad Creative That Converts: What Actually Works",
    description:
      "What performance creative looks like when it is judged on cost per acquisition rather than craft — hooks, variant matrices, captions, and the format choices that beat polish.",
    date: "2026-09-26",
    updated: "2026-12-01",
    category: "Strategy",
    readMinutes: 3,
    question: "What makes a video ad convert?",
    answer:
      "The first second. With targeting increasingly automated, the hook is what selects the audience, so performance comes from having many distinct openings on a consistent body rather than one polished film. Plan eight to fifteen variants per concept, put the product on screen before the brand, burn in captions because the sound is off, and test UGC-style framing against studio polish on cold traffic.",
    blocks: [
      {
        kind: "p",
        text: "Creative for direct-response campaigns is a different craft from brand work, and the uncomfortable part is that the version that performs is frequently the one that looks worse.",
      },
      { kind: "h2", text: "The creative is the targeting now" },
      {
        kind: "p",
        text: "As placement and audience selection get automated, the hook does the targeting. A problem-first opening attracts a different person from a price-first opening, even with identical settings behind it. That changes what production should deliver: not one beautifully finished film, but a matrix where the first second differs enough to pull different people, on a body consistent enough that you can tell which first second did it.",
      },
      { kind: "h2", text: "The variant matrix" },
      {
        kind: "p",
        text: "Agreed before the shoot, because it determines what gets filmed. Retrofitted from a finished hero spot, it is just cropping and trimming — which is how a campaign ends up with fifteen assets that all fatigue in the same week.",
      },
      {
        kind: "ul",
        items: [
          "Three to five hooks — problem-first, product-first, testimonial-first, pattern-break, price-first",
          "Four lengths — 6 second bumper, 15, 30, and a 60 for in-stream",
          "Three formats — 9:16, 1:1, 16:9, framed in camera rather than cropped",
          "Swappable end cards, so an offer change is an export rather than a reshoot",
        ],
      },
      { kind: "h2", text: "What repeatedly won" },
      {
        kind: "p",
        text: "Across supplement and wellness accounts judged on return, the same lessons kept surfacing: UGC-style framing beat studio polish on cold traffic more often than not, the product belonged on screen before the brand, captions carried the claim because the sound was off, and scale-and-texture frames reduced returns, which is margin nobody counts as creative work.",
      },
      { kind: "h2", text: "Why your best ad stops working" },
      {
        kind: "p",
        text: "Frequency. The asset did not get worse; the audience saw it four times. That is a creative supply problem, not a creative quality problem, and the fix is a pipeline: a project kept archived at $50 a year so a new variant set is two to four days of editing at $50 to $75 a cut, rather than a new production.",
      },
      { kind: "h2", text: "Specs, because rejected assets cost days" },
      {
        kind: "p",
        text: "Every platform wants something slightly different — aspect, length, safe zones, caption placement, codec. Building the deliverable list from the specs costs nothing at export and saves a round of re-exports at best, a rejected asset at worst.",
      },
      {
        kind: "note",
        text: "Test one variable at a time. Changing the hook and the length and the end card together produces a winner you cannot reproduce.",
      },
    ],
    faqs: [
      {
        q: "How many ads do we need to launch with?",
        a: "Eight to fifteen variants per concept for a campaign with meaningful spend, varying the hook first. Fewer than five and the account has nothing to rotate when frequency climbs, which is when cost per acquisition starts rising for reasons unrelated to the offer.",
      },
      {
        q: "Does production value matter at all in paid social?",
        a: "Up to a point and then it inverts. Good audio, legible captions, and a clear subject matter enormously. Beyond that, polish can actively hurt on cold traffic because it reads as an advertisement rather than as a recommendation.",
      },
      {
        q: "Should we use real customers or actors?",
        a: "Real customers when you can get them, and the honest version is better than the polished one. A customer who stumbles over a sentence while describing a specific result outperforms an actor delivering the same line cleanly.",
      },
    ],
    related: ["advertising-managers", "commercial-production", "ecommerce-brands", "product-videos"],
    articles: ["commercial-length-15-30-60-seconds", "product-video-that-sells", "short-form-video-strategy-2026"],
  },
  {
    slug: "explainer-video-guide",
    title: "The Explainer Video Guide: Length, Script, Cost",
    description:
      "How long an explainer should be, how to structure the script, when to animate instead of shoot, and what a 60 to 90 second explainer costs to produce.",
    date: "2026-09-08",
    updated: "2026-12-01",
    category: "Strategy",
    readMinutes: 2,
    question: "How long should an explainer video be and what should it cost?",
    answer:
      "Sixty to ninety seconds. Past two minutes, completion rates fall off sharply for viewers who do not yet know they need you. Structure it as problem in the first five seconds, product named by second fifteen, how it works in three steps, one proof point, one call to action. A fully animated explainer typically costs $1,800 to $3,500; live action starts around $1,500.",
    blocks: [
      {
        kind: "p",
        text: "An explainer has one job: make a stranger understand what you do before they leave. Almost every failure traces back to writing it for someone who already knows.",
      },
      { kind: "h2", text: "The structure that works" },
      {
        kind: "ol",
        items: [
          "Problem, in the first five seconds, stated the way the viewer would state it",
          "Product named by second fifteen, so nobody is still guessing",
          "How it works, in three steps, no more",
          "One proof point — a number, a customer, a credential",
          "One call to action, singular",
        ],
      },
      { kind: "h2", text: "Animate or shoot?" },
      {
        kind: "p",
        text: "Animate when the subject is abstract, the product is software, the process is invisible, or the visuals have to stay accurate across four product releases. Shoot live action when trust is the obstacle and a human face does more than a diagram. Hybrid is frequently correct: a real person framing the problem, animation handling the mechanics.",
      },
      { kind: "h2", text: "The script is ninety percent of it" },
      {
        kind: "p",
        text: "Bad explainers are written badly, not animated badly. The usual fault is describing features in the order the product team built them rather than the order a stranger can absorb them. Advanced script writing is a $350 line item for a reason: the first fifteen seconds are harder and worth more than any polish applied later.",
      },
      { kind: "h2", text: "Make it work on mute" },
      {
        kind: "p",
        text: "Most feed impressions are silent and most homepage autoplay is muted. Captions at $50 and on-screen typography carrying the key claims are not optional extras. Professional voiceover at $150 per minute adds warmth; AI voiceover at $40 is adequate for internal and documentation use and noticeably flatter for brand work.",
      },
      { kind: "h2", text: "Build it to be cut up" },
      {
        kind: "p",
        text: "An explainer that exists only as one 90-second file is underused. The same script yields a 30-second paid cut, a 15-second hook, three vertical micro-explainers, a silent looping homepage version, and a set of stills. Planning those at storyboard stage is free; retrofitting them is a second project.",
      },
    ],
    faqs: [
      {
        q: "Can an explainer be made without a finished product?",
        a: "Yes, from a clickable prototype or even annotated designs. For anything we rebuild as animated layers, static designs are often preferable to a live recording because they produce a cleaner, more durable asset.",
      },
      {
        q: "How often will it need remaking?",
        a: "If it is built in layers, not for years — a screen, a price, or a feature name is a short edit against the archived project. If it is built from raw screen capture, it dates with the next redesign.",
      },
      {
        q: "Where should the explainer live?",
        a: "Above the fold on the homepage and on the pricing page, in the first sales email, and in onboarding. The homepage gets the credit, but the sales-email placement usually gets the highest completion rate.",
      },
    ],
    related: ["explainer-videos", "motion-graphics", "saas-marketers", "startup-founders"],
    articles: ["video-production-process-explained", "how-much-does-video-production-cost"],
  },

  {
    slug: "internal-communications-video-guide",
    title: "Internal Communications Video: What Employees Actually Watch",
    description:
      "Why internal video gets ignored, the length and format that fixes it, and how to build a comms library before the week you urgently need one.",
    date: "2026-08-22",
    updated: "2026-12-01",
    category: "Process",
    readMinutes: 2,
    question: "How long should an internal communications video be?",
    answer:
      "Under 90 seconds for most internal messages, and under 30 for digital signage or a chat channel. Internal video competes with the inbox, not with television, so specificity and brevity beat production value. Lead with the decision, say who it affects, say what happens next, and stop. Build messages as a series on a consistent template rather than as one-off films.",
    blocks: [
      {
        kind: "p",
        text: "Comms teams get asked for a video and produce a film: an intro, music, a leader walking down a corridor, and the point at four minutes. Employees watch twenty seconds. The problem is format, not production.",
      },
      { kind: "h2", text: "What a 90-second internal video contains" },
      {
        kind: "ol",
        items: [
          "The decision, in the first sentence",
          "Who it affects, named specifically",
          "What happens next, with dates",
          "Where to ask questions",
        ],
      },
      { kind: "h2", text: "A series beats a film" },
      {
        kind: "p",
        text: "A consistent format on a fixed cadence trains people to watch, because it respects their time and they know what they are getting. It is also dramatically cheaper: the template, graphics, set, and lighting are decided once, so each subsequent message is a half day at $500 rather than a production.",
      },
      { kind: "h2", text: "Build the library before you need it" },
      {
        kind: "ul",
        items: [
          "Leadership update series, fixed cadence and fixed template",
          "Change and reorganisation explainers with motion graphics instead of bullet slides",
          "Policy and benefits explainers that replace the annual slide deck read aloud",
          "A crisis-ready setup: known room, documented lighting, locked graphics template",
        ],
      },
      { kind: "h2", text: "The review problem is the real one" },
      {
        kind: "p",
        text: "Six stakeholders leaving notes in six email threads is why comms projects slip past their date. Comments attached to a timecode, versions stacked in order, and approvals recorded against a named person turn that into one conversation — and make the third round of notes visibly the third round.",
      },
      { kind: "h2", text: "Accessibility is not an add-on here" },
      {
        kind: "p",
        text: "Internal video is watched at desks without headphones, on factory floors, and by employees whose first language is not English. Captions at $50 per video and subtitles at $40 per language are the difference between a message landing with the whole workforce and landing with the half of it that can hear it.",
      },
    ],
    faqs: [
      {
        q: "Should executives read from a teleprompter?",
        a: "When the wording is fixed or legally reviewed, yes — a teleprompter is $125 and removes six takes. When authenticity matters more than precision, interview-style prompting produces a far better result.",
      },
      {
        q: "How do we measure internal video?",
        a: "Completion rate first, then the drop-off point, then whether the follow-up questions in the channel decreased. Views are nearly meaningless when attendance is effectively mandatory.",
      },
      {
        q: "Can one shoot cover a quarter of internal comms?",
        a: "Yes. A full day at $900 with a planned list covers several leadership messages, an explainer or two, and b-roll, all against one template — which is how comms teams get ahead of the calendar rather than chasing it.",
      },
    ],
    related: ["corporate-communications", "corporate-video", "hr-recruiting", "training-videos"],
    articles: ["video-production-process-explained", "hybrid-event-video-guide"],
  },

  {
    slug: "product-video-that-sells",
    title: "Product Video That Sells: The Five Frames That Matter",
    description:
      "Why rotating a product on white answers no question a buyer has, and the five frames that reduce returns and raise conversion on a product page or a marketplace listing.",
    date: "2026-08-04",
    updated: "2026-12-01",
    category: "Strategy",
    readMinutes: 2,
    question: "What should a product video show?",
    answer:
      "Five things: scale against a hand or known object, texture close enough to judge material, the mechanism actually working, the product in genuine use, and everything that arrives in the box. Those answer the questions buyers hesitate on and the complaints your one-star reviews already name. A finished product demo is $300 and product filming is $100 per item.",
    blocks: [
      {
        kind: "p",
        text: "Most product video is a slow rotation on a white background, which looks expensive and answers nothing. Read your one-star reviews, then shoot the five frames that would have prevented them.",
      },
      { kind: "h2", text: "The five frames" },
      {
        kind: "ul",
        items: [
          "Scale — against a hand or a known object, which prevents more returns than anything else",
          "Texture — close enough to judge material and finish honestly",
          "Mechanism — the thing actually working, in one continuous move",
          "In use — genuine context, not a styled approximation of it",
          "Contents — everything in the box, laid out and labelled",
        ],
      },
      { kind: "h2", text: "Why the reviews are the brief" },
      {
        kind: "p",
        text: "Negative reviews are a free list of the objections your product page failed to answer. Smaller than expected, feels cheap, could not work out how it attaches, did not realise it needed batteries. Every one of those is a frame, and a frame is cheaper than a return.",
      },
      { kind: "h2", text: "Shoot motion and stills in one session" },
      {
        kind: "p",
        text: "Shooting them separately doubles the setup cost and guarantees the two sets look different. Lit for both, one session produces the hero loop, the demo, the ad variants, the marketplace images, and the lifestyle frames — which is also how a product page and an ad finally match, a trust signal buyers register without naming.",
      },
      { kind: "h2", text: "What belongs on the product page versus in an ad" },
      {
        kind: "p",
        text: "The page wants a silent, looping hero and a demo that answers the top objection; the viewer is already interested. An ad wants a hook in the first second and the product on screen before the brand; the viewer is not. Using the same cut for both is the most common reason a good product video underperforms in paid.",
      },
    ],
    faqs: [
      {
        q: "Does product video need to be on white?",
        a: "The marketplace main image usually does, by rule. Everything else converts better in context — on a counter, in a hand, in the room where it will live.",
      },
      {
        q: "How long should a product video be?",
        a: "Fifteen to thirty seconds for the page hero, under fifteen for paid, and up to sixty for a demo that genuinely needs the time. If it needs more than sixty, it is probably two videos.",
      },
      {
        q: "Can one shoot cover a whole catalogue?",
        a: "Yes, and per-item pricing makes volume efficient — products get grouped by size, surface, and lighting need so repeated angles are shot against a template rather than set up individually.",
      },
    ],
    related: ["product-videos", "product-photography", "amazon-sellers", "ecommerce-brands"],
    articles: ["video-ad-creative-that-converts", "how-much-does-video-production-cost"],
  },

  {
    slug: "drone-video-what-to-know",
    title: "Drone Video: Licensing, Airspace and What It Really Costs",
    description:
      "What Part 107 means, where you genuinely cannot fly in Virginia and DC, when FPV is worth the premium, and why aerial should usually be an add-on rather than a booking.",
    date: "2026-07-19",
    updated: "2026-12-01",
    category: "Process",
    readMinutes: 2,
    question: "Do you need a license for commercial drone video?",
    answer:
      "Yes. Commercial drone flight in the United States requires an FAA Part 107 remote pilot certificate, and flights in controlled airspace require authorization, usually through LAANC. Hiring an uncertified operator for paid work puts liability on the business that commissioned it, not only on the pilot. Standard aerial costs $300 per project and FPV $500.",
    blocks: [
      {
        kind: "p",
        text: "Aerial footage is the cheapest way to make a production look more expensive than it was. It is also the service most often sold by people who are not legally permitted to sell it.",
      },
      { kind: "h2", text: "The licensing question, plainly" },
      {
        kind: "p",
        text: "Flying a drone for any commercial purpose requires a Part 107 certificate. If a videographer cannot name their certificate, the footage they are selling you was obtained in a way that puts the liability on your business as the commissioning party. It is a cheap thing to ask about and an expensive thing to discover afterwards.",
      },
      { kind: "h2", text: "Where you cannot fly, specifically" },
      {
        kind: "ul",
        items: [
          "Washington DC — inside the Special Flight Rules Area, drone flight in the city needs an FAA and TSA waiver, which is rarely practical for a video shoot",
          "Arlington, Alexandria and much of Fairfax — inside the inner ring of that same area",
          "National Park Service land — flight over NPS property is prohibited, which covers the National Mall, Jamestown and Yorktown",
          "Near airports — controlled airspace, including eastern Henrico by Richmond International, needs authorization in advance",
          "Near military airfields — NAS Oceana shapes a large part of Virginia Beach, and some positions will never be approved",
        ],
      },
      { kind: "h2", text: "Standard versus FPV" },
      {
        kind: "p",
        text: "A standard drone gives smooth, stable, high establishing shots: the property in its setting, the scope of a site, the reveal that orients a viewer in a second. FPV is low, fast, continuous flight that goes through a doorway or down a production line in a single take. It costs $500 rather than $300 because it is piloted manually and the keeper rate is lower, and it is worth it when the move itself is the idea.",
      },
      { kind: "h2", text: "Book aerial as an add-on, not a trip" },
      {
        kind: "p",
        text: "Adding $300 of aerial to a production day already on site is the best production-value upgrade on the rate card. Booking a drone-only session means paying travel and setup for one deliverable, which only makes sense when the aerial is the entire point.",
      },
      {
        kind: "note",
        text: "Weather grounds flights, and a pilot who will fly in marginal wind is telling you something about their judgment. Aerial on a larger shoot day is always scheduled with an alternate.",
      },
    ],
    faqs: [
      {
        q: "How far in advance does airspace authorization take?",
        a: "Routine requests in controlled airspace often clear quickly through LAANC, but some locations need a manual request measured in weeks. That is why the question belongs in scouting, not in the morning of the shoot.",
      },
      {
        q: "Can you fly over a crowd or an event?",
        a: "Not over people without specific operational categories and planning. Event drone coverage at $250 is flown over unoccupied areas with the flight path kept off guests, and ground cameras cover what the drone cannot.",
      },
      {
        q: "Is drone footage worth it for a small property?",
        a: "Usually yes, for context rather than drama. Even a modest listing benefits from one frame showing the lot, the roof line, and what is around it — information stills simply cannot carry.",
      },
    ],
    related: ["drone-video", "real-estate-video", "realtors", "washington-dc"],
    articles: ["richmond-va-filming-permits", "real-estate-video-guide", "video-production-process-explained"],
  },

  {
    slug: "real-estate-video-guide",
    title: "Real Estate Video: What Wins Listings, Not Just Views",
    description:
      "The listing media package that works, why agent brand video matters more than any single property tour, and what photography, tours and aerials cost per property.",
    date: "2026-07-01",
    updated: "2026-12-01",
    category: "Strategy",
    readMinutes: 2,
    question: "Is video worth it for real estate listings?",
    answer:
      "For the listing, video helps; for winning the listing, it is decisive. Sellers choose the agent whose marketing looks best at the appointment, which makes an agent brand film and a consistent listing package higher-return than any single property video. Property photography is $250, aerials $300, a half-day tour shoot $500, and vertical reels $175 each.",
    blocks: [
      {
        kind: "p",
        text: "Every property on a portal is three swipes from every comparable one. Photos alone no longer clear the bar buyers expect, and a vertical phone walkthrough makes a half-million-dollar asset look like a rental.",
      },
      { kind: "h2", text: "The listing package that works" },
      {
        kind: "ul",
        items: [
          "Full stills set, lens-corrected, with a twilight exterior where the schedule allows",
          "A 60 to 90 second tour cut the way a buyer would actually walk the house",
          "Aerials establishing the lot, the roof line, and the neighborhood context",
          "Two vertical reels — one for the agent account, one for the brokerage",
        ],
      },
      { kind: "h2", text: "Agent media is the real differentiator" },
      {
        kind: "p",
        text: "Listing media sells the house. Agent media sells you to the seller. A film showing how you market a property — the photographer working, the aerials, the reels, the open house — is more persuasive at a listing appointment than any page of a presentation, because it demonstrates the service rather than claiming it.",
      },
      { kind: "h2", text: "Schedule against light, not convenience" },
      {
        kind: "p",
        text: "Interiors want mid-morning or mid-afternoon with blinds open and lamps on. Exteriors want the hour before sunset. Twilight exteriors want a twenty-minute window and are the single frame most likely to get a listing clicked. Shooting against the house's orientation rather than the calendar is why some confirmed times move by ninety minutes.",
      },
      { kind: "h2", text: "Thirty minutes of prep changes the images more than editing does" },
      {
        kind: "ol",
        items: [
          "Clear every surface — counters, nightstands, the top of the refrigerator",
          "Open all blinds and turn on every lamp, including ones that feel unnecessary",
          "Move cars off the driveway and out of the street view",
          "Hide bins, hoses, pet bowls, and anything with a visible brand name",
          "Have the sellers and pets out of the house for the session",
        ],
      },
      { kind: "h2", text: "Turnaround is part of the product" },
      {
        kind: "p",
        text: "Standard delivery is five to seven business days; a 30% rush returns stills and a tour inside 48 hours. For a property going live Thursday, the rush is usually the correct spend, because reels ready for the first weekend of showings is the whole point.",
      },
    ],
    faqs: [
      {
        q: "Do buyers actually watch property video?",
        a: "The ones who travel to a showing do, which is the segment that matters. Video does less for raw click volume and considerably more for qualifying who turns up — and for how the seller feels about your marketing.",
      },
      {
        q: "Is a 3D tour better than video?",
        a: "They do different jobs. A 3D tour lets a buyer explore; a video controls the story and the emotion. Buyers in-market use both, and the footage from a video shoot can usually feed a floor-plan or tour build as well.",
      },
      {
        q: "Should every listing get video?",
        a: "Every listing above the local median, and every listing where the lot or the location is the selling point. Below that, stills plus one aerial plus a vertical reel is usually the right spend.",
      },
    ],
    related: ["real-estate-video", "realtors", "property-managers", "drone-video"],
    articles: ["drone-video-what-to-know", "how-much-does-video-production-cost"],
  },

  {
    slug: "start-a-video-podcast",
    title: "How to Start a Video Podcast That Survives Episode Nine",
    description:
      "The recording setup, the clip strategy, and the post-production handoff that keeps a show publishing — plus what episode editing actually costs.",
    date: "2026-06-28",
    updated: "2026-12-01",
    category: "Process",
    readMinutes: 2,
    question: "What do you need to start a video podcast?",
    answer:
      "Two or three locked-off cameras, a dedicated audio recorder with a microphone per speaker rather than in-camera sound, a documented lighting setup, and a publishing commitment you intend to keep. Budget $350 per episode for editing and $75 per clip; most shows order three to five clips an episode, because clips are how anyone discovers a podcast.",
    blocks: [
      {
        kind: "p",
        text: "Almost every abandoned podcast was abandoned in post. The first few episodes are exciting, the editing backlog grows, a week gets skipped, and the skip becomes permanent.",
      },
      { kind: "h2", text: "Audio first, always" },
      {
        kind: "p",
        text: "Listeners forgive mediocre video and abandon bad audio within thirty seconds. A microphone per speaker into a dedicated recorder, not in-camera sound. If a budget forces a choice between a better camera and better sound, the sound wins every time, and it is not close.",
      },
      { kind: "h2", text: "Set it up once" },
      {
        kind: "ul",
        items: [
          "Two or three cameras locked off with consistent framing week to week",
          "A lighting configuration documented and marked on the floor",
          "A slate and a file-naming convention at the top of every take",
          "Interview setup at $150 and a lighting package at $200 — one-time help that removes a weekly tax",
        ],
      },
      { kind: "h2", text: "Clips are the marketing; the episode is the product" },
      {
        kind: "p",
        text: "Nobody discovers a show by stumbling onto a seventy-minute episode. They see a ninety-second clip, like the voice, and subscribe. Three to five self-contained captioned clips per episode is the minimum growth engine — and it is the part most hosts skip, because it is the part they hate making.",
      },
      { kind: "h2", text: "What the edit costs" },
      {
        kind: "table",
        caption: "Podcast post-production rates",
        head: ["Item", "Price"],
        rows: [
          ["Video episode edit (multicam, cleaned)", "$350"],
          ["Audio cleanup only", "$75"],
          ["Sound design, intro and stings", "$100"],
          ["Vertical clip edit", "$75 each"],
          ["Episode thumbnail", "$50"],
        ],
      },
      { kind: "h2", text: "Batch the recording, space the publishing" },
      {
        kind: "p",
        text: "Recording two or three episodes in one sitting and publishing weekly is how shows survive a busy month. Billing per episode rather than on a retainer means that pattern costs nothing extra, and the buffer is what prevents the first skipped week.",
      },
    ],
    faqs: [
      {
        q: "Can we record remotely?",
        a: "Yes. Send the separate participant tracks rather than the platform's combined export — per-speaker files are what make clean multicam cutting and proper levelling possible.",
      },
      {
        q: "How long should episodes be?",
        a: "As long as the conversation is good and no longer. Thirty to sixty minutes is typical; what matters more is consistency of length and release day, because that is what an audience builds a habit around.",
      },
      {
        q: "Do we need video at all?",
        a: "Video roughly doubles the discovery surface — YouTube search, Shorts, Reels, TikTok — from the same recording session. For a show trying to grow rather than serve an existing audience, it is the better investment.",
      },
    ],
    related: ["podcast-production", "podcasters", "video-editing", "youtubers-creators"],
    articles: ["how-much-does-video-editing-cost", "short-form-video-strategy-2026"],
  },

  {
    slug: "headshot-session-guide",
    title: "Professional Headshots: How to Prepare and What They Cost",
    description:
      "What to wear, how long each person needs, why consistency across a team matters more than any single photo, and what headshots cost per person.",
    date: "2026-06-05",
    updated: "2026-12-01",
    category: "Process",
    readMinutes: 2,
    question: "How much do professional headshots cost and how should you prepare?",
    answer:
      "Professional headshots are $100 per person, with additional retouching at $10 per image and an on-site station at an event $250. Each person needs ten to fifteen minutes for three usable looks. Prepare by wearing solid mid-tones with sleeves, bringing a second option, and treating it as the outfit you would wear to meet an important client.",
    blocks: [
      {
        kind: "p",
        text: "A headshot is not an art project, it is a system. The reason most team pages look unprofessional is not that any single photo is bad — it is that the background, crop, colour, and eye level change from person to person.",
      },
      { kind: "h2", text: "What to wear" },
      {
        kind: "ul",
        items: [
          "Solid mid-tones. Tight patterns and fine stripes fight the sensor and date quickly",
          "Sleeves. Bare shoulders read differently in a square crop than in person",
          "Something with structure at the shoulder, which is most of what reads as professional",
          "A second option in a different tone, so there is a choice without a second session",
          "Nothing brand new — clothes you have worn sit better and you will fidget less",
        ],
      },
      { kind: "h2", text: "Ten minutes is enough, with direction" },
      {
        kind: "p",
        text: "Most of your team will say they are bad at this. They are not; they have never been directed. Ten to fifteen minutes, specific instruction about weight and chin and hands, something to react to rather than a lens to stare into, and three looks to choose from is enough for almost anyone to get a frame they will actually use.",
      },
      { kind: "h2", text: "Consistency is the point" },
      {
        kind: "p",
        text: "One setup, one lens, one height, one grade, and a team page suddenly reads as one company. We document the configuration so that someone photographed next quarter still matches — which is what stops a leadership page from becoming an archaeological record of five different years.",
      },
      { kind: "h2", text: "What retouching should and should not do" },
      {
        kind: "p",
        text: "Remove the temporary and leave the person: stray hair, a blemish, a collar sitting wrong, sensor dust. Skin texture and face structure stay. A headshot that does not look like you fails at the one job it has, which is being recognised at the meeting you got because of it.",
      },
      {
        kind: "note",
        text: "An on-site station at a conference or all-hands is $250 and photographs a large group in one afternoon — which is how a complete, consistent library gets built without chasing calendars for six weeks.",
      },
    ],
    faqs: [
      {
        q: "How many photos do we get?",
        a: "Three finished looks per person, plus the full gallery of usable frames so individuals can choose a favourite we did not pick. Extra retouching is $10 per image, so you pay only for what gets used.",
      },
      {
        q: "Office or studio?",
        a: "Usually your office. We bring the full setup, need about ten feet of space and a power outlet, and work out of a room nobody is using — which costs your team minutes rather than half a day.",
      },
      {
        q: "How often should headshots be redone?",
        a: "Every three to four years, or after any significant change in appearance. More useful than redoing everyone is keeping the setup documented so new hires match the existing set.",
      },
    ],
    related: ["headshots", "photography", "hr-recruiting", "corporate-video"],
    articles: ["internal-communications-video-guide", "how-much-does-video-production-cost"],
  },

  {
    slug: "social-media-content-calendar-guide",
    title: "Building a Social Content Calendar You Can Actually Keep",
    description:
      "How to build a content calendar from pillars rather than ideas, what cadence is realistic, and how to plan a month of posts against one shoot day.",
    date: "2026-05-11",
    updated: "2026-12-01",
    category: "Social Media",
    readMinutes: 2,
    question: "How do you build a social media content calendar?",
    answer:
      "Start from three to five content pillars, each with a repeatable format rather than a one-off idea. Set a cadence production can sustain — three to five posts a week beats daily abandoned in month one. Map it to real business events: seasons, launches, hiring pushes, quiet months. Then book one shoot day a month and shoot against the whole month's list. Calendar planning is $300 a month.",
    blocks: [
      {
        kind: "p",
        text: "Most content calendars are a list of ideas with dates attached, which is why they last three weeks. A calendar that survives is built from formats, not ideas, because a format can be refilled and an idea cannot.",
      },
      { kind: "h2", text: "Pillars, not posts" },
      {
        kind: "p",
        text: "A pillar is a repeatable format with a reason to exist: behind the work, customer result, team introduction, question answered, this-versus-that. Three to five of them produce a year of content without anyone having a new idea, because each one is a slot to fill rather than an invention.",
      },
      { kind: "h2", text: "Pick a cadence production can feed" },
      {
        kind: "p",
        text: "Three to five posts a week sustained for six months beats daily posting abandoned in week four, every time. Work backwards: if a half-day shoot yields eight to twelve pieces, a monthly shoot supports roughly three produced posts a week, with reposts and stills filling the rest.",
      },
      { kind: "h2", text: "Map it to things that are actually happening" },
      {
        kind: "ul",
        items: [
          "Seasons and weather, which matter more than most brands admit",
          "Launches, menu changes, new hires, anniversaries, awards",
          "Hiring pushes, because recruiting content performs on the same channels",
          "The quiet months, which need planning furthest in advance",
        ],
      },
      { kind: "h2", text: "Approve the month before it starts" },
      {
        kind: "p",
        text: "A calendar approved in advance converts social from a daily decision into an execution task. Copy, asset, and format per post, signed off once, then uploaded at $20 a post and scheduled at $10. The approval step is also where a brand voice actually gets enforced, rather than relitigated weekly.",
      },
      { kind: "h2", text: "Review monthly, change one thing" },
      {
        kind: "p",
        text: "A $200 monthly report should name which pillar performed, which hook format held attention, what saves and shares say about intent, and what next month changes as a result. If the report does not change the next calendar, it is decoration.",
      },
    ],
    faqs: [
      {
        q: "How far ahead should a calendar be planned?",
        a: "One month approved and one month sketched. Further ahead than that and it stops surviving contact with reality; closer and you are producing under pressure, which is where quality goes.",
      },
      {
        q: "What ratio of produced to simple content?",
        a: "Roughly one produced piece to two simpler ones. Produced video carries the brand, and stills, reposts, and text carry the cadence. Trying to make every post a production is how calendars die.",
      },
      {
        q: "Who should write the captions?",
        a: "Whoever can write in the brand's voice consistently, which is often not the person who owns the channel. What matters more is that captions are written with the post rather than at the moment of publishing.",
      },
    ],
    related: ["social-media-management", "social-media-video", "restaurant-owners", "franchise-marketers"],
    articles: ["short-form-video-strategy-2026", "restaurant-video-marketing"],
  },

  {
    slug: "hybrid-event-video-guide",
    title: "Hybrid Event Video: Streaming It and Still Having Assets After",
    description:
      "Why the remote audience leaves, what a stream actually needs technically, and why the recording is worth more than the live viewership.",
    date: "2026-04-24",
    updated: "2026-12-01",
    category: "Process",
    readMinutes: 2,
    question: "What does a hybrid event livestream need?",
    answer:
      "A wired internet drop with tested upload speed, audio taken from the house board with an independent backup recorder, multicam switching, slides keyed in as a clean source rather than filmed off a screen, and a local full-quality recording running in parallel. Stream setup is $500 plus crew; a typical half-day single-room webcast runs $1,400 to $2,500.",
    blocks: [
      {
        kind: "p",
        text: "The people in the room have context, sightlines, and a reason to stay. The people watching remotely have none of those and a tab full of alternatives. A stream that is one wide shot of a stage loses them in minutes.",
      },
      { kind: "h2", text: "What closes the gap" },
      {
        kind: "ul",
        items: [
          "Multicam switching, so the frame changes with the content",
          "Slides keyed in as a clean digital source, never pointed at a projector",
          "Named lower thirds, because remote viewers missed the introduction",
          "A moderator who reads remote questions aloud, which is the single biggest lever",
        ],
      },
      { kind: "h2", text: "Streams fail in two places" },
      {
        kind: "p",
        text: "Sound and connection. Audio comes from the house board with an independent backup recorder; the uplink is wired or bonded rather than venue wifi; and a local full-quality recording runs in parallel with the compressed stream. That last choice means a dropped connection costs live viewers but never costs the recording that becomes the asset.",
      },
      { kind: "h2", text: "The recording is the real deliverable" },
      {
        kind: "p",
        text: "Live viewership is almost always a fraction of eventual views. The chaptered replay, the ninety-second recap, and the per-speaker clips are what get shared, embedded in follow-up emails, and sent to everyone who registered and did not attend. Budget the edit when you budget the stream, or you will own a four-hour file and no assets.",
      },
      { kind: "h2", text: "What to confirm with the venue, a week out" },
      {
        kind: "ol",
        items: [
          "A wired internet drop, with the actual upload speed tested rather than quoted",
          "Access to the house audio board and what form the feed takes",
          "Load-in time before doors, and power at every camera position",
          "A run of show with names spelled correctly and titles confirmed",
          "Who is responsible for room sound and projection, if it is not you",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you stream to more than one platform at once?",
        a: "Yes — YouTube, LinkedIn, Facebook, a webinar platform, or a private player simultaneously. Each destination has its own aspect and bitrate preferences, which get set rather than sending one identical feed everywhere.",
      },
      {
        q: "How many cameras does a single-room event need?",
        a: "Two as a minimum: a wide for safety and a closer frame for the speaker. Three is better when there are slides and a panel, because the cut needs somewhere to go while the wide resets.",
      },
      {
        q: "Should we stream at all if attendance will be low?",
        a: "Stream for the recording, not the live audience. Even with a handful of live viewers, the replay and the speaker clips justify the setup — and those are the assets that sell next year's event.",
      },
    ],
    related: ["livestream-production", "event-coordinators", "corporate-communications", "glen-allen-va"],
    articles: ["event-content-checklist", "internal-communications-video-guide"],
  },

  {
    slug: "event-content-checklist",
    title: "The Event Content Checklist: What to Capture and Why",
    description:
      "A shot list for coordinators and planners — the moments, the sponsor coverage, the details, and the same-day assets that make an event pay for itself twice.",
    date: "2026-03-30",
    updated: "2026-12-01",
    category: "Process",
    readMinutes: 2,
    question: "What should be photographed at a corporate event?",
    answer:
      "Six categories: key program moments from the run of show, guest candids showing the room as it felt, details and decor the team spent months on, sponsor activations and signage per tier, speaker and award coverage, and the VIPs named in advance. Add a same-day social select set when the content needs to post while the event is still news.",
    blocks: [
      {
        kind: "p",
        text: "Event coverage is judged on whether the sponsor saw their logo, whether the recap moved next year's ticket sales, and whether the post-event report had evidence in it. Pretty photos are necessary and not sufficient.",
      },
      { kind: "h2", text: "The six categories" },
      {
        kind: "ul",
        items: [
          "Program moments — the two or three things from the run of show that cannot be missed",
          "Guest candids — arrivals, conversations, reactions; the room as it actually felt",
          "Details and decor — tablescapes, staging, florals, environmental graphics, step-and-repeats",
          "Sponsor coverage — activations and signage, shot per tier to match what each one paid for",
          "Speaker and award coverage — podium, panel, and the moment the award changes hands",
          "Named VIPs — board members and honourees, identified in advance with a face to match",
        ],
      },
      { kind: "h2", text: "What the coordinator needs to supply" },
      {
        kind: "p",
        text: "A run of show, a shot priority list, the sponsor tiers, the names of the five people who must be photographed, and where the content is going. That last one changes everything: a gallery for the annual report is a different shoot from assets for a feed that needs posting tonight.",
      },
      { kind: "h2", text: "Decide the posting speed before the event" },
      {
        kind: "p",
        text: "A conference recap published Thursday afternoon reaches the people still in the building. The same recap published the following Tuesday is an archive. Same-day social selects are $200 and 24 to 48 hour photo selects $150 — cheap relative to what the timing buys, and entirely skippable for an event whose content is for a report.",
      },
      { kind: "h2", text: "How many shooters" },
      {
        kind: "p",
        text: "One photographer covers a single-room event of around 300 people adequately. Two is right when there are concurrent sessions, a separate reception space, or a step-and-repeat that has to be staffed continuously. On a booked package, an additional photographer is $300 and an additional videographer $400.",
      },
      {
        kind: "note",
        text: "Flag anyone who does not want to be photographed at the briefing, or have registration flag them. A no-photo list is far easier to work from than a removal request afterwards.",
      },
    ],
    faqs: [
      {
        q: "How soon do we get the photos?",
        a: "Three to seven business days depending on the package, delivered to an online gallery. Same-day social selects are $200 and 24 to 48 hour selects $150 when the timing is part of the campaign.",
      },
      {
        q: "Is a recap video worth it for a small event?",
        a: "Usually yes, because it is the asset that sells the next one. A 30 to 45 second vertical recap is included from the $850 package and does more for next year's registration than the full gallery does.",
      },
      {
        q: "What about an on-site headshot station?",
        a: "At $250 it is consistently the most used activation at member and corporate events. Attendees get something they personally want, and you get a complete, consistent portrait library in one afternoon.",
      },
    ],
    related: ["event-coordinators", "wedding-planners", "nonprofit-directors", "venue-managers"],
    articles: ["hybrid-event-video-guide", "nonprofit-video-fundraising"],
  },

  {
    slug: "nonprofit-video-fundraising",
    title: "Nonprofit Video That Raises Money",
    description:
      "Why the organizational overview film raises nothing, what a beneficiary story needs to do instead, and how to plan one production against the whole development calendar.",
    date: "2026-03-12",
    updated: "2026-12-01",
    category: "Strategy",
    readMinutes: 2,
    question: "What kind of nonprofit video raises the most money?",
    answer:
      "A single beneficiary story, two to three minutes, specific enough that a donor pictures one person rather than a population. It consistently outperforms organizational overview films, because giving is triggered by identifiable need rather than scale. Budget one $900 shoot day, screen it at the gala, then cut a 60-second year-end appeal and three vertical clips from the same footage.",
    blocks: [
      {
        kind: "p",
        text: "Most nonprofit video is an organizational summary: history, programs, statistics, a board member explaining the model. It is accurate, and it raises nothing, because people do not give to systems.",
      },
      { kind: "h2", text: "One person, one situation, one change" },
      {
        kind: "p",
        text: "Told without narration explaining what to feel. The specificity is the mechanism: a donor who can picture one person gives; a donor shown a population estimates and moves on. That is not a storytelling preference, it is how the decision works.",
      },
      { kind: "h2", text: "Plan one production against the whole calendar" },
      {
        kind: "ul",
        items: [
          "Gala or luncheon screen film, mixed to play in a room with imperfect audio",
          "A 60-second year-end appeal cut with an on-screen ask and giving URL",
          "Three vertical clips for the giving-day push",
          "Grant-report documentation: program footage with dates and outcomes attached",
        ],
      },
      { kind: "h2", text: "Dignity is a production decision" },
      {
        kind: "p",
        text: "Beneficiary stories go wrong when the subject is lit, framed, and scored as a victim. Interview people as experts on their own lives, get written consent before publication, let them see the cut first, and decline footage that would serve the appeal at the cost of the person in it. That is also the version that holds up when a reporter asks about it.",
      },
      { kind: "h2", text: "What to cut if the budget is small" },
      {
        kind: "p",
        text: "Cut the number of films, not the quality of one. One $900 shoot day producing a single strong story plus its derivative cuts does more than four cheaper pieces spread across the year. The temptation is always the opposite, because four assets feels like more progress than one.",
      },
      { kind: "h2", text: "Where the film actually gets used" },
      {
        kind: "p",
        text: "The gala screen gets the credit, but the highest-return placements are the major-gift meeting and the renewal conversation, where a two-minute film does work a case statement cannot. Build the cut knowing it will be watched on a laptop across a table, not only projected in a ballroom.",
      },
    ],
    faqs: [
      {
        q: "How do we find the right story?",
        a: "Ask program staff who they still think about. The story that a case manager tells unprompted is almost always the one that will move a donor, and it is far better sourced than anything a marketing committee selects.",
      },
      {
        q: "Do we need consent even if the person is enthusiastic?",
        a: "Yes, written, before publication, and with guardian consent where applicable. Enthusiasm in the room is not the same as informed agreement about a film that may be online for years.",
      },
      {
        q: "Can one film serve both fundraising and recruiting?",
        a: "Partly. The emotional core transfers, but the ask does not, so plan for separate cuts from the same footage rather than one film attempting both jobs.",
      },
    ],
    related: ["nonprofit-directors", "testimonial-videos", "event-coordinators", "washington-dc"],
    articles: ["event-content-checklist", "why-every-business-needs-a-brand-film"],
  },

  {
    slug: "restaurant-video-marketing",
    title: "Restaurant Video Marketing That Fills Tables",
    description:
      "Why texture and sound beat cinematography for food content, when to shoot without disrupting service, and why your map profile photos may matter more than your website.",
    date: "2026-02-20",
    updated: "2026-12-01",
    category: "Social Media",
    readMinutes: 2,
    question: "What kind of video content fills restaurant tables?",
    answer:
      "Short vertical video of food being made and plated, posted consistently. Diners decide with their eyes on Instagram, TikTok, and Google hours before choosing a table, and appetite is a texture-and-sound response rather than a cinematography one. One half-day shoot a month from $1,400 produces four to eight reels plus stills, timed to menu changes and seasons.",
    blocks: [
      {
        kind: "p",
        text: "Slow-motion pours and moody plate shots do well in a portfolio. What fills tables is specificity: the knife going through it, the cheese pull, the sear, the sauce hitting the pan, a server naming the dish, the room when it is full.",
      },
      { kind: "h2", text: "Shoot pre-service" },
      {
        kind: "p",
        text: "The kitchen plates to order for camera, the room is clean, and nobody is waiting on a table. Mid-afternoon between lunch and dinner works for most kitchens, and a planned shot list keeps the whole session to two to four hours — which means a month of content for a fraction of a lost service.",
      },
      { kind: "h2", text: "Your map profile is a visual channel" },
      {
        kind: "p",
        text: "Most restaurant discovery now happens in a map result rather than a website visit. That makes the photo set on your profile one of the highest-return assets you can own: an exterior so people recognise the door, an interior so they know what they are walking into, and ten good dish images. All of it shot in the same session as the video.",
      },
      { kind: "h2", text: "Use the calendar you already have" },
      {
        kind: "ul",
        items: [
          "Menu changes and seasonal produce",
          "Holidays, and the private-dining enquiries that follow them",
          "Signature dishes — one film per item worth driving across town for",
          "Kitchen and chef stories, which justify a higher price point",
          "Events and buyouts, which are the highest-margin bookings you take",
        ],
      },
      { kind: "h2", text: "Do not style beyond what you serve" },
      {
        kind: "p",
        text: "Food styling that beats the plate a guest receives generates a disappointed first visit and a review that says so. Shoot the real dish, lit properly. The gap between the photo and the plate is the only food-content mistake that actively costs money.",
      },
    ],
    faqs: [
      {
        q: "Do we need the chef on camera?",
        a: "Not necessarily, though hands and the pass are essential. Chef interviews are the strongest trust content a restaurant has, but a full month of reels can be produced with nobody speaking at all.",
      },
      {
        q: "How often should a restaurant post video?",
        a: "Three to five times a week across platforms, with produced video making up roughly a third and stills, reposts, and stories carrying the rest. One monthly shoot supports that comfortably.",
      },
      {
        q: "Is it worth paying for someone to answer comments?",
        a: "For a restaurant, yes. Unanswered questions in comments and DMs are reservations lost, and community management at $50 an hour is cheap relative to a table.",
      },
    ],
    related: ["restaurant-owners", "social-media-video", "photography", "short-pump-va"],
    articles: ["social-media-content-calendar-guide", "short-form-video-strategy-2026"],
  },

  {
    slug: "contractor-video-marketing",
    title: "Contractor Video Marketing: Turn Finished Jobs Into Proof",
    description:
      "Why your best marketing asset disappears the day you hand over the keys, how to shoot a completion-day job-site package, and what it costs per site.",
    date: "2026-01-28",
    updated: "2026-12-01",
    category: "Strategy",
    readMinutes: 2,
    question: "What video should a contractor or home-service business produce?",
    answer:
      "A completion-day job-site package: an aerial before-and-after from the same position, a short walkthrough of the finished work, crew-at-work footage, and a homeowner testimonial. One visit produces a month of content and a permanent proof asset. A half-day shoot is $500, drone footage $300, and a finished testimonial $250.",
    blocks: [
      {
        kind: "p",
        text: "Your best marketing asset — the quality of your work — disappears the day you hand over the keys. Word of mouth does not scale, and a photo taken on a phone at dusk does not carry it.",
      },
      { kind: "h2", text: "Shoot on completion day" },
      {
        kind: "p",
        text: "The site is clean, the work is finished, and the homeowner is usually available and pleased. That is the one day all three conditions hold, which is why it is worth scheduling the shoot rather than hoping someone remembers to take pictures.",
      },
      { kind: "h2", text: "The job-site package" },
      {
        kind: "ul",
        items: [
          "Aerial before-and-after from the same position — the single most persuasive pairing available",
          "A 60 to 90 second walkthrough of the finished work",
          "Crew-at-work footage shot around the real sequence rather than staged",
          "A homeowner testimonial, which is usually the most valuable thing on the site",
          "Detail stills for the website, the proposal deck, and the map profile",
        ],
      },
      { kind: "h2", text: "Batch the sites" },
      {
        kind: "p",
        text: "Three or four sites in one $900 day, each getting stills, aerial, and a short walkthrough, is a quarter of content from a single booking. Shooting one site per visit means paying travel and setup four times for the same output.",
      },
      { kind: "h2", text: "Get the releases" },
      {
        kind: "p",
        text: "A written release covering the property and any faces, collected on the day. Many homeowners are happy to give a testimonial as well if asked while they are standing in a finished project they are pleased with — which is a very different conversation from a phone call six weeks later.",
      },
      { kind: "h2", text: "Where it gets used" },
      {
        kind: "p",
        text: "Estimates and proposals first, where a video of a comparable job closes better than a reference list. Then paid local campaigns, where before-and-afters consistently outperform brand creative. Then recruiting, because trades hire on the same channels they sell on.",
      },
    ],
    faqs: [
      {
        q: "Will homeowners agree to be filmed?",
        a: "More often than contractors expect, especially on completion day. They agree to the property being filmed in writing, and many volunteer a testimonial unprompted once they see the finished work.",
      },
      {
        q: "Is drone necessary?",
        a: "For roofing, hardscaping, pools, and anything involving a lot, yes — the before-and-after from the air is the shot that sells. For interior remodelling it adds context but is not the core asset.",
      },
      {
        q: "How much content does one job site produce?",
        a: "Realistically a walkthrough, two or three verticals, a testimonial cut, and a dozen stills. Across three sites in one day, that is a month of posting plus permanent proof assets for every future estimate.",
      },
    ],
    related: ["chesterfield-va", "testimonial-videos", "drone-video", "midlothian-va"],
    articles: ["real-estate-video-guide", "why-every-business-needs-a-brand-film"],
  },

  ...BUYING_ARTICLES,
];

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
