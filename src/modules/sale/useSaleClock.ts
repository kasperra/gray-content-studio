"use client";

import { useEffect, useRef, useState } from "react";
import { saleState, type SaleSettings, type SaleState } from "./sale";

/* The live clock behind the sale page.

   Three things make this trustworthy rather than theatrical:

   1. It re-derives the whole state from the same pure function the server used,
      every tick. So when the countdown reaches zero nothing special happens —
      the next tick simply computes tomorrow's percentage and a fresh deadline,
      and the page rolls over on its own at midnight without a reload.

   2. It runs on the studio's clock, not the visitor's. The server's `now` is
      passed in, the difference against the browser's own clock is measured once
      at mount, and every tick is corrected by it. A machine with a wrong date
      would otherwise be shown a discount the server would refuse to honour —
      and the number on screen has to be the number the form will lock.

   3. It hands back the instant the state was computed from, so the countdown
      subtracts from the same reading the percentage came from. The first render
      returns the server's instant unchanged, which is what keeps the hydration
      pass identical to the delivered HTML. */

/** Past this, a server/browser difference is read as a stale page rather than a
    wrong clock. Comfortably longer than the sale page's own revalidate window
    and shorter than anything that would matter to a percentage. */
const MAX_SKEW_MS = 5 * 60_000;

export type SaleClock = {
  state: SaleState;
  /** The instant `state` was computed from — the clock to measure against. */
  now: number;
};

export function useSaleClock(settings: SaleSettings, serverNow: number): SaleClock {
  const [clock, setClock] = useState<SaleClock>(() => ({
    state: saleState(serverNow, settings),
    now: serverNow,
  }));

  // Measured once, on the effect's first run and before its first tick, so no
  // rendered frame is ever drawn from an uncorrected clock.
  //
  // Beyond a few minutes the difference stops meaning "the visitor's clock is
  // wrong" and starts meaning "this HTML came out of a cache" — these pages are
  // served with ISR, and the promo band is embedded in pages built minutes or
  // hours earlier. Applying a cache's age as a clock correction would freeze
  // the countdown at the moment the page was generated, which is the one
  // failure mode that makes a timer look fake. So a large difference is
  // discarded and the browser's own clock is trusted instead; a visitor whose
  // clock is genuinely days out sees a number the server simply corrects when
  // they submit.
  const skew = useRef<number | null>(null);

  useEffect(() => {
    if (skew.current === null) {
      const measured = serverNow - Date.now();
      skew.current = Math.abs(measured) > MAX_SKEW_MS ? 0 : measured;
    }
    const tick = () => {
      const now = Date.now() + (skew.current ?? 0);
      setClock({ state: saleState(now, settings), now });
    };
    tick();
    // Quarter-second: the seconds digit never visibly stalls, and the work is a
    // handful of date arithmetic — no timers, no layout, nothing to schedule.
    const id = window.setInterval(tick, 250);
    // A phone that slept across midnight comes back to a stale number until its
    // next tick; this closes that window to the moment of return.
    document.addEventListener("visibilitychange", tick);
    window.addEventListener("focus", tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
      window.removeEventListener("focus", tick);
    };
  }, [settings, serverNow]);

  return clock;
}
