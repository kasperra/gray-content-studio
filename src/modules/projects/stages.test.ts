import assert from "node:assert/strict";
import { PHASES, phaseIndex, STAGES } from "./stages";

// Every stage belongs to exactly one phase, in the same order, or a client's
// project would appear to jump backwards when the studio moves it on.
assert.deepEqual(PHASES.flatMap((p) => p.stages), STAGES.map((s) => s.id));
for (let i = 1; i < STAGES.length; i++) assert.ok(phaseIndex(STAGES[i].id) >= phaseIndex(STAGES[i - 1].id));
