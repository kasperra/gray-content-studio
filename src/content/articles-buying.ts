import type { BlogPost } from "./articles";

/* ============================================================
   BUYER ARTICLES — /blog/<slug>

   Written for someone about to hire: how to choose, compare, brief,
   prepare and get permission. articles.ts spreads these into
   BLOG_POSTS, so everything downstream treats them like any other
   article. The import above is type-only, which keeps the two files
   from forming a runtime cycle.

   Worked examples add up from modules/pricing/data.ts. If a rate
   changes there, search this file for the old number.

   The permit article quotes City of Richmond fees read from rva.gov
   on 2026-12-23. Re-check them when revising it.
   ============================================================ */

const DATE = "2026-12-23";

export const BUYING_ARTICLES: BlogPost[] = [
  {
    slug: "how-to-choose-a-video-production-company",
    title: "How to Choose a Video Production Company",
    description:
      "Ten questions to ask before you hire a video production company, what a good answer sounds like, and the warning signs that show up before the contract does.",
    date: DATE,
    category: "Hiring",
    readMinutes: 3,
    question: "How do you choose a video production company?",
    answer:
      "Shortlist three companies, then compare them on five things: finished work similar to yours, an itemized quote, who will actually be on set, the number of revision rounds, and who owns the footage. Ask each one the same questions in writing. A company that cannot explain its price or name the people doing the work is a risk regardless of how good its reel looks.",
    blocks: [
      { kind: "p", text: "A showreel tells you what a company's best thirty seconds looks like. It does not tell you whether they reply to email, whether the person who impressed you will be there on the day, or what happens when you dislike the first cut. Those are the things that decide whether a project goes well, and you can find them all out before signing." },
      { kind: "h2", text: "Ten questions worth asking" },
      { kind: "ol", items: [
        "Can I see two complete videos like the one I need, not a reel?",
        "Who will direct, film and edit this, and are they employees or subcontractors?",
        "What is in this quote, line by line?",
        "What would make the price go up?",
        "How many revision rounds are included, and what does another cost?",
        "Who owns the finished video, and can I get the raw footage?",
        "Are the music, fonts and stock footage licensed for paid advertising?",
        "Can you provide a certificate of insurance?",
        "What do you need from us, and by when?",
        "What happens if somebody is ill or the weather turns?",
      ] },
      { kind: "h2", text: "What good answers sound like" },
      { kind: "p", text: "Good answers are specific and slightly boring. \"One revision round is included and each extra round is $75\" is a good answer. \"We'll keep going until you're happy\" sounds generous, yet it usually means nobody has thought about it, and the limit will appear when you reach it." },
      { kind: "h2", text: "Warning signs" },
      { kind: "ul", items: [
        "A single total with no breakdown, or a price that arrives only after you reveal your budget",
        "Portfolio pieces where the company's actual role is vague",
        "Guaranteed views, leads or sales, which no production company controls",
        "No questions about your audience or where the video will be shown",
        "Silence on usage rights until you ask",
      ] },
      { kind: "h2", text: "When a directory listing helps, and when it does not" },
      { kind: "p", text: "Directories are useful for building a list and reading reviews. Their rankings can include paid placement, and rates shown there are often self-reported ranges. Use them to find names, then judge each company on its own site and its own quote." },
      { kind: "h2", text: "Hold us to the same test" },
      { kind: "p", text: "Our whole rate card is public, one revision round is included, final videos are yours, and raw footage is available for $200. If another studio answers these ten questions better for your particular project, hire them." },
    ],
    faqs: [
      { q: "How many video production quotes should I get?", a: "Three is enough. Fewer gives you no sense of the range, and more tends to slow the decision without improving it. Send all three the same written brief so you are comparing the same job." },
      { q: "Does the company need experience in my industry?", a: "It helps in regulated or hazardous settings, where process matters. For most projects, experience with the format matters more. Someone who makes excellent interviews can interview a dentist or a machinist." },
      { q: "Should I hire a local video production company?", a: "For anything filmed at your premises, local usually saves money on travel and makes a return visit practical. For animation or editing from existing footage, location makes almost no difference." },
    ],
    related: ["video-production", "marketing-directors", "richmond-va"],
    articles: ["video-production-process-explained", "videographer-vs-production-company", "how-to-compare-video-production-quotes"],
  },

  {
    slug: "videographer-vs-production-company",
    title: "Videographer or Production Company: Which Do You Need?",
    description:
      "The real difference between hiring a videographer and hiring a production company, with prices for each and a simple way to decide which one your project needs.",
    date: DATE,
    category: "Hiring",
    readMinutes: 2,
    question: "What is the difference between a videographer and a video production company?",
    answer:
      "A videographer is one person who films, and often edits. A production company supplies a team and takes responsibility for the result, from script to final delivery. Hire a videographer for a known, simple job such as one interview or a short event, at roughly $500 for a half day. Hire a company when the job needs a script, several locations, multiple approvers or a deadline that cannot slip.",
    blocks: [
      { kind: "p", text: "Neither option is better in general. They solve different problems, and most disappointment comes from buying one while expecting the other." },
      { kind: "h2", text: "Side by side" },
      { kind: "table", caption: "Videographer compared with a production company", head: ["What you need", "Videographer", "Company"], rows: [
        ["One interview or a short event", "Good fit", "Often more than you need"],
        ["Script and creative direction", "Sometimes", "Included or quoted"],
        ["Two things filmed at once", "Not possible", "Add a second operator"],
        ["Cover if someone is ill", "Usually none", "Expected"],
        ["Several approvers", "Hard work", "Built into the process"],
      ] },
      { kind: "h2", text: "The hidden job is producing" },
      { kind: "p", text: "When you hire only a camera operator, somebody still has to write the questions, book the room, chase the releases, plan the order of the day and make decisions when it changes. If that person is you, include your own hours in the cost. If you have done it before and enjoy it, you will save real money." },
      { kind: "h2", text: "Four questions that settle it" },
      { kind: "ol", items: [
        "Could you describe the finished video in two sentences today? If not, you need help before the camera comes out.",
        "Can the shoot be repeated if it goes wrong? If not, pay for backup.",
        "How many people must approve it? More than two calls for a managed review.",
        "Will you be running paid advertising behind it? If so, licensing and versions matter from the start.",
      ] },
      { kind: "h2", text: "The middle option" },
      { kind: "p", text: "You do not have to buy the entire service. On our rate card a half day with one videographer is $500, and you can add only what the job lacks: a shot list for $100, a script for $150, lighting for $200 or professional audio for $150. That suits a business with a clear idea and nobody to run the day." },
    ],
    faqs: [
      { q: "Is a freelance videographer cheaper than a company?", a: "For a single simple shoot, usually. The gap narrows once editing, music licensing, insurance and revisions are included, so compare the finished price instead of the day rate." },
      { q: "Can a videographer also take photos on the same day?", a: "One person can do some of both, but each suffers when things happen quickly. For anything that matters, add a photographer. On our card that is $600 for the day." },
      { q: "Can I start with a videographer and upgrade later?", a: "Yes. Ask for the original footage from the first job, since a later team can only reuse what you have kept. Filming in 4K with clean audio makes that much more likely to work." },
    ],
    related: ["video-production", "photoshoot-producers", "corporate-video"],
    articles: ["video-production-process-explained", "videographer-day-rate-explained", "how-to-choose-a-video-production-company"],
  },

  {
    slug: "how-to-compare-video-production-quotes",
    title: "How to Compare Video Production Quotes Fairly",
    description:
      "Three quotes for the same video can differ by thousands. Here is how to line them up, find what is missing, and work out which one is actually cheapest.",
    date: DATE,
    category: "Hiring",
    readMinutes: 2,
    question: "How do you compare video production quotes?",
    answer:
      "Put every quote into the same rows: planning, shoot days, crew, equipment, editing, music, revisions, versions, travel and usage rights. Mark each as included, extra or not mentioned, then ask about every blank. The lowest total often leaves out editing hours, licensing or revisions. Compare the cost of the finished set of files you need, never the cost of the shoot day alone.",
    blocks: [
      { kind: "p", text: "Two quotes for \"a two-minute company video\" can both be honest and still be thousands apart, because they describe different jobs. The work is in making them describe the same one." },
      { kind: "h2", text: "The comparison sheet" },
      { kind: "table", caption: "Lines to check on every video quote", head: ["Line", "What to ask"], rows: [
        ["Planning", "Is a script or shot list included?"],
        ["Shoot", "How many hours, and what is overtime?"],
        ["Crew", "How many people, doing what?"],
        ["Editing", "How many hours are assumed?"],
        ["Music", "Licensed for paid ads?"],
        ["Revisions", "How many rounds, then how much?"],
        ["Versions", "Which lengths and shapes?"],
        ["Ownership", "Finals only, or raw footage?"],
      ] },
      { kind: "h2", text: "A worked example" },
      { kind: "p", text: "Say you want a customer story with an interview and some footage of the business. Built from our public rates it looks like this." },
      { kind: "table", caption: "Example quote for a customer story", head: ["Item", "Price"], rows: [
        ["Shot list", "$100"],
        ["Half-day videographer", "$500"],
        ["Lighting package", "$200"],
        ["Professional audio", "$150"],
        ["Advanced editing, 8 hours", "$1,000"],
        ["Licensed music", "$50"],
        ["Captions", "$50"],
        ["Two vertical conversions", "$70"],
        ["Total", "$2,120"],
      ] },
      { kind: "p", text: "A competing quote of $1,200 may be better value. It may also cover the shoot and a basic edit, with music, captions and vertical versions left for later. You cannot tell from the total, and a decent company will happily tell you if asked." },
      { kind: "h2", text: "Costs that arrive late" },
      { kind: "ul", items: [
        "Extra revision rounds once the included one is used",
        "Travel, parking and overnight stays",
        "Rush fees, which on our card are 30% for 48 hours and 50% for same day",
        "Raw footage, commonly charged separately",
        "Renewing a music or talent license after a year",
      ] },
      { kind: "h2", text: "Negotiate scope, not rates" },
      { kind: "p", text: "If a quote is over budget, ask what could be removed with the least harm. Dropping a location, filming two videos on one day or cutting a graphics sequence saves real money. Squeezing the rate usually means fewer editing hours, and you will see that on screen." },
    ],
    faqs: [
      { q: "Why is one video quote so much lower than the others?", a: "Normally because something is missing, most often editing hours, licensing or revisions. Occasionally the company is new or simply efficient. Ask them to walk through the lines and the reason will become clear quickly." },
      { q: "Should I tell a production company my budget?", a: "A range is helpful, because it lets them propose something realistic. If you worry it will set the price, ask for published or itemized rates first and share your range afterward." },
      { q: "What deposit is normal for video production?", a: "Half up front is common, with the balance due on delivery. The deposit reserves the crew and dates. Be careful with anyone who asks for the full amount before a shoot has been scheduled." },
    ],
    related: ["washington-dc", "video-production", "advertising-managers", "financial-firms"],
    articles: ["how-much-does-video-production-cost", "how-to-write-a-video-production-brief"],
  },

  {
    slug: "how-to-write-a-video-production-brief",
    title: "How to Write a Video Production Brief (With a Template)",
    description:
      "A one-page video brief you can copy, with an example for each line. It gets you comparable quotes, fewer revisions and a video that does what you wanted.",
    date: DATE,
    category: "Hiring",
    readMinutes: 2,
    question: "What should a video production brief include?",
    answer:
      "A useful brief fits on one page and covers nine things: the goal, the audience, the one message, where the video will be shown, length and format, what must appear, who approves it, the deadline and the budget range. Add two example videos with a note on what you like about each. Leave the creative treatment to the production team.",
    blocks: [
      { kind: "p", text: "Most briefs are either one sentence or eleven pages. The first gets you guesses and the second gets skimmed. One page, answered honestly, is enough for a proper quote." },
      { kind: "h2", text: "The template" },
      { kind: "p", text: "Copy this list and write a sentence or two after each heading." },
      { kind: "ol", items: [
        "Goal: what should be different after people watch? For example, more applicants for second shift.",
        "Audience: one kind of person. For example, machinists within 30 miles who already have a job.",
        "Message: the single thing they should remember.",
        "Placement: careers page, trade-show screen, paid social, all three.",
        "Length and format: a 90-second main cut plus two vertical clips.",
        "Must include: people, places, products, logos, legal wording.",
        "Approvals: who comments, and the one person who decides.",
        "Deadline: the real date, and what happens on it.",
        "Budget: a range you are comfortable with.",
      ] },
      { kind: "h2", text: "The line people get wrong" },
      { kind: "p", text: "It is the goal. \"Raise awareness\" cannot be filmed or measured. \"Give the sales team something to send after a first call\" can. If you can say who will press send and to whom, the script almost writes itself." },
      { kind: "h2", text: "Use examples carefully" },
      { kind: "p", text: "Reference videos are the fastest way to describe tone, as long as you say what you like. Is it the pace, the lighting, the honesty of the interview? Without that note, a team may copy the one element you did not care about. It also helps to include one example you dislike." },
      { kind: "h2", text: "What to leave out" },
      { kind: "ul", items: [
        "Shot-by-shot instructions, unless you have a storyboard you are committed to",
        "Several audiences. Two audiences usually means two versions",
        "Internal history about why the last video failed, beyond a line on what to avoid",
        "Every fact about the company. Link to a page instead",
      ] },
      { kind: "note", text: "Not ready to write one? A pre-production consultation is $150, and working through these nine lines together is a good use of it." },
    ],
    faqs: [
      { q: "How long should a video brief be?", a: "One page. If it runs longer, the extra material is probably background that can be linked. A short brief also shows whether you have agreed internally on what the video is for." },
      { q: "Do I need a script before contacting a production company?", a: "No. A clear goal and audience are more useful at that stage. Scripts written before anyone has thought about pictures tend to be too long, and are normally rewritten." },
      { q: "Who should approve a video in our company?", a: "Collect comments from as many people as you need, and give one person the final decision. Name them in the brief. Projects stall when two people with equal authority disagree about a finished edit." },
    ],
    related: ["corporate-video", "explainer-videos", "manufacturers"],
    articles: ["how-to-compare-video-production-quotes", "video-production-process-explained"],
  },

  {
    slug: "videographer-day-rate-explained",
    title: "Videographer Day Rates: What You Get for the Money",
    description:
      "What a videographer's half-day and full-day rate includes, what it leaves out, and how to work out whether you need four hours or eight.",
    date: DATE,
    category: "Pricing",
    readMinutes: 2,
    question: "How much is a videographer day rate and what does it include?",
    answer:
      "Our day rate is $900 for up to eight hours and $500 for a half day of up to four. It covers a professional videographer with camera equipment on site. Lighting is $200, professional audio $150 and a second operator $500. Editing is charged separately at $75 to $125 per hour, so a day rate is never the cost of a finished video.",
    blocks: [
      { kind: "h2", text: "What the day covers" },
      { kind: "p", text: "The clock covers time on site, including setting up and packing down. That surprises people. A four-hour booking with 45 minutes of setup and 30 minutes to pack leaves less than three hours of filming, so the schedule should be built around that figure." },
      { kind: "h2", text: "Common additions" },
      { kind: "table", caption: "Additions to a shoot day", head: ["Addition", "Price"], rows: [
        ["Lighting package", "$200"],
        ["Professional audio", "$150"],
        ["Teleprompter", "$125"],
        ["Gimbal operation", "$100"],
        ["Drone footage", "$300"],
        ["Second camera operator", "$500"],
        ["Photographer", "$600"],
      ] },
      { kind: "h2", text: "Half day or full day?" },
      { kind: "p", text: "A half day suits one location and one purpose: two or three interviews, or a batch of short social clips. Move to a full day when there are two locations, more than three people to interview, or both interviews and footage of the business at work. Two half days cost $1,000 against $900 for a full one, and you pay for setup twice." },
      { kind: "h2", text: "What wastes a shoot day" },
      { kind: "ul", items: [
        "People who have not been told when they are needed",
        "A room that has not been checked for noise, usually air conditioning",
        "Moving between buildings for a shot that could be done in the first",
        "Decisions about wording that should have been made last week",
        "No lunch plan, which costs an hour",
      ] },
      { kind: "h2", text: "Getting more from the same rate" },
      { kind: "p", text: "The crew costs the same whether you leave with one video or ten. List everything you might need in the next six months and see what can be filmed in the same room. An extra question at the end of each interview often becomes a separate clip for almost nothing." },
    ],
    faqs: [
      { q: "What happens if a shoot runs over the booked time?", a: "Agree it beforehand. If a half day looks tight, book the full day, since the difference is $400 and nobody has to rush the last interview. Ask any crew to raise it during the shoot, before time runs out, and not on the invoice." },
      { q: "Is travel included in a day rate?", a: "The first 25 round-trip miles are included with ours, and further travel is $0.75 per mile. An overnight stay is $250 per night where a distant shoot needs one." },
      { q: "Can I book a videographer for only one hour?", a: "The shortest booking for general filming is the half day, because travel and setup take much the same time regardless. For events, photography is available at $150 per hour and coverage at $175 per hour." },
    ],
    related: ["video-production", "video-editing", "photoshoot-producers"],
    articles: ["how-much-does-video-editing-cost", "how-to-prepare-for-a-video-shoot"],
  },

  {
    slug: "how-much-does-event-photography-cost",
    title: "How Much Does Event Photography Cost?",
    description:
      "Event photography prices by event size, what changes the total, and how many hours and photographers a corporate event, gala or conference really needs.",
    date: DATE,
    category: "Pricing",
    readMinutes: 2,
    question: "How much does an event photographer cost?",
    answer:
      "Our event packages are $450 for up to two hours with 40 or more edited photos, $850 for up to four hours with 75 or more photos and a short recap video, and $1,400 for up to six hours with 125 or more photos and a longer recap. An additional hour is $125 and a second photographer $300. Same-day images add $200.",
    blocks: [
      { kind: "h2", text: "Typical events and what they cost" },
      { kind: "table", caption: "Example event coverage budgets", head: ["Event", "Coverage", "Price"], rows: [
        ["Ribbon cutting or breakfast", "2 hours", "$450"],
        ["Awards lunch with recap video", "4 hours", "$850"],
        ["Gala", "6 hours", "$1,400"],
        ["Gala with second photographer", "6 hours", "$1,700"],
        ["Six-hour event, same-day images", "6 hours", "$1,600"],
      ] },
      { kind: "h2", text: "How many hours do you need?" },
      { kind: "p", text: "Fewer than you think, provided they are the right ones. Begin 30 minutes before doors, so the room is photographed empty and finished. End once the program is over. The last hour of a reception produces pictures that nobody will publish." },
      { kind: "h2", text: "When to add a second photographer" },
      { kind: "ul", items: [
        "Two things you care about happen at the same time",
        "Every sponsor, table or award winner must be photographed",
        "The program is on stage while networking continues elsewhere",
        "The crowd is above roughly 250 and you want candid coverage of it",
      ] },
      { kind: "h2", text: "Questions that reveal the real price" },
      { kind: "p", text: "Ask whether editing is included, how many finished images you will receive, when they arrive, and whether sponsors and speakers may use them. An hourly rate without those answers cannot be compared with a package that includes all four." },
      { kind: "h2", text: "Where to spend an extra $200" },
      { kind: "p", text: "Speed. A handful of images posted that evening will usually reach more people than the complete gallery a week later, because attendees are looking for themselves right then. If the event is never discussed online, save the money." },
    ],
    faqs: [
      { q: "How far ahead should I book an event photographer?", a: "Four to six weeks is comfortable for most business events. Spring and autumn weekends and December evenings fill first, so reserve those as soon as the venue is confirmed." },
      { q: "Do event photographers charge for travel?", a: "Often. Ours includes the first 25 round-trip miles, which covers most of metro Richmond, and charges $0.75 for each mile after that." },
      { q: "Is video worth adding to event photography?", a: "Yes if the event repeats or sells tickets, because a recap is the best advertisement for the next one. For a one-off internal gathering, photographs alone are normally enough." },
    ],
    related: ["event-coordinators", "photography", "associations", "richmond-va"],
    articles: ["event-content-checklist", "gala-photography-sponsors-guide"],
  },

  {
    slug: "conference-video-coverage-guide",
    title: "Filming a Conference: What to Record and What to Skip",
    description:
      "How to plan conference video coverage across several rooms, which sessions deserve full recording, and how to leave with a year of content from two days.",
    date: DATE,
    category: "Events",
    readMinutes: 2,
    question: "How should you film a multi-session conference?",
    answer:
      "Record keynotes in full, take short highlights from breakout sessions, and run one interview position for speakers and attendees throughout. Full recording of every room is expensive and mostly unwatched. For a one-day event, a six-hour coverage package at $1,400 plus an extra videographer at $400 handles the general coverage and interviews. Full speaker recordings are quoted per event.",
    blocks: [
      { kind: "p", text: "The instinct is to record everything in case it is useful. What follows is forty hours of footage, no budget to edit it, and a folder nobody opens. Start with what you will publish and work back to the cameras." },
      { kind: "h2", text: "Sort sessions into three groups" },
      { kind: "ul", items: [
        "Full recording: keynotes, paid or accredited sessions, anything you will sell or gate",
        "Highlights: panels and breakouts, ten good minutes of each",
        "Photographs only: workshops, receptions and small roundtables",
      ] },
      { kind: "h2", text: "The interview corner earns the most" },
      { kind: "p", text: "Set up a lit position near the coffee. Ask every speaker the same two questions and every attendee why they came. Those clips are short, need little editing and stay relevant long after the keynote has dated." },
      { kind: "h2", text: "Sound decides whether it is usable" },
      { kind: "p", text: "Ask the venue's audio team for a direct feed from the mixing desk, and get the answer in writing before the day. A camera microphone at the back of a ballroom records the ballroom. Audience questions need a handheld microphone, or the speaker has to repeat them." },
      { kind: "h2", text: "A checklist for the month before" },
      { kind: "ol", items: [
        "Get recording consent into speaker agreements",
        "Send the run of show with sessions sorted into the three groups",
        "Introduce the crew to the venue's audio and lighting contact",
        "Reserve the interview space and a power supply",
        "Share the sponsor list and what each was promised",
        "Decide who approves the same-day clips, and make sure they will be reachable",
      ] },
      { kind: "h2", text: "Spread the release" },
      { kind: "p", text: "Publish a recap within a week, then one speaker clip a week for as long as they last. Open early registration with the best attendee interviews. Two days of filming can feed most of the year if somebody writes the schedule before the event." },
    ],
    faqs: [
      { q: "Do speakers need to give permission to be recorded?", a: "Yes, and the easiest place to get it is the speaker agreement. State where recordings will be published and for how long. Some speakers will ask you not to publish slides, which is simple to respect if you know early." },
      { q: "Can conference recordings be used for continuing education?", a: "Often, though the accrediting body sets the rules. They may require full unedited sessions, attendance checks or captions, so read the requirements before deciding which rooms are recorded." },
      { q: "How soon can attendees see a recap?", a: "Same-day social selects are available for $200. A considered 60 to 90 second recap normally arrives with the gallery, three to five business days after the event." },
    ],
    related: ["washington-dc", "associations", "event-coordinators", "livestream-production", "corporate-communications"],
    articles: ["hybrid-event-video-guide", "event-content-checklist"],
  },

  {
    slug: "gala-photography-sponsors-guide",
    title: "Gala Photography That Helps You Renew Sponsors",
    description:
      "A shot list and timeline for gala and fundraiser photography, built around the pictures sponsors, board members and next year's committee will ask you for.",
    date: DATE,
    category: "Events",
    readMinutes: 2,
    question: "What photos do you need from a fundraising gala?",
    answer:
      "Beyond candids, you need five sets: the finished room before guests arrive, every sponsor's signage with people near it, sponsors and major donors in small groups, the program and the moment of giving, and the mission itself. Give the photographer a sponsor list sorted by tier. Six hours of coverage with 125 or more edited photos is $1,400.",
    blocks: [
      { kind: "p", text: "Ask a development director what went wrong with last year's photos and the answer is rarely quality. It is that the lead sponsor's table was missed, or the only picture of the honoree has a waiter in it." },
      { kind: "h2", text: "A timeline that works" },
      { kind: "table", caption: "Gala photography timeline", head: ["When", "What to photograph"], rows: [
        ["45 minutes before doors", "Room, tables, auction, signage"],
        ["Arrivals", "Step-and-repeat, sponsor groups"],
        ["Cocktail hour", "Donors, board, candids"],
        ["Dinner", "Table photos before food arrives"],
        ["Program", "Speakers, honorees, reactions"],
        ["Paddle raise", "The room, wide and close"],
      ] },
      { kind: "h2", text: "Hand over a list, and a person" },
      { kind: "p", text: "A photographer cannot recognize your donors. Provide the names that matter, sorted by priority, and assign a volunteer who knows the faces for the first hour. That volunteer is worth more than a second camera." },
      { kind: "h2", text: "Sponsor pictures that get used" },
      { kind: "p", text: "A photo of a banner proves the banner was printed. A photo of guests enjoying themselves beside it proves it was seen. Take both, then send each sponsor their own small folder with a thank-you note in the first week." },
      { kind: "h2", text: "Be careful with the people you serve" },
      { kind: "p", text: "If clients or beneficiaries attend, agree in advance who may be photographed and how they will be described. Someone who agreed to speak on stage has not necessarily agreed to appear in next year's appeal. Ask separately." },
      { kind: "h2", text: "Add video when the room will be asked for money" },
      { kind: "p", text: "A short film shown just before the appeal does a job that no photograph can. It must be finished weeks ahead, so treat it as its own project and film the event itself for next year." },
    ],
    faqs: [
      { q: "Should we have a step-and-repeat at our gala?", a: "Yes if sponsors were promised logo placement, since it gives a tidy picture of every guest with every logo. Put it in a wide area with even light, away from the registration queue." },
      { q: "When should table photos be taken?", a: "Between guests sitting down and the first course arriving. After that, plates and glasses clutter the frame and people are eating. Twenty tables take roughly fifteen minutes if someone helps." },
      { q: "How quickly should sponsors receive their photos?", a: "Within a week, while the evening is fresh. If you need images the next morning for a press release, 24 to 48 hour selects are $150." },
    ],
    related: ["nonprofit-directors", "event-coordinators", "venue-managers"],
    articles: ["nonprofit-video-fundraising", "how-much-does-event-photography-cost"],
  },

  {
    slug: "richmond-va-filming-permits",
    title: "Filming Permits in Richmond, VA: What You Need to Know",
    description:
      "When you need permission to film in Richmond, Virginia, who to contact, the city's published drone and on-site fees, and what to sort out before your shoot date.",
    date: DATE,
    category: "Local",
    readMinutes: 2,
    question: "Do you need a permit to film in Richmond, VA?",
    answer:
      "Filming on City of Richmond property goes through the city's Special Events Coordinator, who takes film permit applications and works with the Virginia Film Office. The published schedule lists a $125 drone filming permit fee and a $100 daily staff cost per location for on-site production. Private property needs the owner's permission instead. Confirm current fees with Parks and Recreation at 804-646-5733.",
    blocks: [
      { kind: "note", text: "Fees and contacts here were read from the City of Richmond's website on December 23, 2026. They can change, so confirm with the city before you budget. This is general information and not legal advice." },
      { kind: "h2", text: "Who controls the location?" },
      { kind: "p", text: "That one question settles most of it. Richmond's best-known backdrops belong to several different owners, and permission from one does not cover another." },
      { kind: "table", caption: "Who to ask by type of location in Richmond", head: ["Location", "Start with"], rows: [
        ["City parks and public property", "City Special Events Coordinator"],
        ["City streets and sidewalks", "City Special Events Coordinator"],
        ["State buildings and grounds", "The state agency in charge"],
        ["Shops, offices, restaurants", "Owner, and landlord if leased"],
        ["University campuses", "The university's media office"],
      ] },
      { kind: "h2", text: "The city's published fees" },
      { kind: "ul", items: [
        "Drone filming permit: $125, with a Federal Aviation Administration license required",
        "Staff cost for on-site film production: $100 per day for each location",
        "Street closures related to special events: $50 per street for application and processing",
      ] },
      { kind: "h2", text: "Drones need two kinds of permission" },
      { kind: "p", text: "The FAA governs the airspace and the landowner governs takeoff and landing. For paid work the pilot needs a Part 107 certificate, and much of the Richmond area lies in controlled airspace around the international airport, so authorization may be required too. A city drone permit does not replace either." },
      { kind: "h2", text: "What to have ready" },
      { kind: "ol", items: [
        "Dates, hours and exact locations, with a backup date",
        "Crew size, vehicles and parking needs",
        "A plain description of what will be filmed",
        "A certificate of insurance",
        "Whether you will block a path, road or entrance",
        "The drone pilot's certificate, if flying",
      ] },
      { kind: "h2", text: "Is a small crew treated differently?" },
      { kind: "p", text: "One person with a hand-held camera attracts less attention than a crew with lights and a generator, but that does not mean permission is unnecessary. Ask the coordinator and describe the shoot accurately. A short email beats being moved on with your chief executive halfway through a sentence." },
      { kind: "p", text: "If you would rather not handle it, we coordinate permits for $150 each, plus whatever the city charges, and scout locations for $150 each." },
    ],
    faqs: [
      { q: "How early should I apply for a Richmond film permit?", a: "Contact the city as soon as you have a location and a likely date. Give yourself several weeks where parking, traffic or staff are involved. We do not quote a guaranteed processing time, because the city decides that." },
      { q: "Can I film at Belle Isle or Libby Hill?", a: "Both are city parks, so begin with the Special Events Coordinator. Expect other visitors, limited parking and, at Belle Isle, a walk in with your equipment. Early on a weekday is far easier than a weekend." },
      { q: "Do I need releases from people in the background?", a: "It depends on the use, and advertising deserves the most caution. In practice we frame to avoid recognizable strangers, post a notice where appropriate and get a signed release from anyone featured." },
    ],
    related: ["richmond-va", "drone-video", "commercial-production"],
    articles: ["drone-video-what-to-know", "how-to-prepare-for-a-video-shoot"],
  },

  {
    slug: "commercial-length-15-30-60-seconds",
    title: "15, 30 or 60 Seconds: How Long Should Your Commercial Be?",
    description:
      "How to choose a commercial length for TV, streaming and social, how many words fit in each, and why the shorter version should be planned before the shoot.",
    date: DATE,
    category: "Strategy",
    readMinutes: 2,
    question: "Should a commercial be 15, 30 or 60 seconds?",
    answer:
      "Use 30 seconds as the main version for television and streaming, 15 seconds to repeat one offer cheaply and often, and 60 seconds online when a story needs room. At a natural speaking pace that is roughly 35, 70 and 140 words. A 30 to 60 second commercial starts at $1,500, and the shorter cut should be scripted before filming.",
    blocks: [
      { kind: "h2", text: "What fits in each" },
      { kind: "table", caption: "Commercial lengths compared", head: ["Length", "Spoken words", "Best for"], rows: [
        ["15 seconds", "About 35", "One offer or reminder"],
        ["30 seconds", "About 70", "Problem, solution, action"],
        ["60 seconds", "About 140", "A story or demonstration"],
      ] },
      { kind: "p", text: "Those counts assume continuous talking. A good spot leaves space, so aim for about three quarters of the figure. Read the script aloud with a timer, at the speed you would speak to a customer." },
      { kind: "h2", text: "Start with where it will run" },
      { kind: "p", text: "Broadcast and streaming slots are sold in fixed lengths, and a spot must match its slot precisely. Social feeds are flexible, but viewers leave quickly, so the opening two seconds matter more than the total. Ask your media buyer or station for their technical requirements before filming. They are easy to meet in advance and tedious afterward." },
      { kind: "h2", text: "A 15 is not a 30 with bits removed" },
      { kind: "p", text: "Cutting a 30 in half normally leaves a set-up without a point. Write the 15 separately, around one idea, and film the extra line or product shot it needs. It takes minutes on the day and is impossible later." },
      { kind: "h2", text: "What to film for all three" },
      { kind: "ul", items: [
        "Two or three alternative openings",
        "The offer said on camera, and also as a clean product shot with room for text",
        "A closing frame that works with or without a voice",
        "Every key shot framed so that a vertical version is possible",
      ] },
      { kind: "h2", text: "If you can only afford one" },
      { kind: "p", text: "Make the 30. It works on television, on streaming and before online videos, and it is long enough to explain something. Then put the remaining budget into running it often enough to be remembered." },
    ],
    faqs: [
      { q: "How many words are in a 30-second commercial?", a: "Around 70 at a comfortable pace, and 50 to 55 if you want the pictures to breathe. Phone numbers and web addresses take longer to say than they look, so put them on screen." },
      { q: "Can one shoot produce both a TV spot and social ads?", a: "Yes, if it is planned that way. Vertical versions need the action kept near the middle of the frame or filmed separately. Converting an existing video to vertical is $35, though planned footage looks better." },
      { q: "Does the commercial price include airtime?", a: "No. Production and media are separate costs. The station, streaming service or platform charges for placement, and we supply files that match its specification." },
    ],
    related: ["commercial-production", "advertising-managers", "franchise-marketers"],
    articles: ["video-ad-creative-that-converts", "how-much-does-video-production-cost"],
  },

  {
    slug: "how-to-prepare-for-a-video-shoot",
    title: "How to Prepare Your Business for a Video Shoot",
    description:
      "What to do the week before, the day before and the morning of a video shoot at your workplace, including what to wear and how to help nervous people on camera.",
    date: DATE,
    category: "Process",
    readMinutes: 2,
    question: "How do you prepare for a video shoot at your business?",
    answer:
      "Confirm three things a week ahead: who is on camera and when, which rooms are free and quiet, and who can make decisions on the day. Tell the whole building. The day before, clear surfaces, hide confidential material and check the lights. On the day, allow 45 minutes for setup before anyone is needed, and keep one contact available throughout.",
    blocks: [
      { kind: "h2", text: "A week before" },
      { kind: "ul", items: [
        "Send each person a time slot, the topic and how long it will take",
        "Listen to the interview room for a minute. Fans, fridges and traffic are the usual trouble",
        "Get releases signed, including by customers",
        "Tell reception, security and the neighbors",
        "Choose one person who can approve wording and make decisions",
      ] },
      { kind: "h2", text: "The day before" },
      { kind: "ul", items: [
        "Clear desks, whiteboards and notice boards that will be in frame",
        "Close or replace anything confidential on screens",
        "Change dead bulbs and clean the glass",
        "Set aside clean products, uniforms and safety equipment",
        "Reserve parking close to the door for equipment",
      ] },
      { kind: "h2", text: "What to wear on camera" },
      { kind: "p", text: "Plain, mid-toned clothes that fit well. Fine stripes and small checks shimmer on video, bright white pulls the eye away from the face, and noisy jewelry ends up on the recording. Bring a second top. Dress as you would to meet a good customer." },
      { kind: "h2", text: "Helping nervous people" },
      { kind: "p", text: "Do not make them memorize anything. Share the topics, not the exact questions, or you will get recited answers. Remind them that mistakes are cut, that they can start a sentence again, and that they are speaking to one person beside the camera. Ask spectators to leave, especially managers." },
      { kind: "h2", text: "On the day" },
      { kind: "p", text: "Schedule your most confident speaker first. It settles the crew, gives everyone else an example and leaves you with something good early. Keep the busiest person away from the first slot, since setup may run late, and away from the last, since everything may." },
      { kind: "h2", text: "The ten minutes everyone forgets" },
      { kind: "p", text: "Before the crew packs up, go through the list together. Is there a product, a sign or a person that was missed? Adding a shot now takes five minutes. Coming back takes another half day." },
    ],
    faqs: [
      { q: "Do we need to close while you film?", a: "Seldom. Most filming happens around normal work, and a real workplace looks better than an empty one. We only ask for quiet near the interview room while recording." },
      { q: "Do people need makeup for a corporate video?", a: "Not usually. A little powder reduces shine under lights and is worth having in the room. For a national campaign or an executive who appears often, a makeup artist can be arranged." },
      { q: "What if the person we planned to film is out sick?", a: "Tell us as early as you can and we will rearrange the order or film other material first. It helps to name one stand-in for each speaker when you make the schedule." },
    ],
    related: ["corporate-video", "senior-living", "law-firms"],
    articles: ["video-production-process-explained", "headshot-session-guide"],
  },

  {
    slug: "repurpose-existing-video-footage",
    title: "What to Do With Video Footage You Already Have",
    description:
      "How to turn webinars, event recordings and old company videos into new content, what it costs to re-edit footage, and how to tell when it is not worth saving.",
    date: DATE,
    category: "Strategy",
    readMinutes: 2,
    question: "Can you make new videos from existing footage?",
    answer:
      "Yes, and it is the cheapest video you can buy, because there is no shoot. A vertical conversion is $35, a short-form version $50 and a reel edit $75, while longer re-edits are $75 to $125 per hour. It works when the sound is clear and you have the original files. One good webinar can commonly provide five to ten usable clips.",
    blocks: [
      { kind: "h2", text: "Where to look first" },
      { kind: "ul", items: [
        "Webinars and recorded talks, which are full of complete answers",
        "Interviews filmed for a longer video, where most of the material went unused",
        "Event footage, for announcing the next event",
        "Training recordings that answer questions customers also ask",
        "Old company videos with strong pictures and dated graphics",
      ] },
      { kind: "h2", text: "What it costs" },
      { kind: "table", caption: "Editing prices for existing footage", head: ["Job", "Price"], rows: [
        ["Vertical conversion", "$35"],
        ["Captions", "$50"],
        ["Short-form version", "$50"],
        ["Reel or TikTok edit", "$75"],
        ["Audio cleanup", "$75"],
        ["Color correction", "$100"],
        ["Basic editing, per hour", "$75"],
      ] },
      { kind: "h2", text: "How to choose a clip" },
      { kind: "p", text: "Look for a passage that makes sense to someone who saw nothing before it. It should open with a claim or a question, finish within a minute, and contain no \"as I said earlier\". Reading a transcript with a highlighter is much faster than watching the recording." },
      { kind: "h2", text: "What can be repaired" },
      { kind: "p", text: "Dull color, slightly soft picture, uneven volume and steady background hum can normally be improved. Echo, wind, clipped sound and two people speaking at once usually cannot. Judge the sound first. Viewers put up with an ordinary picture, but they leave when they cannot hear." },
      { kind: "h2", text: "Check the rights before you publish" },
      { kind: "ul", items: [
        "Do you own the footage, or only the finished video?",
        "Does the music license cover a new edit and paid advertising?",
        "Did the people shown agree to this use, or only the original one?",
        "Has anyone in it left the company?",
      ] },
      { kind: "h2", text: "When to start again" },
      { kind: "p", text: "Film something new if the product has changed, the sound is poor or you find yourself explaining the clip to make it work. A half day at $500 with a proper plan will beat ten hours spent rescuing material that was never meant for the job." },
    ],
    faqs: [
      { q: "What files should I send for a re-edit?", a: "The original camera files if you have them, otherwise the largest export available. Avoid copies downloaded from social media, which are heavily compressed. A transcript or a list of favorite moments saves editing time." },
      { q: "Can you edit footage another company filmed?", a: "Yes, provided you have the right to use it. Check your agreement with them, because some contracts hand over only the finished video. Ask for the raw footage in writing if it is not mentioned." },
      { q: "How many clips can come from one webinar?", a: "Five to ten from a good hour, depending on the speaker. A lively question-and-answer session often provides more than the presentation, because each answer already stands alone." },
    ],
    related: ["video-editing", "social-media-video", "podcasters", "schools-colleges"],
    articles: ["short-form-video-strategy-2026", "how-much-does-video-editing-cost"],
  },
];
