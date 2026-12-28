"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  PRICING_CATEGORIES,
  RUSH_OPTIONS,
  TRAVEL_FREE_MILES,
  TRAVEL_RATE,
  DEFAULT_DEPOSIT_PCT,
  money,
  type RushId,
  type Service,
} from "./data";
import { computeEstimate, type Estimate, type EstimateInput } from "./compute";

export type BuilderState = {
  selections: Record<string, number>;
  rushId: RushId;
  travelMiles: number;
  discountType: "none" | "pct" | "flat";
  discountValue: number;
  depositPct: number;
};

export const emptyBuilderState = (): BuilderState => ({
  selections: {},
  rushId: "none",
  travelMiles: 0,
  discountType: "none",
  discountValue: 0,
  depositPct: DEFAULT_DEPOSIT_PCT,
});

const fieldCls =
  "w-full font-body text-[0.95rem] text-ink bg-bg border border-rule rounded px-3 py-2 focus:outline-none focus:border-accent transition-colors";
const labelCls = "text-[0.72rem] font-medium uppercase tracking-[0.14em] text-muted";

/** Interactive service calculator. mode="public" = estimate only; mode="admin" adds discount/deposit + rate editing. */
export function EstimateBuilder({
  mode,
  state,
  onChange,
  priceOverrides = {},
  onPriceOverride,
  sidebar,
}: {
  mode: "public" | "admin";
  state: BuilderState;
  onChange: (next: BuilderState) => void;
  priceOverrides?: Record<string, number>;
  onPriceOverride?: (serviceId: string, price: number | null) => void;
  /** Extra content rendered under the totals (CTAs, save buttons) */
  sidebar?: (estimate: Estimate) => React.ReactNode;
}) {
  const [open, setOpen] = useState<Record<string, boolean>>({ [PRICING_CATEGORIES[0].id]: true });
  const [editRates, setEditRates] = useState(false);
  const [query, setQuery] = useState("");
  const totals = useRef<HTMLElement>(null);
  const totalsShowing = useOnScreen(totals);

  const estimate = useMemo(() => {
    const input: EstimateInput = { ...state, priceOverrides };
    return computeEstimate(input);
  }, [state, priceOverrides]);

  const setQty = (id: string, qty: number) => {
    const selections = { ...state.selections };
    if (qty > 0) selections[id] = qty;
    else delete selections[id];
    onChange({ ...state, selections });
  };

  const row = (svc: Service) => {
    const qty = state.selections[svc.id] ?? 0;
    const price = priceOverrides[svc.id] ?? svc.price;
    const selected = qty > 0;
    return (
      <div
        key={svc.id}
        className={`flex flex-wrap sm:flex-nowrap items-center gap-x-4 gap-y-2 px-4 sm:px-5 py-2.5 border-t border-rule transition-colors ${
          selected ? "bg-accent/8" : "hover:bg-ink/3"
        }`}
      >
        <label className="flex items-center gap-3.5 basis-full sm:basis-auto sm:flex-1 min-w-0 min-h-11 cursor-pointer">
          <input
            type="checkbox"
            checked={selected}
            onChange={(e) => setQty(svc.id, e.target.checked ? 1 : 0)}
            className="accent-accent w-[18px] h-[18px] shrink-0 cursor-pointer"
          />
          <span className="text-[0.95rem] leading-snug">{svc.name}</span>
        </label>
        {editRates && onPriceOverride ? (
          <input
            type="number"
            min={0}
            step={0.01}
            defaultValue={price}
            onBlur={(e) => {
              const v = parseFloat(e.target.value);
              if (!isNaN(v) && v >= 0) onPriceOverride(svc.id, v === svc.price ? null : v);
            }}
            aria-label={`Unit price for ${svc.name}`}
            className={`${fieldCls} !w-28 text-right !border-accent py-1`}
          />
        ) : (
          <span
            className={`pl-8 sm:pl-0 text-[0.88rem] tabular-nums sm:text-right ${
              priceOverrides[svc.id] != null ? "text-accent" : "text-muted"
            }`}
          >
            {money(price)} <span className="lowercase">/ {svc.unit}</span>
          </span>
        )}
        <span className="ml-auto sm:ml-0 flex items-center rounded border border-rule bg-bg">
          <StepButton label={`One less ${svc.name}`} disabled={!selected} onClick={() => setQty(svc.id, qty - 1)}>
            −
          </StepButton>
          <input
            type="number"
            min={0}
            step={1}
            value={qty || ""}
            placeholder="0"
            onChange={(e) => setQty(svc.id, Math.max(0, parseFloat(e.target.value) || 0))}
            aria-label={`Quantity of ${svc.name}`}
            className="w-11 h-10 bg-transparent text-center text-[0.95rem] tabular-nums focus:outline-none focus:text-accent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <StepButton label={`One more ${svc.name}`} onClick={() => setQty(svc.id, qty + 1)}>
            +
          </StepButton>
        </span>
      </div>
    );
  };

  const q = query.trim().toLowerCase();
  const matches = q
    ? PRICING_CATEGORIES.flatMap((c) =>
        c.services.filter((s) => `${s.name} ${c.name}`.toLowerCase().includes(q))
      )
    : [];

  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
      <div className="min-w-0">
        <label htmlFor="eb-search" className="sr-only">
          Search the rate card
        </label>
        <input
          id="eb-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the rate card, e.g. drone"
          className={`${fieldCls} !bg-surface !text-base !py-3.5 !px-5 mb-4`}
        />
        {mode === "admin" && (
          <label className="flex items-center gap-2.5 mb-4 text-[0.82rem] text-muted cursor-pointer select-none">
            <input
              type="checkbox"
              checked={editRates}
              onChange={(e) => setEditRates(e.target.checked)}
              className="accent-[var(--color-accent)] w-4 h-4"
            />
            Edit rates (overrides persist for future estimates)
          </label>
        )}
        {q && (
          <div className="border border-rule rounded-md overflow-hidden">
            <p role="status" className="px-5 py-3 text-[0.9rem] text-muted">
              {matches.length === 0
                ? `Nothing on the rate card matches "${query.trim()}". Try a broader word, or ask us about it.`
                : `${matches.length} ${matches.length === 1 ? "service" : "services"}`}
            </p>
            {matches.map(row)}
          </div>
        )}
        <div className="space-y-3" hidden={Boolean(q)}>
          {PRICING_CATEGORIES.map((cat) => {
            const selCount = cat.services.filter((s) => state.selections[s.id] > 0).length;
            const isOpen = open[cat.id] ?? selCount > 0;
            return (
              <div key={cat.id} className="border border-rule rounded-md overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen({ ...open, [cat.id]: !isOpen })}
                  className="w-full flex items-center justify-between gap-4 text-left px-5 py-3.5 bg-surface-2 text-[0.92rem] font-semibold cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
                >
                  <span>{cat.name}</span>
                  <span className="flex items-center gap-3.5 text-[0.82rem] font-medium text-muted">
                    {selCount > 0 && <span className="text-accent whitespace-nowrap">{selCount} selected</span>}
                    <span>{cat.services.length}</span>
                    <svg
                      viewBox="0 0 12 8"
                      width="12"
                      height="8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                      className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                    >
                      <path d="m1 1.5 5 5 5-5" />
                    </svg>
                  </span>
                </button>
                {isOpen && (
                  <div>
                    {cat.services.map(row)}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          <div className="grid gap-1.5">
            <label htmlFor="eb-rush" className={labelCls}>Delivery Speed</label>
            <select
              id="eb-rush"
              value={state.rushId}
              onChange={(e) => onChange({ ...state, rushId: e.target.value as RushId })}
              className={fieldCls}
            >
              {RUSH_OPTIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                  {r.pct > 0 ? ` (+${r.pct}%)` : ""}
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="eb-miles" className={labelCls}>
              Travel — round-trip miles (first {TRAVEL_FREE_MILES} free, then ${TRAVEL_RATE}/mi)
            </label>
            <input
              id="eb-miles"
              type="number"
              min={0}
              step={1}
              value={state.travelMiles || ""}
              placeholder="0"
              onChange={(e) => onChange({ ...state, travelMiles: Math.max(0, parseFloat(e.target.value) || 0) })}
              className={fieldCls}
            />
          </div>
        </div>
      </div>

      {/* Totals */}
      <aside
        ref={totals}
        id="estimate"
        aria-label="Your estimate"
        className="lg:sticky lg:top-24 lg:max-h-[calc(100svh-7.5rem)] flex flex-col overflow-y-auto scroll-mt-24 bg-surface border border-rule rounded-lg"
      >
        {/* The figures scroll; the buttons under them never leave the screen. */}
        <div className="p-6 lg:min-h-48 lg:overflow-y-auto">
        <p className="text-muted text-[0.92rem]">Your estimate</p>
        <p
          className={`font-display font-semibold tracking-[-0.03em] leading-none text-[2.6rem] tabular-nums mt-2 transition-colors ${
            estimate.total > 0 ? "text-accent" : "text-muted"
          }`}
        >
          <Rolling value={estimate.total} />
        </p>
        <Breakdown estimate={estimate} />
        {estimate.items.length > 0 ? (
          <ul className="mt-5 mb-4 border-t border-rule">
            {estimate.items.map((i) => (
              <li key={i.id} className="flex items-start gap-3 border-b border-rule py-2 text-[0.9rem]">
                <span className="flex-1 min-w-0 leading-snug pt-0.5">
                  {i.name}
                  {i.qty !== 1 && <span className="text-muted"> × {i.qty}</span>}
                </span>
                <span className="tabular-nums pt-0.5">{money(i.total)}</span>
                <button
                  type="button"
                  onClick={() => setQty(i.id, 0)}
                  aria-label={`Remove ${i.name}`}
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-muted hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <svg viewBox="0 0 10 10" width="10" height="10" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="m1 1 8 8M9 1 1 9" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted text-[0.92rem] leading-relaxed mt-4 mb-4">
            Tick a service and it lands here, with the total.
          </p>
        )}
        <Row label="Services Subtotal" value={money(estimate.subtotal)} />
        {estimate.rushPct > 0 && (
          <Row label={`${estimate.rushName} (+${estimate.rushPct}%)`} value={money(estimate.rushAmt)} />
        )}
        {estimate.travelAmt > 0 && <Row label="Travel Fee" value={money(estimate.travelAmt)} />}
        {mode === "admin" && (
          <div className="grid grid-cols-3 gap-3 my-4">
            <div className="grid gap-1">
              <label htmlFor="eb-dtype" className={labelCls}>Discount</label>
              <select
                id="eb-dtype"
                value={state.discountType}
                onChange={(e) => onChange({ ...state, discountType: e.target.value as BuilderState["discountType"] })}
                className={fieldCls}
              >
                <option value="none">None</option>
                <option value="pct">%</option>
                <option value="flat">$</option>
              </select>
            </div>
            <div className="grid gap-1">
              <label htmlFor="eb-dval" className={labelCls}>Amount</label>
              <input
                id="eb-dval"
                type="number"
                min={0}
                value={state.discountValue || ""}
                placeholder="0"
                onChange={(e) => onChange({ ...state, discountValue: Math.max(0, parseFloat(e.target.value) || 0) })}
                className={fieldCls}
              />
            </div>
            <div className="grid gap-1">
              <label htmlFor="eb-dep" className={labelCls}>Deposit %</label>
              <input
                id="eb-dep"
                type="number"
                min={0}
                max={100}
                value={state.depositPct}
                onChange={(e) => onChange({ ...state, depositPct: Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)) })}
                className={fieldCls}
              />
            </div>
          </div>
        )}
        {estimate.discountAmt > 0 && <Row label="Discount" value={`−${money(estimate.discountAmt)}`} />}
        <Row label={`Deposit to book (${estimate.depositPct}%)`} value={money(estimate.deposit)} />
        <Row label="Balance on delivery" value={money(estimate.balance)} />
        </div>
        {sidebar && <div className="shrink-0 border-t border-rule px-6 py-5">{sidebar(estimate)}</div>}
      </aside>

      {/* On a phone the totals sit below a very long list, so carry the number along. */}
      {mode === "public" && estimate.items.length > 0 && !totalsShowing && (
        <div className="lg:hidden fixed inset-x-0 bottom-0 z-50 border-t border-rule bg-surface px-[4vw] pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <a href="#estimate" className="flex items-center justify-between gap-4 min-h-11">
            <span className="text-[0.92rem]">
              {estimate.items.length} {estimate.items.length === 1 ? "service" : "services"}
            </span>
            <span className="font-display text-accent text-[1.35rem] font-semibold tabular-nums">
              <Rolling value={estimate.total} />
            </span>
            <span className="text-[0.92rem] font-semibold underline underline-offset-4">Review</span>
          </a>
        </div>
      )}
    </div>
  );
}

function StepButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid h-10 w-10 place-items-center text-[1.1rem] text-ink/80 hover:text-accent cursor-pointer disabled:opacity-30 disabled:cursor-default focus-visible:outline-2 focus-visible:outline-accent"
    >
      {children}
    </button>
  );
}

/** Where the money goes, by category. Shades of one hue, largest share first. */
function Breakdown({ estimate }: { estimate: Estimate }) {
  const byCategory = new Map<string, number>();
  for (const i of estimate.items) byCategory.set(i.category, (byCategory.get(i.category) ?? 0) + i.total);
  const parts = [...byCategory].sort((a, b) => b[1] - a[1]);
  if (parts.length < 2 || estimate.subtotal <= 0) return null;
  const shade = (i: number) => Math.max(0.2, 1 - i * 0.24);
  return (
    <div className="mt-5">
      <div aria-hidden="true" className="flex h-2 gap-0.5 overflow-hidden rounded-full">
        {parts.map(([name, amt], i) => (
          <span key={name} className="bg-accent" style={{ flexGrow: amt, flexBasis: 0, opacity: shade(i) }} />
        ))}
      </div>
      <ul className="mt-3 space-y-1 text-[0.84rem] text-muted">
        {parts.map(([name, amt], i) => (
          <li key={name} className="flex items-center gap-2">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-accent" style={{ opacity: shade(i) }} />
            <span className="flex-1">{name}</span>
            <span className="tabular-nums">{Math.round((amt / estimate.subtotal) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Rolls to a new figure. Writes to the DOM directly so typing a quantity
    doesn't re-render an 86-row list sixty times a second. */
function Rolling({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  // Constant, so React never writes over the figure being rolled.
  const [initial] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const from = shown.current;
    if (from === value || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      shown.current = value;
      el.textContent = money(value);
      return;
    }
    const start = performance.now();
    let raf = requestAnimationFrame(function step(now) {
      const p = Math.min(1, Math.max(0, (now - start) / 450));
      shown.current = p === 1 ? value : from + (value - from) * (1 - (1 - p) ** 4);
      el.textContent = money(shown.current);
      if (p < 1) raf = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return (
    <>
      <span ref={ref} aria-hidden="true">
        {money(initial)}
      </span>
      <span className="sr-only">{money(value)}</span>
    </>
  );
}

function useOnScreen(ref: React.RefObject<HTMLElement | null>): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting));
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
  return on;
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 py-1.5 text-[0.93rem] text-muted tabular-nums">
      <span>{label}</span>
      <span className="text-ink">{value}</span>
    </div>
  );
}
