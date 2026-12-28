import assert from "node:assert/strict";
import { EVENT_PACKAGES } from "@/content/site";
import { BUNDLES } from "./bundles";
import { findService } from "./data";
import { estimateFromDraft } from "./estimate-link";
import { EVENT_ADDONS, EVENT_TIERS, eventSelections } from "./event-plan";

const total = (s: Record<string, number>) =>
  estimateFromDraft({ selections: s, rushId: "none", travelMiles: 0 }).total;

// Every line the planner can add must be on the rate card.
for (const id of [...EVENT_TIERS.map((t) => t.id), ...EVENT_ADDONS, "evthour"]) assert.ok(findService(id), id);

// The hours here have to be the hours the published packages promise.
for (const t of EVENT_TIERS) {
  const pkg = EVENT_PACKAGES.find((p) => p.bundleId === t.bundleId);
  assert.ok(pkg, t.bundleId);
  assert.ok(pkg.includes[0].startsWith(`Up to ${t.hours} hours`), `${pkg.name} hours drifted`);
  assert.equal(pkg.price, `from $${findService(t.id)!.price.toLocaleString("en-US")}`);
  assert.deepEqual(BUNDLES.find((b) => b.id === t.bundleId)?.selections, { [t.id]: 1 });
  // Nothing extra inside the included time.
  assert.deepEqual(eventSelections(t.id, t.hours, []), { [t.id]: 1 });
  assert.deepEqual(eventSelections(t.id, 1, []), { [t.id]: 1 });
}

assert.equal(total(eventSelections("evtstory", 6, ["evtselects"])), 850 + 2 * 125 + 150);
assert.deepEqual(eventSelections("evtstory", 4, ["nope"]), { evtstory: 1 });
