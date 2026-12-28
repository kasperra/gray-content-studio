import assert from "node:assert/strict";
import { computeEstimate, type EstimateInput } from "./compute";
import { findService } from "./data";
import { proposalOverrides, quotedRates } from "./rates";

const input: EstimateInput = {
  selections: { consult: 2, creative: 1 },
  rushId: "none",
  travelMiles: 0,
  discountType: "none",
  discountValue: 0,
  depositPct: 50,
};
const list = findService("creative")!.price;
const saved = computeEstimate({ ...input, priceOverrides: { creative: list + 150 } });
const quoted = quotedRates(saved.items);
const reopen = (browser: Record<string, number>) =>
  computeEstimate({ ...input, priceOverrides: proposalOverrides(browser, quoted) }).total;

assert.equal(reopen({}), saved.total, "a browser without the custom rate keeps the quote");
assert.equal(reopen({ creative: 1, consult: 1 }), saved.total, "newer browser rates don't reprice a quote");

// Services the proposal didn't include still use this browser's rates.
assert.deepEqual(proposalOverrides({ drone: 999 }, quoted), { drone: 999, creative: list + 150 });

// A quote at list price beats a browser override without showing as custom.
assert.deepEqual(proposalOverrides({ creative: 1 }, { creative: list }), {});

// Rows saved without a price fall back to the rate card.
assert.deepEqual(quotedRates([{ id: "creative" }]), {});

console.log("rates: all checks passed");
