"use client";

import Link from "next/link";
import { Container } from "@/components/sections";
import { SALE_SLUG, countdownParts, dayLabel, type SaleSettings } from "./sale";
import { useSaleClock } from "./useSaleClock";

/* The sale, restated as a band inside another page.

   Same job as CampaignPromo: it renders nothing at all when no sale is running,
   so a host page doesn't need to know whether one is on. Two differences from
   that one, both because this offer is a moving number rather than a fixed
   price:

   - it's a client component, so the percentage and the countdown are live
     wherever it's embedded — including on a page that was generated minutes ago
     (see the skew note in useSaleClock);
   - the buttons go to the sale page rather than jumping to an anchor that only
     exists there.

   Deliberately compact. On the pricing page it sits directly above a rate card
   it is discounting, and the one thing a visitor needs from it is the number
   and a way through. */

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

export function SalePromo({
  settings,
  serverNow,
  /** Set on the pricing page, where the band is discounting the list below it. */
  context = "page",
}: {
  settings: SaleSettings;
  serverNow: number;
  context?: "page" | "ratecard";
}) {
  const { state, now } = useSaleClock(settings, serverNow);

  if (!settings.enabled || state.phase !== "live") return null;

  const { hours, minutes, seconds } = countdownParts(state.deadline, now);
  const pad = (n: number) => String(n).padStart(2, "0");
  const href = `/${SALE_SLUG}`;

  return (
    <section
      aria-labelledby="sale-promo"
      className="relative overflow-hidden border-y border-rule py-12 sm:py-14"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(70% 70% at 12% 0%, var(--color-accent-soft), transparent 62%), radial-gradient(55% 60% at 100% 100%, var(--color-mahogany-soft), transparent 68%)",
        }}
      />
      <Container>
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-12 items-center">
          <div>
            <p className="font-body text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-accent">
              {settings.eyebrow}
              <span className="text-muted">
                {" · "}Day {state.dayOf} of {state.totalDays}
              </span>
            </p>

            <h2
              id="sale-promo"
              className="font-display font-semibold leading-[1.06] tracking-[-0.02em] text-[clamp(1.7rem,4.4vw,2.6rem)] mt-3"
            >
              <span className="text-accent tabular-nums">{state.pct}% off</span>{" "}
              {context === "ratecard"
                ? "every price on this card — today."
                : "everything in the studio — today."}
            </h2>

            <p className="text-muted text-[1rem] leading-relaxed max-w-128 mt-3">
              {state.nextPct === null
                ? "This is the last day of the sale. Lock the rate and use it when you're ready."
                : `It drops to ${state.nextPct}% at midnight and keeps falling until ${dayLabel(
                    settings.endDate
                  )}. Lock today's rate now and it holds for ${settings.honorDays} days — even if the project starts next year.`}
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 mt-7">
              <Link
                href={href}
                className={`inline-block rounded-full bg-accent text-bg border border-accent font-semibold uppercase text-[0.84rem] sm:text-[0.88rem] tracking-[0.08em] px-[1.7em] sm:px-[1.9em] py-[0.85em] text-center transition-all duration-200 hover:bg-transparent hover:text-accent hover:-translate-y-0.5 active:translate-y-0 ${FOCUS}`}
              >
                Lock in {state.pct}% off
              </Link>
              <Link
                href={href}
                className={`inline-block rounded-full border border-rule text-ink text-center font-semibold uppercase text-[0.84rem] sm:text-[0.88rem] tracking-[0.08em] px-[1.7em] sm:px-[1.9em] py-[0.85em] transition-colors hover:border-accent hover:text-accent ${FOCUS}`}
              >
                See the full schedule
              </Link>
            </div>
          </div>

          {/* The clock, as one line of digits — the band is a signpost, not the
              sale page, so it doesn't repeat the whole countdown block. */}
          <div className="lg:text-right">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-muted">
              {state.nextPct === null ? "Sale ends in" : `${state.nextPct}% in`}
            </p>
            <p className="font-display text-[clamp(2.2rem,7vw,3.2rem)] font-semibold leading-none tracking-[-0.02em] mt-2 tabular-nums">
              {pad(hours)}:{pad(minutes)}:{pad(seconds)}
            </p>
            <p className="text-muted text-[0.74rem] mt-2">Hours · Minutes · Seconds</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
