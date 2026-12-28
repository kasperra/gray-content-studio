"use client";

import Link from "next/link";
import { useState } from "react";
import { EVENT_PACKAGES } from "@/content/site";
import { findService, money } from "@/modules/pricing/data";
import { encodeEstimate, estimateFromDraft, saveDraft } from "@/modules/pricing/estimate-link";
import {
  EVENT_ADDONS,
  EVENT_TIERS,
  eventSelections,
  MAX_EVENT_HOURS,
  type EventTierId,
} from "@/modules/pricing/event-plan";

const HOUR_RATE = findService("evthour")!.price;
const hrs = (n: number) => `${n} ${n === 1 ? "hour" : "hours"}`;

/** Package, hours and extras in one place, priced from the rate card. The plan
    travels to the contact form or the calculator, so nobody retypes it. */
export function EventPlanner() {
  const [tierId, setTierId] = useState<EventTierId>("evtstory");
  const [hours, setHours] = useState(4);
  const [addons, setAddons] = useState<string[]>([]);

  const tier = EVENT_TIERS.find((t) => t.id === tierId)!;
  const extra = Math.max(0, hours - tier.hours);
  const draft = { selections: eventSelections(tierId, hours, addons), rushId: "none" as const, travelMiles: 0 };
  const estimate = estimateFromDraft(draft);

  const pick = (next: (typeof EVENT_TIERS)[number]) => {
    // Follow the package's own hours until the visitor sets theirs.
    if (hours === tier.hours) setHours(next.hours);
    setTierId(next.id);
  };

  return (
    <div>
      <fieldset>
        <legend className="sr-only">Choose a package</legend>
        <div className="grid md:grid-cols-3 gap-4">
          {EVENT_TIERS.map((t) => {
            const p = EVENT_PACKAGES.find((x) => x.bundleId === t.bundleId)!;
            const on = t.id === tierId;
            return (
              <label
                key={t.id}
                className={`relative flex flex-col rounded-lg border p-7 cursor-pointer transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent ${
                  on ? "border-accent bg-accent-soft" : "border-rule bg-surface hover:border-ink/35"
                }`}
              >
                <input
                  type="radio"
                  name="event-package"
                  checked={on}
                  onChange={() => pick(t)}
                  className="absolute right-6 top-7 h-5 w-5 accent-accent scheme-dark cursor-pointer"
                />
                <h3 className="font-display text-[1.35rem] font-semibold pr-9">{p.name}</h3>
                <p className="font-display text-accent text-[1.7rem] font-semibold tracking-[-0.02em] mt-1">{p.price}</p>
                <p className="text-muted text-[0.95rem] mt-2">
                  {p.tagline}
                  {t.id === "evtstory" && <span className="text-ink"> Our most booked.</span>}
                </p>
                <ul className="mt-5 grid gap-2 text-[0.95rem] text-ink/85">
                  {p.includes.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <p className="text-muted text-[0.88rem] leading-relaxed mt-auto pt-6">{p.note}</p>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-x-16 gap-y-12 items-start mt-14">
        <div>
          <label htmlFor="event-hours" className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <span className="font-display text-[1.35rem] font-semibold">How long does it run?</span>
            <span className="text-muted text-[0.98rem] tabular-nums">
              <span className="text-ink">{hrs(hours)}</span>
              {extra > 0 ? `, ${extra} beyond the package at ${money(HOUR_RATE)} each` : ", all included"}
            </span>
          </label>
          <div className="relative mt-5 rounded-md has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-accent">
            <div aria-hidden="true" className="flex gap-1">
              {Array.from({ length: MAX_EVENT_HOURS }, (_, i) => (
                <span
                  key={i}
                  className={`grid h-14 flex-1 place-items-center rounded-sm font-display text-[0.95rem] font-semibold tabular-nums transition-colors ${
                    i >= hours
                      ? "bg-surface-2 text-muted"
                      : i < tier.hours
                        ? "bg-accent text-bg"
                        : "border border-accent bg-accent-soft text-accent"
                  }`}
                >
                  {i + 1}
                </span>
              ))}
            </div>
            <input
              id="event-hours"
              type="range"
              min={1}
              max={MAX_EVENT_HOURS}
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              aria-valuetext={hrs(hours)}
              className="hours-range absolute inset-0 h-full w-full opacity-0 cursor-pointer"
            />
          </div>

          <fieldset className="mt-12">
            <legend className="font-display text-[1.35rem] font-semibold">Add anything else?</legend>
            <ul className="grid sm:grid-cols-2 gap-x-10 mt-4 border-t border-rule">
              {EVENT_ADDONS.map((id) => {
                const s = findService(id)!;
                const on = addons.includes(id);
                return (
                  <li key={id} className="border-b border-rule">
                    <label className="flex items-center gap-3.5 min-h-14 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => setAddons(on ? addons.filter((a) => a !== id) : [...addons, id])}
                        className="accent-accent scheme-dark h-[18px] w-[18px] shrink-0 cursor-pointer"
                      />
                      <span className="grow text-[0.98rem] leading-snug">{s.name.replace(/ Event(?= )/, "").replace(/^Event /, "")}</span>
                      <span className={`tabular-nums text-[0.95rem] ${on ? "text-ink" : "text-muted"}`}>{money(s.price)}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
            <p className="text-muted text-[0.92rem] leading-relaxed mt-5 max-w-[62ch]">
              Drone flights depend on local permission. Recording a full talk or presentation is quoted per event. The
              first 25 round-trip miles are included, then travel is $0.75 a mile.
            </p>
          </fieldset>
        </div>

        <div className="lg:sticky lg:top-28 rounded-lg border border-rule bg-surface p-7">
          <p role="status" className="text-muted text-[0.95rem]">
            Starting estimate
            <span className="block font-display text-[2.8rem] font-semibold leading-none tracking-[-0.03em] tabular-nums text-accent mt-2">
              {money(estimate.total)}
            </span>
          </p>
          <ul className="mt-6 border-t border-rule">
            {estimate.items.map((i) => (
              <li key={i.id} className="flex justify-between gap-5 border-b border-rule py-2.5 text-[0.93rem]">
                <span className="text-ink/85">
                  {i.name}
                  {i.qty > 1 && <span className="text-muted"> × {i.qty}</span>}
                </span>
                <span className="text-muted tabular-nums">{money(i.total)}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/#contact"
            onClick={() => saveDraft(draft)}
            className="mt-7 block rounded-full border border-accent bg-accent px-5 py-3.5 text-center font-semibold text-bg transition-colors hover:bg-transparent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Check your date with this plan
          </Link>
          <Link
            href={`/pricing#${encodeEstimate(draft)}`}
            className="mt-4 block text-center text-[0.95rem] text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-ink"
          >
            Fine-tune it in the calculator
          </Link>
          <p className="text-muted text-[0.86rem] mt-6 leading-relaxed">
            Final quotes vary with location, production requirements, deliverables, staffing, turnaround, and travel.
          </p>
        </div>
      </div>
    </div>
  );
}
