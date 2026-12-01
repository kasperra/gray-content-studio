import { userDb } from "@/lib/db";
import { getSaleSettings, deleteLockIn } from "@/modules/sale/actions";
import { dayLabel, nowMs, saleState } from "@/modules/sale/sale";
import { serviceLabel } from "@/modules/sale/services";
import { money } from "@/modules/pricing/data";
import { ConfirmDeleteButton } from "@/components/ConfirmDeleteButton";
import { SaleSettingsEditor } from "./SaleSettingsEditor";
import { LockRedeemToggle } from "./LockRedeemToggle";

/* Rates locked during the sale, and the sale itself. The people live on the CRM
   board like every other lead — this page is the ledger of what was actually
   promised to each of them, which is the thing someone will need to look up in
   March when a code turns up in an email. */

type LockIn = {
  id: string;
  lead_id: string | null;
  name: string;
  email: string;
  phone: string | null;
  service: string | null;
  notes: string | null;
  locked_pct: number;
  honored_until: string | null;
  code: string;
  estimate: { total?: number; items?: unknown[] } | null;
  redeemed_at: string | null;
  created_at: string;
};

function Stat({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="rounded-lg border border-rule bg-surface p-5">
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted">{label}</p>
      <p className="font-display text-[1.6rem] font-semibold mt-1.5 tabular-nums">{value}</p>
      {sub && <p className="text-muted text-[0.8rem] mt-0.5">{sub}</p>}
    </div>
  );
}

const short = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });

/** Unapplied and past the day it was honoured through. Kept out of the render
    body so the clock read isn't an impure call during it. */
function isLapsed(l: LockIn, todayIso: string): boolean {
  return Boolean(!l.redeemed_at && l.honored_until && l.honored_until < todayIso);
}

export default async function AdminSalePage() {
  const db = await userDb();
  const [{ data, error }, settings] = await Promise.all([
    db.from("sale_lockins").select("*").order("created_at", { ascending: false }).limit(500),
    getSaleSettings(),
  ]);

  // The migration is applied at container start, but an install can be
  // mid-sequence — explain rather than error.
  if (error) {
    return (
      <>
        <h1 className="font-display text-[1.6rem] font-semibold mb-3">Sale</h1>
        <div className="rounded-lg border border-accent/40 bg-accent-soft p-6 max-w-[64ch]">
          <p className="font-semibold">The sale table isn&apos;t set up yet.</p>
          <p className="text-muted text-[0.92rem] mt-2 leading-relaxed">
            Run <code className="text-accent">db/migrations/0007_sale_lockins.sql</code> in the
            database, then reload. The sale page still renders until then, but a visitor can&apos;t
            lock a rate.
          </p>
        </div>
      </>
    );
  }

  const lockins = (data ?? []) as LockIn[];
  const state = saleState(nowMs(), settings);
  const todayIso = state.today;

  const applied = lockins.filter((l) => l.redeemed_at).length;
  const lapsed = lockins.filter((l) => isLapsed(l, todayIso)).length;
  const withEstimate = lockins.filter((l) => l.estimate);
  const pipeline = withEstimate.reduce((sum, l) => sum + Number(l.estimate?.total ?? 0), 0);
  const avgPct = lockins.length
    ? Math.round(lockins.reduce((sum, l) => sum + Number(l.locked_pct), 0) / lockins.length)
    : 0;

  const status =
    !settings.enabled
      ? "Off"
      : state.phase === "live"
        ? `${state.pct}% · day ${state.dayOf}/${state.totalDays}`
        : state.phase === "before"
          ? "Opens soon"
          : "Ended";

  return (
    <>
      <div className="flex items-center justify-between gap-4 flex-wrap mb-2">
        <h1 className="font-display text-[1.6rem] font-semibold">Sale</h1>
        <span
          className={`rounded-full text-[0.68rem] font-semibold uppercase tracking-[0.1em] px-3 py-1 tabular-nums ${
            settings.enabled && state.phase === "live"
              ? "bg-accent-soft text-accent"
              : "border border-rule text-muted"
          }`}
        >
          {status}
        </span>
      </div>
      <p className="text-muted text-[0.9rem] mb-7 max-w-[68ch]">
        The declining-discount sale at{" "}
        <a
          href="/end-of-year-sale"
          className="text-accent hover:underline underline-offset-4"
          target="_blank"
          rel="noreferrer"
        >
          /end-of-year-sale
        </a>
        . Every lock-in also creates a lead on the{" "}
        <a href="/admin/crm" className="text-accent hover:underline underline-offset-4">
          CRM board
        </a>
        ; this page is the record of the percentage each person was actually promised, and until
        when. No email is sent for a lock-in — the reply is yours to make.
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <Stat label="Rates locked" value={lockins.length} />
        <Stat
          label="Applied"
          value={applied}
          sub={lockins.length ? `${Math.round((100 * applied) / lockins.length)}% of locked` : undefined}
        />
        <Stat label="Lapsed unused" value={lapsed} />
        <Stat label="Average locked" value={lockins.length ? `${avgPct}%` : "—"} />
        <Stat
          label="Estimated value"
          value={pipeline ? money(pipeline) : "—"}
          sub={withEstimate.length ? `${withEstimate.length} with an estimate attached` : "none priced yet"}
        />
      </div>

      <section className="mt-10" aria-labelledby="lockins">
        <h2 id="lockins" className="font-display text-[1.2rem] font-semibold mb-4">
          Locked rates
        </h2>

        {!lockins.length ? (
          <p className="text-muted">
            Nobody has locked a rate yet
            {settings.enabled ? "." : " — the sale is currently switched off."}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[0.9rem]">
              <thead>
                <tr className="text-left text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted border-b border-rule">
                  <th className="py-2.5 pr-4">Contact</th>
                  <th className="py-2.5 pr-4">Locked</th>
                  <th className="py-2.5 pr-4 hidden md:table-cell">On</th>
                  <th className="py-2.5 pr-4 hidden lg:table-cell">Honoured through</th>
                  <th className="py-2.5 pr-4 hidden sm:table-cell">Locked on</th>
                  <th className="py-2.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {lockins.map((l) => {
                  const lapsedNow = isLapsed(l, todayIso);
                  return (
                    <tr key={l.id} className="border-b border-rule align-middle">
                      <td className="py-3 pr-4">
                        <span className="font-medium">{l.name}</span>
                        <a
                          href={`mailto:${l.email}`}
                          className="block text-accent hover:underline underline-offset-4 text-[0.82rem]"
                        >
                          {l.email}
                        </a>
                        {l.phone && <span className="block text-muted text-[0.8rem]">{l.phone}</span>}
                      </td>
                      <td className="py-3 pr-4">
                        <span className="font-display text-[1.05rem] font-semibold text-accent tabular-nums">
                          {l.locked_pct}%
                        </span>
                        <code className="block text-muted text-[0.76rem] tracking-[0.08em]">
                          {l.code}
                        </code>
                      </td>
                      <td className="py-3 pr-4 hidden md:table-cell">
                        {l.service ? serviceLabel(l.service) : "—"}
                        {l.estimate?.total !== undefined && (
                          <span className="block text-muted text-[0.78rem] tabular-nums">
                            est. {money(Number(l.estimate.total))}
                          </span>
                        )}
                      </td>
                      <td
                        className={`py-3 pr-4 hidden lg:table-cell whitespace-nowrap ${
                          lapsedNow ? "text-[#d98a7a]" : "text-muted"
                        }`}
                      >
                        {l.honored_until ? dayLabel(l.honored_until, { year: "numeric" }) : "—"}
                      </td>
                      <td className="py-3 pr-4 hidden sm:table-cell text-muted whitespace-nowrap">
                        {short(l.created_at)}
                      </td>
                      <td className="py-3 text-right">
                        <div className="flex items-center justify-end gap-2.5">
                          <LockRedeemToggle id={l.id} redeemed={Boolean(l.redeemed_at)} />
                          <ConfirmDeleteButton
                            action={deleteLockIn}
                            args={[l.id]}
                            itemName={`locked rate ${l.code}`}
                            variant="inline"
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {lockins.some((l) => l.notes) && (
          <details className="mt-6 rounded-lg border border-rule bg-surface p-5">
            <summary className="cursor-pointer text-[0.86rem] font-medium">
              What they said ({lockins.filter((l) => l.notes).length})
            </summary>
            <ul className="mt-4 space-y-4">
              {lockins
                .filter((l) => l.notes)
                .map((l) => (
                  <li key={l.id} className="border-l-2 border-rule pl-4">
                    <p className="text-[0.8rem] text-muted">
                      {l.name} · {l.locked_pct}% · {short(l.created_at)}
                    </p>
                    <p className="text-[0.9rem] leading-relaxed mt-1 whitespace-pre-wrap">
                      {l.notes}
                    </p>
                  </li>
                ))}
            </ul>
          </details>
        )}
      </section>

      <SaleSettingsEditor initial={settings} />
    </>
  );
}
