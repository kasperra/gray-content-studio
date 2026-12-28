import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { adminDb, dbConfigured } from "@/lib/db";
import { money } from "@/modules/pricing/data";
import type { LineItem } from "@/modules/pricing/compute";
import { Screen } from "@/components/Screen";
import { Wordmark } from "@/components/Nav";
import { LEGAL } from "@/content/legal";
import { SERVICE_MEDIA, type Media } from "@/content/reel";
import { longDay } from "@/modules/projects/dates";
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = {
  title: "Project Proposal",
  robots: { index: false, follow: false },
};

/* Public proposal view — fetched by unguessable public_id via the service role
   (proposals are not publicly readable under RLS). */
async function getProposal(publicId: string) {
  if (!dbConfigured()) return null;
  const admin = adminDb();
  const { data } = await admin.from("proposals").select("*").eq("public_id", publicId).single();
  return data;
}

/** What the screen shows: our footage of the kind of work being quoted. */
const CATEGORY_MEDIA: Record<string, Media> = {
  "Event Coverage": SERVICE_MEDIA["/event-coverage"],
  Photography: SERVICE_MEDIA["/services/photography"],
  "Social Media Management": SERVICE_MEDIA["/services/social-media-video"],
  "Content Packages": SERVICE_MEDIA["/services/social-media-video"],
  "Post-Production": SERVICE_MEDIA["/services/video-editing"],
  Production: SERVICE_MEDIA["/services/commercial-production"],
};

/** The studio's calendar day, wherever the server or the client happens to be. */
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());

export default async function ProposalPage({ params }: { params: Promise<{ id: string }> }) {
  const p = await getProposal((await params).id);
  if (!p) notFound();

  const items = (p.items as LineItem[]) ?? [];
  const byCat = items.reduce<Record<string, LineItem[]>>((acc, item) => {
    (acc[item.category] ??= []).push(item);
    return acc;
  }, {});

  // The category carrying the most of the budget picks the picture.
  const sum = (list: LineItem[]) => list.reduce((n, i) => n + i.total, 0);
  const lead = Object.entries(byCat).sort((a, b) => sum(b[1]) - sum(a[1])).find(([cat]) => CATEGORY_MEDIA[cat])?.[0];
  const media = (lead && CATEGORY_MEDIA[lead]) || SERVICE_MEDIA["/services/brand-films"];

  const title = p.title || "Video Production Proposal";
  const depositPct = Number(p.deposit_pct);
  const expired = Boolean(p.valid_until) && String(p.valid_until).slice(0, 10) < today();
  const decided = p.status === "accepted" || p.status === "declined";
  const mailto = (subject: string) => `mailto:${LEGAL.email}?subject=${encodeURIComponent(`${subject}: ${title}`)}`;

  return (
    <div className="min-h-svh print:bg-white print:text-[#1c1a17]">
      <header className="mx-auto w-[min(1200px,92vw)] pt-8 pb-16 print:pb-6">
        <div className="print:hidden">
          <Wordmark />
        </div>
        <p className="hidden print:block font-display text-[1.1rem] font-semibold">Gray Content Studio</p>

        <div className="mt-14 grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1.1fr_1fr] print:mt-6 print:block">
          <div>
            <h1 className="font-display font-semibold tracking-[-0.03em] leading-[1.03] text-balance text-[clamp(2.4rem,5.6vw,4.6rem)] print:text-[2.2rem]">
              {title}
            </h1>
            {(p.client_name || p.company) && (
              <p className="mt-6 text-[1.15rem]">
                Prepared for {[p.client_name, p.company].filter(Boolean).join(", ")}
              </p>
            )}
            <p className="mt-2 text-[1rem] text-muted print:text-[#6f6a62]">
              {longDay(p.created_at)}
              {p.valid_until && `. ${expired ? "Expired" : "Valid until"} ${longDay(String(p.valid_until).slice(0, 10))}`}
            </p>
            {p.notes && (
              <p className="mt-8 max-w-[56ch] whitespace-pre-line text-[1.08rem] leading-relaxed text-muted print:text-[#1c1a17]">{p.notes}</p>
            )}
          </div>
          <figure className="print:hidden">
            <Screen media={media} glow priority />
            <figcaption className="mt-3 text-[0.9rem] text-muted">From our work: {media.credit}</figcaption>
          </figure>
        </div>
      </header>

      <main className="relative bg-[#faf8f4] text-[#1c1a17] print:bg-white">
        <div className="mx-auto grid w-[min(1200px,92vw)] items-start gap-x-16 gap-y-14 py-[clamp(3rem,8vh,5.5rem)] lg:grid-cols-[1.6fr_1fr] print:block print:py-4">
          <section>
            <h2 className="font-display text-[clamp(1.7rem,3.4vw,2.5rem)] font-semibold tracking-[-0.025em]">What you get</h2>
            {Object.entries(byCat).map(([cat, list]) => (
              <div key={cat} className="mt-10 print:mt-6">
                <h3 className="flex items-baseline justify-between gap-6 border-b-2 border-[#1c1a17] pb-3 font-display text-[1.25rem] font-semibold break-after-avoid">
                  {cat}
                  <span className="text-[1rem] tabular-nums">{money(sum(list))}</span>
                </h3>
                <ul>
                  {list.map((i) => (
                    <li key={i.id} className="flex items-baseline justify-between gap-6 border-b border-black/10 py-4 break-inside-avoid">
                      <span>
                        <span className="text-[1.05rem] font-medium">{i.name}</span>
                        <span className="block text-[0.95rem] text-[#6f6a62] tabular-nums">
                          {i.qty} × {money(i.price)} per {i.unit}
                        </span>
                      </span>
                      <span className="tabular-nums">{money(i.total)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <aside className="lg:sticky lg:top-10 print:mt-8 print:break-inside-avoid">
            <h2 className="text-[1.05rem] font-medium text-[#6f6a62]">Your investment</h2>
            <p className="mt-1 font-display text-[clamp(2.6rem,5vw,3.6rem)] font-semibold leading-none tracking-[-0.03em] tabular-nums">
              {money(Number(p.total))}
            </p>

            <dl className="mt-7 text-[1rem]">
              <Row label="Services" value={money(Number(p.subtotal))} />
              {Number(p.rush_amt) > 0 && <Row label={`${p.rush_name} (+${Number(p.rush_pct)}%)`} value={money(Number(p.rush_amt))} />}
              {Number(p.travel_amt) > 0 && <Row label={`Travel, ${Number(p.travel_miles)} miles`} value={money(Number(p.travel_amt))} />}
              {Number(p.discount_amt) > 0 && <Row label="Discount" value={`−${money(Number(p.discount_amt))}`} />}
            </dl>

            <div aria-hidden="true" className="mt-8 flex h-3 gap-1 print:hidden">
              <span className="rounded-sm bg-accent" style={{ width: `${depositPct}%` }} />
              <span className="flex-1 rounded-sm bg-[#1c1a17]" />
            </div>
            <dl className="mt-4 flex justify-between gap-6">
              <div>
                <dt className="text-[0.95rem] text-[#6f6a62]">Deposit to book, {depositPct}%</dt>
                <dd className="font-display text-[1.35rem] font-semibold tabular-nums">{money(Number(p.deposit))}</dd>
              </div>
              <div className="text-right">
                <dt className="text-[0.95rem] text-[#6f6a62]">On delivery</dt>
                <dd className="font-display text-[1.35rem] font-semibold tabular-nums">{money(Number(p.balance))}</dd>
              </div>
            </dl>

            <div className="mt-9 grid gap-3 print:hidden">
              {!decided && (
                <a
                  href={mailto(expired ? "Please refresh our proposal" : "We'd like to go ahead")}
                  className="rounded-full bg-[#1c1a17] px-7 py-4 text-center font-semibold text-white transition-colors hover:bg-accent hover:text-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1a17]"
                >
                  {expired ? "Ask for an updated proposal" : "Email us to go ahead"}
                </a>
              )}
              <PrintButton />
            </div>
            <p className="mt-6 text-[0.98rem] leading-relaxed text-[#6f6a62]">
              {p.status === "accepted" ? "You've accepted this proposal. " : ""}Questions, or something to change? Write to{" "}
              <a href={mailto("Question about our proposal")} className="text-[#1c1a17] underline underline-offset-4 break-words">
                {LEGAL.email}
              </a>
              .
            </p>
          </aside>
        </div>
      </main>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-6 border-b border-black/10 py-2.5">
      <dt className="text-[#6f6a62]">{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  );
}
