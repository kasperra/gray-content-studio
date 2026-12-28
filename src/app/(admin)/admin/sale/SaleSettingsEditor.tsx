"use client";

import { useState, useTransition } from "react";
import { saveSaleSettings } from "@/modules/sale/actions";
import {
  dayLabel,
  nowMs,
  saleLadder,
  saleState,
  totalDays,
  type SaleSettings,
} from "@/modules/sale/sale";

/* Everything the sale is — its window, how fast the discount falls, how long a
   locked rate is honoured, and every word on the page — is set here. None of it
   is hard-coded in the page, which is what makes the next promotion a settings
   change rather than a deploy.

   The preview is the point of this screen. A declining discount is easy to
   mis-configure into something embarrassing (a sale that bottoms out in week
   one, or one whose last day still gives away half the price list), and the
   only way to see that is to look at the whole ladder before saving. */

const inputCls =
  "w-full font-body text-[0.9rem] text-ink bg-bg border border-rule rounded px-3 py-2 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-colors";

function Field({
  label,
  help,
  wide,
  children,
}: {
  label: string;
  help?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`grid gap-1.5 ${wide ? "sm:col-span-2" : ""}`}>
      <label className="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-muted">
        {label}
      </label>
      {children}
      {help && <p className="text-muted text-[0.76rem] leading-relaxed">{help}</p>}
    </div>
  );
}

export function SaleSettingsEditor({ initial }: { initial: SaleSettings }) {
  const [s, setS] = useState<SaleSettings>(initial);
  const [message, setMessage] = useState("");
  const [pending, start] = useTransition();

  const set = <K extends keyof SaleSettings>(k: K, v: SaleSettings[K]) => setS({ ...s, [k]: v });

  const save = () => {
    setMessage("");
    start(async () => {
      const res = await saveSaleSettings(s);
      setMessage(
        res.ok
          ? "Saved. The public page picks this up within two minutes."
          : "Could not save — check that migration 0007 has been applied."
      );
    });
  };

  // Previewed against the values in the form, not the saved ones, so a mistake
  // is visible before it is published.
  const ladder = saleLadder(s);
  const state = saleState(nowMs(), s);
  const lastPct = ladder[ladder.length - 1]?.pct ?? s.startPct;
  const flatFrom = ladder.find((d) => d.pct === s.floorPct);
  const sitsFlat = flatFrom && flatFrom.index < ladder.length - 1;

  return (
    <section className="mt-14" aria-labelledby="salecfg">
      <h2 id="salecfg" className="font-display text-[1.2rem] font-semibold">
        Sale settings
      </h2>
      <p className="text-muted text-[0.9rem] mt-2 max-w-[62ch]">
        Changes apply to the public page within two minutes, no deploy needed. Rates already locked
        keep the percentage and the honour window they were given — editing these fields never
        rewrites a promise already made.
      </p>

      {/* ------------------------------------------------------ mechanics -- */}
      <h3 className="font-display text-[1rem] font-semibold mt-8">The offer</h3>
      <div className="grid sm:grid-cols-2 gap-4 mt-4">
        <Field label="Sale" wide help="Switch the whole page off. While it's off the URL 404s, unless the sale has already ended — then it keeps explaining itself to anyone holding a rate.">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={s.enabled}
              onChange={(e) => set("enabled", e.target.checked)}
              className="h-4 w-4 accent-[#fac748] cursor-pointer"
            />
            <span className="text-[0.9rem]">{s.enabled ? "Running" : "Off"}</span>
          </label>
        </Field>

        <Field label="First day" help="The sale opens at midnight on this day, at the starting discount.">
          <input
            type="date"
            value={s.startDate}
            onChange={(e) => set("startDate", e.target.value)}
            className={inputCls}
          />
        </Field>

        <Field label="Last day" help="Inclusive — the sale runs until midnight at the end of it.">
          <input
            type="date"
            value={s.endDate}
            onChange={(e) => set("endDate", e.target.value)}
            className={inputCls}
          />
        </Field>

        <Field label="Starting discount (%)" help="Day one's number, and the biggest it ever is.">
          <input
            type="number"
            min={1}
            max={90}
            value={s.startPct}
            onChange={(e) => set("startPct", Number(e.target.value))}
            className={inputCls}
          />
        </Field>

        <Field label="Drops by (points per day)" help="Subtracted at midnight, every day. 0 holds the discount flat for the whole run.">
          <input
            type="number"
            min={0}
            max={50}
            value={s.stepPct}
            onChange={(e) => set("stepPct", Number(e.target.value))}
            className={inputCls}
          />
        </Field>

        <Field label="Floor (%)" help="The discount never falls below this, however long the sale runs.">
          <input
            type="number"
            min={0}
            max={90}
            value={s.floorPct}
            onChange={(e) => set("floorPct", Number(e.target.value))}
            className={inputCls}
          />
        </Field>

        <Field label="Honour a locked rate for (days)" help="How long someone has to use the percentage they locked. Stated on their confirmation.">
          <input
            type="number"
            min={1}
            max={365}
            value={s.honorDays}
            onChange={(e) => set("honorDays", Number(e.target.value))}
            className={inputCls}
          />
        </Field>

        <Field label="Timezone" help="Which midnight the discount drops at. An IANA name, e.g. America/New_York.">
          <input
            value={s.timeZone}
            onChange={(e) => set("timeZone", e.target.value)}
            className={inputCls}
          />
        </Field>

        <Field label="Code prefix" help="Lock-in codes look like PREFIX-A7K2QM. Letters and digits only.">
          <input
            value={s.codePrefix}
            onChange={(e) => set("codePrefix", e.target.value.toUpperCase())}
            className={inputCls}
          />
        </Field>
      </div>

      {/* -------------------------------------------------------- preview -- */}
      <div className="mt-7 rounded-lg border border-rule bg-surface p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted">
            Schedule preview
          </p>
          <p className="text-[0.82rem] text-muted">
            {totalDays(s)} days · {dayLabel(s.startDate)} → {dayLabel(s.endDate, { year: "numeric" })}{" "}
            · {s.startPct}% → {lastPct}% ·{" "}
            <span className={state.phase === "live" ? "text-accent" : ""}>
              {state.phase === "live"
                ? `live now at ${state.pct}% (day ${state.dayOf})`
                : state.phase === "before"
                  ? "not open yet"
                  : "already ended"}
            </span>
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {ladder.map((d) => (
            <span
              key={d.iso}
              title={dayLabel(d.iso, { weekday: "short" })}
              className={`rounded px-2 py-1 text-[0.72rem] tabular-nums ${
                state.phase === "live" && d.index === state.dayOf - 1
                  ? "bg-accent-soft text-accent font-semibold"
                  : "bg-bg text-muted"
              }`}
            >
              {dayLabel(d.iso, { month: "numeric" })} · {d.pct}%
            </span>
          ))}
        </div>

        {sitsFlat && (
          <p className="text-[0.82rem] text-[#e0a08f] mt-4 leading-relaxed">
            This sale hits its floor on {dayLabel(flatFrom.iso)} and sits at {s.floorPct}% for the
            remaining {ladder.length - 1 - flatFrom.index} day
            {ladder.length - 1 - flatFrom.index === 1 ? "" : "s"}. The page handles it — the
            countdown switches to the sale&apos;s end and stops promising a drop — but the urgency
            is gone for that stretch. Raise the step or the starting number to use the whole window.
          </p>
        )}
        {s.stepPct === 0 && (
          <p className="text-[0.82rem] text-[#e0a08f] mt-3 leading-relaxed">
            With a step of 0 the discount never falls, so this is a flat sale. The schedule and the
            daily countdown still render, but there is nothing for them to count down to except the
            end date.
          </p>
        )}
      </div>

      {/* ----------------------------------------------------------- copy -- */}
      <h3 className="font-display text-[1rem] font-semibold mt-10">The words</h3>
      <div className="grid sm:grid-cols-2 gap-4 mt-4">
        <Field label="Eyebrow" help="Small line above the headline. Also labels the CRM note.">
          <input value={s.eyebrow} onChange={(e) => set("eyebrow", e.target.value)} className={inputCls} />
        </Field>

        <Field label="CTA label" help="The primary button, used in the hero and the closer.">
          <input value={s.ctaLabel} onChange={(e) => set("ctaLabel", e.target.value)} className={inputCls} />
        </Field>

        <Field
          label="Headline"
          wide
          help="Write it for day one: the starting discount becomes today's figure as the sale runs, and a sentence about tomorrow drops off once the discount stops falling."
        >
          <input value={s.title} onChange={(e) => set("title", e.target.value)} className={inputCls} />
        </Field>

        <Field label="Lede" wide help="One or two sentences under the headline.">
          <textarea rows={3} value={s.lede} onChange={(e) => set("lede", e.target.value)} className={`${inputCls} resize-y`} />
        </Field>

        <Field
          label="Capacity note"
          wide
          help="Optional, and blank on purpose. Only put a real limit here — an invented spot count is the one urgency tactic that reliably costs more trust than the sale earns."
        >
          <input
            value={s.capacityNote}
            onChange={(e) => set("capacityNote", e.target.value)}
            placeholder="e.g. Four January production slots left."
            className={inputCls}
          />
        </Field>

        <Field label="Form heading" help="Above the lock-in form.">
          <input value={s.lockTitle} onChange={(e) => set("lockTitle", e.target.value)} className={inputCls} />
        </Field>

        <Field label="Form lede">
          <textarea rows={3} value={s.lockLede} onChange={(e) => set("lockLede", e.target.value)} className={`${inputCls} resize-y`} />
        </Field>

        <Field label="Confirmation heading" help="Shown once a rate is locked.">
          <input value={s.confirmTitle} onChange={(e) => set("confirmTitle", e.target.value)} className={inputCls} />
        </Field>

        <Field label="Confirmation body">
          <textarea rows={3} value={s.confirmBody} onChange={(e) => set("confirmBody", e.target.value)} className={`${inputCls} resize-y`} />
        </Field>

        <Field label="Closing heading">
          <input value={s.closingTitle} onChange={(e) => set("closingTitle", e.target.value)} className={inputCls} />
        </Field>

        <Field label="Closing lede">
          <textarea rows={3} value={s.closingLede} onChange={(e) => set("closingLede", e.target.value)} className={`${inputCls} resize-y`} />
        </Field>

        <Field label="Offer rules" wide help="Shown under the form. These are the terms the studio is held to.">
          <textarea rows={4} value={s.terms} onChange={(e) => set("terms", e.target.value)} className={`${inputCls} resize-y`} />
        </Field>

        <Field label="Ended heading" help="Replaces the whole offer once the last day has passed.">
          <input value={s.endedTitle} onChange={(e) => set("endedTitle", e.target.value)} className={inputCls} />
        </Field>

        <Field label="Ended body">
          <textarea rows={3} value={s.endedBody} onChange={(e) => set("endedBody", e.target.value)} className={`${inputCls} resize-y`} />
        </Field>

        <Field label="Page title" help="The browser tab and the search result. Avoid putting a percentage here — it changes daily.">
          <input value={s.metaTitle} onChange={(e) => set("metaTitle", e.target.value)} className={inputCls} />
        </Field>

        <Field label="Meta description">
          <textarea rows={3} value={s.metaDescription} onChange={(e) => set("metaDescription", e.target.value)} className={`${inputCls} resize-y`} />
        </Field>
      </div>

      <div className="flex items-center gap-4 mt-7">
        <button
          type="button"
          onClick={save}
          disabled={pending}
          className="rounded-full bg-accent text-bg border border-accent font-semibold uppercase text-[0.8rem] tracking-[0.08em] px-[1.6em] py-[0.6em] transition-all duration-200 hover:bg-transparent hover:text-accent disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed"
        >
          {pending ? "Saving…" : "Save sale settings"}
        </button>
        <span role="status" aria-live="polite" className="text-[0.86rem] text-muted">
          {message}
        </span>
        <a
          href="/end-of-year-sale"
          target="_blank"
          rel="noreferrer"
          className="ml-auto text-[0.84rem] text-accent hover:underline underline-offset-4"
        >
          View the page ↗
        </a>
      </div>
    </section>
  );
}
