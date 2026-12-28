import assert from "node:assert/strict";
import { decodeEstimate, encodeEstimate, type EstimateDraft } from "./estimate-link";

const draft: EstimateDraft = {
  selections: { commercial: 1, colorgrade: 2.5 },
  rushId: "rush48",
  travelMiles: 80,
};
assert.deepEqual(decodeEstimate("#" + encodeEstimate(draft)), draft, "a link round-trips");
assert.deepEqual(
  decodeEstimate(encodeEstimate({ selections: { script: 1 }, rushId: "none", travelMiles: 0 })),
  { selections: { script: 1 }, rushId: "none", travelMiles: 0 }
);

// Other fragments used on /pricing must not be mistaken for an estimate.
for (const other of ["", "#calculator", "#event-coverage", "#e=", "#e=nope*4", "#e=script*-2", "#e=script*x"]) {
  assert.equal(decodeEstimate(other), null, `"${other}" is not an estimate`);
}

// Links are untrusted: unknown services drop out and numbers are clamped.
assert.deepEqual(decodeEstimate("#e=script*1~constructor*3&r=free&mi=-5"), {
  selections: { script: 1 },
  rushId: "none",
  travelMiles: 0,
});
assert.equal(decodeEstimate("#e=script*99999999")!.selections.script, 10000);

console.log("estimate-link: all checks passed");
