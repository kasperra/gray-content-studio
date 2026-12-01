"use client";

import { useActionState, useEffect, useId, useSyncExternalStore } from "react";
import {
  clearDraft,
  getDraftSnapshot,
  getDraftServerSnapshot,
  subscribeToDraft,
} from "@/modules/pricing/estimate-link";
import { computeEstimate } from "@/modules/pricing/compute";
import { DEFAULT_DEPOSIT_PCT, money } from "@/modules/pricing/data";
import { lockInRate, type LockInState } from "./actions";
import type { SaleSettings } from "./sale";
import { saleServices } from "./services";

/* The lock-in form — the only thing on the page that asks for anything.

   It is a quote request wearing a commitment device: the visitor isn't buying,
   they're stopping the clock. That matters for the copy as much as the code,
   because the single biggest reason someone leaves a December sale is "we're
   not ready to start a project this month" — and locking a rate answers it
   without a discount they have to use immediately.

   Field styling follows components/ContactForm so the three inquiry forms on
   the site feel like the same studio. */

const fieldBase =
  "w-full font-body text-base text-ink bg-surface border rounded px-4 py-[0.85em] transition-colors focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50";
const labelCls = "text-[0.78rem] font-medium uppercase tracking-[0.14em] text-muted";
const errorCls = "text-[0.8rem] text-[#e0a08f]";

function fieldCls(invalid: boolean): string {
  return `${fieldBase} ${invalid ? "border-[#e0a08f]" : "border-rule"}`;
}

export function SaleLockInForm({
  settings,
  pct,
  service,
  onServiceChange,
}: {
  settings: SaleSettings;
  /** The live percentage, so the button says what it's about to lock. */
  pct: number;
  /** Held by the page, so a package card's button can fill this in. */
  service: string;
  onServiceChange: (value: string) => void;
}) {
  const [state, formAction, pending] = useActionState<LockInState, FormData>(lockInRate, null);
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const errors = state?.errors ?? {};

  // The estimate handed over from the pricing calculator lives in
  // sessionStorage. Read as an external store, exactly as the contact form
  // does: the server and hydration renders both see null, and it appears on the
  // client without a second render pass written by hand.
  const draft = useSyncExternalStore(subscribeToDraft, getDraftSnapshot, getDraftServerSnapshot);

  // Dropped once the rate is locked, so a second visit doesn't re-attach an
  // estimate that was already sent.
  useEffect(() => {
    if (state?.ok) clearDraft();
  }, [state]);

  // Priced at today's percentage, purely for display — the server recomputes
  // all of it from the rate card before anything is stored.
  const estimate = draft
    ? computeEstimate({
        selections: draft.selections,
        rushId: draft.rushId,
        travelMiles: draft.travelMiles,
        discountType: "pct",
        discountValue: pct,
        depositPct: DEFAULT_DEPOSIT_PCT,
      })
    : null;
  const hasEstimate = Boolean(estimate && estimate.items.length > 0);

  if (state?.ok && state.locked) {
    const l = state.locked;
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-lg border border-accent/40 bg-accent-soft p-8 sm:p-10 text-center"
      >
        <p className="font-display text-[clamp(1.5rem,3.4vw,2rem)] font-semibold leading-tight">
          {l.existing ? "You already have a rate locked." : settings.confirmTitle}
        </p>

        <p className="font-display text-[clamp(3rem,9vw,4.6rem)] font-semibold leading-none tracking-[-0.03em] text-accent mt-6 tabular-nums">
          {l.pct}% off
        </p>
        <p className="text-[0.95rem] text-ink/85 mt-2">on {l.service}</p>

        <dl className="mx-auto mt-7 grid max-w-100 gap-2.5 text-left text-[0.92rem]">
          <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-2.5">
            <dt className="text-muted">Your code</dt>
            <dd className="font-semibold tracking-[0.1em] text-accent">{l.code}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-2.5">
            <dt className="text-muted">Honoured through</dt>
            <dd className="font-medium">{l.honoredUntilLabel}</dd>
          </div>
          {l.total && (
            <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-2.5">
              <dt className="text-muted">Your estimate at this rate</dt>
              <dd className="font-medium tabular-nums">
                {l.total}
                {l.saved && <span className="text-accent"> · saves {l.saved}</span>}
              </dd>
            </div>
          )}
        </dl>

        <p className="text-muted text-[0.95rem] leading-relaxed mt-6 max-w-120 mx-auto">
          {l.existing
            ? "Your rate is the one you locked the first time, which is the better of the two — the discount on this page only falls. We'll reply personally within one business day."
            : settings.confirmBody}
        </p>
        {/* No email is sent for a lock-in, so the page says where the record
            actually is rather than implying an inbox copy that isn't coming. */}
        <p className="text-muted text-[0.82rem] mt-4">
          Keep the code if you like — but it&apos;s on file with your name either way.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="grid gap-5" noValidate>
      {/* Social proof, at the point of decision rather than at the top of the
          page where it decides nothing. */}
      <p className="text-[0.82rem] font-medium tracking-[0.04em] text-accent">
        Trusted by ExxonMobil, Anthem, iHeartRadio, and more
      </p>

      {hasEstimate && estimate && (
        <div className="flex items-center justify-between gap-4 bg-accent-soft border border-accent/40 rounded-md px-4 py-3">
          <p className="text-[0.88rem]">
            <span className="font-semibold text-accent">Estimate attached</span>
            <span className="text-ink/85">
              {" "}
              · {estimate.items.length} service{estimate.items.length === 1 ? "" : "s"} ·{" "}
              {money(estimate.total)} at {pct}%
            </span>
            <span className="block text-muted text-[0.78rem] mt-0.5">
              Locked against these exact selections, so the quote comes back priced.
            </span>
          </p>
          <button
            type="button"
            onClick={() => clearDraft()}
            aria-label="Remove attached estimate"
            className="shrink-0 rounded-full border border-rule w-8 h-8 text-muted hover:text-[#d98a7a] hover:border-[#d98a7a] transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="grid gap-1.5">
          <label htmlFor={id("name")} className={labelCls}>
            Full name
          </label>
          <input
            id={id("name")}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Jane Smith"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? id("name-error") : undefined}
            className={fieldCls(Boolean(errors.name))}
          />
          {errors.name && (
            <p id={id("name-error")} className={errorCls}>
              {errors.name}
            </p>
          )}
        </div>

        <div className="grid gap-1.5">
          <label htmlFor={id("email")} className={labelCls}>
            Email
          </label>
          <input
            id={id("email")}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="jane@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? id("email-error") : undefined}
            className={fieldCls(Boolean(errors.email))}
          />
          {errors.email && (
            <p id={id("email-error")} className={errorCls}>
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="grid gap-1.5">
          <label htmlFor={id("phone")} className={labelCls}>
            Phone
          </label>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="(804) 555-0199"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? id("phone-error") : undefined}
            className={fieldCls(Boolean(errors.phone))}
          />
          {errors.phone && (
            <p id={id("phone-error")} className={errorCls}>
              {errors.phone}
            </p>
          )}
        </div>

        <div className="grid gap-1.5">
          <label htmlFor={id("service")} className={labelCls}>
            Lock the discount on
          </label>
          <select
            id={id("service")}
            name="service"
            required
            value={service}
            onChange={(e) => onServiceChange(e.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? id("service-error") : undefined}
            className={fieldCls(Boolean(errors.service))}
          >
            <option value="" disabled>
              Select one
            </option>
            {saleServices().map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id={id("service-error")} className={errorCls}>
              {errors.service}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-1.5">
        <label htmlFor={id("notes")} className={labelCls}>
          What are we making?{" "}
          <span className="normal-case tracking-normal font-normal opacity-75">(optional)</span>
        </label>
        <textarea
          id={id("notes")}
          name="notes"
          rows={4}
          placeholder={
            hasEstimate
              ? "Anything beyond the attached estimate? Timeline, goals, references…"
              : "Timeline, goals, references — anything helps. If you're not sure yet, say that."
          }
          className={`${fieldCls(false)} resize-y min-h-[110px]`}
        />
      </div>

      {draft && <input type="hidden" name="estimate" value={JSON.stringify(draft)} />}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] w-px h-px overflow-hidden"
      />

      <p
        role="status"
        aria-live="polite"
        className={`text-[0.95rem] min-h-[1.4em] ${
          state ? (state.ok ? "text-[#8ec98e]" : "text-[#d98a7a]") : ""
        }`}
      >
        {pending ? "Locking your rate…" : state?.message ?? ""}
      </p>

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-accent text-bg border border-accent font-semibold uppercase text-[0.88rem] tracking-[0.08em] px-[1.9em] py-[0.9em] transition-all duration-200 hover:bg-transparent hover:text-accent hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:hover:translate-y-0 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
      >
        {pending ? "Locking…" : `Lock in ${pct}% off`}
      </button>

      {/* Risk reversal, directly under the button that needs it. */}
      <p className="text-[0.85rem] text-muted text-center -mt-1.5">
        Takes a minute · costs nothing · commits you to nothing
      </p>
      <p className="text-muted text-[0.78rem] leading-relaxed">{settings.terms}</p>
    </form>
  );
}
