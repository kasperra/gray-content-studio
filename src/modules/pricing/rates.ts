import { findService } from "./data";

type Rates = Record<string, number>;

/** The unit prices a saved proposal was quoted at, by service. */
export function quotedRates(items: { id: string; price?: number }[]): Rates {
  const rates: Rates = {};
  for (const { id, price } of items) {
    if (typeof price === "number" && Number.isFinite(price)) rates[id] = price;
  }
  return rates;
}

/** The overrides to price a proposal with. What the client was quoted beats
    this browser's saved rates, so opening a proposal can never reprice it.
    Rates that equal the rate card are dropped: they aren't overrides. */
export function proposalOverrides(browser: Rates, quoted: Rates): Rates {
  return Object.fromEntries(
    Object.entries({ ...browser, ...quoted }).filter(([id, price]) => price !== findService(id)?.price)
  );
}
