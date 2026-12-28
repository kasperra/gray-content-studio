import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { userDb } from "@/lib/db";
import { longDay, shortDay } from "@/modules/projects/dates";
import { phaseNow } from "@/modules/projects/stages";
import { PhaseTrack } from "./PhaseTrack";
import { PortalHeader } from "./PortalHeader";
import { Updates, type Update } from "./Updates";

export const metadata: Metadata = {
  title: "Client Portal",
  robots: { index: false, follow: false },
};

type Cut = { version: number; status: string };

const usd = (n: unknown) => Number(n).toLocaleString("en-US", { style: "currency", currency: "USD" });

/** Snapshots newest first, folded into one line per metric. */
function trends(rows: { metric: string; value: string | number }[]) {
  const by = new Map<string, number[]>();
  for (const r of rows) by.set(r.metric, [Number(r.value), ...(by.get(r.metric) ?? [])]);
  return [...by].slice(0, 6).map(([metric, values]) => ({ name: metric.replace(/_/g, " "), values }));
}

export default async function PortalPage() {
  const session = await requireUser();
  const db = await userDb();

  const [{ data: projects }, { data: activities }, { data: invoices }, { data: metrics }, { data: cuts }] = await Promise.all([
    db.from("projects").select("id, title, stage, due_date").order("created_at", { ascending: false }),
    db.from("activities").select("body, created_at").order("created_at", { ascending: false }).limit(8),
    db.from("invoices").select("number, amount, status, due_date").neq("status", "draft").order("created_at", { ascending: false }).limit(10),
    db.from("metric_snapshots").select("metric, value, captured_on").eq("module", "marketing").order("captured_on", { ascending: false }).limit(60),
    db.from("deliverables").select("id, title, projects(title), review_versions(version, status)").eq("status", "in_review"),
  ]);

  // The newest cut decides whose turn it is: once changes are requested, it's ours.
  const waiting = (cuts ?? []).flatMap((d) => {
    const latest = [...((d.review_versions as unknown as Cut[]) ?? [])].sort((a, b) => b.version - a.version)[0];
    if (latest?.status !== "in_review") return [];
    return [{ id: d.id, title: d.title, version: latest.version, project: (d.projects as unknown as { title: string } | null)?.title }];
  });

  return (
    <main className="min-h-svh">
      <PortalHeader email={session.email} isAdmin={session.role === "admin"} />

      <div className="w-[min(1200px,92vw)] mx-auto pt-14 pb-24">
        <h1 className="font-display font-semibold tracking-[-0.03em] leading-[1.04] text-[clamp(2.3rem,5.4vw,4.2rem)]">
          Welcome{session.name ? `, ${session.name.split(" ")[0]}` : ""}
        </h1>
        <p className="text-muted text-[1.08rem] mt-4">
          {waiting.length > 0
            ? `${waiting.length === 1 ? "One cut is" : `${waiting.length} cuts are`} waiting for you to watch.`
            : projects?.length
              ? "Nothing needs you right now. Here is where everything stands."
              : "Your workspace is ready."}
        </p>

        {waiting.length > 0 && (
          <section aria-label="Waiting for your review" className="mt-10 grid gap-3">
            {waiting.map((w) => (
              <Link
                key={w.id}
                href={`/review/${w.id}`}
                className="group flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-lg bg-accent px-7 py-7 text-bg transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:px-9"
              >
                <span>
                  <span className="block font-display text-[clamp(1.5rem,3vw,2.2rem)] font-semibold leading-tight tracking-[-0.02em]">{w.title}</span>
                  <span className="block mt-1.5 text-[1rem]">
                    Version {w.version}
                    {w.project && ` of ${w.project}`}
                  </span>
                </span>
                <span className="flex items-center gap-3 text-[1.05rem] font-semibold">
                  <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden="true" className="transition-transform duration-300 group-hover:scale-110">
                    <circle cx="24" cy="24" r="24" fill="currentColor" />
                    <path d="M19 15.5v17l14-8.5z" className="fill-accent" />
                  </svg>
                  Watch and comment
                </span>
              </Link>
            ))}
          </section>
        )}

        <div className="grid lg:grid-cols-[1.7fr_1fr] gap-x-16 gap-y-16 mt-16 items-start">
          <section>
            <h2 className="font-display text-[1.7rem] font-semibold tracking-[-0.02em] mb-5">Your projects</h2>
            {!projects?.length ? (
              <p className="text-muted text-[1rem] max-w-136 leading-relaxed">
                As your projects kick off, production status, deliverables, and documents will appear here.
              </p>
            ) : (
              <ul className="border-t border-rule">
                {projects.map((p) => (
                  <li key={p.id} className="border-b border-rule">
                    <Link
                      href={`/portal/projects/${p.id}`}
                      className="group block py-7 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <span className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <span className="font-display text-[1.5rem] font-semibold tracking-[-0.015em] transition-colors group-hover:text-accent">
                          {p.title}
                        </span>
                        {p.due_date && p.stage !== "completed" && (
                          <span className="text-muted text-[0.95rem]">Due {longDay(p.due_date)}</span>
                        )}
                      </span>
                      <span className="block text-muted text-[0.98rem] mt-1 mb-5">{phaseNow(p.stage)}</span>
                      <PhaseTrack stage={p.stage} />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <div className="grid gap-14">
            <section>
              <h2 className="font-display text-[1.35rem] font-semibold tracking-[-0.015em] mb-4">Recent updates</h2>
              <Updates items={activities as Update[] | null} empty="Updates about your projects will appear here." />
            </section>

            {metrics && metrics.length > 0 && (
              <section>
                <h2 className="font-display text-[1.35rem] font-semibold tracking-[-0.015em] mb-4">Your numbers</h2>
                <dl className="border-t border-rule">
                  {trends(metrics as { metric: string; value: string }[]).map((m) => (
                    <div key={m.name} className="flex items-center gap-5 border-b border-rule py-3.5">
                      <dt className="grow text-[0.98rem] first-letter:uppercase text-muted">{m.name}</dt>
                      <Spark values={m.values} />
                      <dd className="font-display text-[1.25rem] font-semibold tabular-nums">{m.values.at(-1)!.toLocaleString("en-US")}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {invoices && invoices.length > 0 && (
              <section>
                <h2 className="font-display text-[1.35rem] font-semibold tracking-[-0.015em] mb-4">Invoices</h2>
                <ul className="border-t border-rule">
                  {invoices.map((inv) => (
                    <li key={inv.number} className="flex items-baseline justify-between gap-5 border-b border-rule py-3.5 text-[0.98rem]">
                      <span>
                        {inv.number}
                        <span className={`block text-[0.9rem] ${inv.status === "paid" ? "text-[#8ec98e]" : inv.status === "overdue" ? "text-[#d98a7a]" : "text-muted"}`}>
                          {inv.status === "paid" ? "Paid" : `${inv.status === "overdue" ? "Overdue" : "Unpaid"}${inv.due_date ? `, due ${shortDay(inv.due_date)}` : ""}`}
                        </span>
                      </span>
                      <span className="tabular-nums">{usd(inv.amount)}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

/** The shape of a metric over time. The figure beside it is the information. */
function Spark({ values }: { values: number[] }) {
  if (values.length < 2) return null;
  const lo = Math.min(...values);
  const span = Math.max(...values) - lo || 1;
  const pts = values.map((v, i) => [2 + (i / (values.length - 1)) * 76, 22 - ((v - lo) / span) * 18] as const);
  const [x, y] = pts.at(-1)!;
  return (
    <svg viewBox="0 0 82 26" width="82" height="26" aria-hidden="true" className="shrink-0 text-accent">
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx={x} cy={y} r="2.6" fill="currentColor" />
    </svg>
  );
}
