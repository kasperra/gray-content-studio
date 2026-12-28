/* Checks for the declining-discount sale.
 *
 *   npx tsx src/modules/sale/sale.test.ts
 *   npm test -- sale
 *
 * The thing worth guarding here is the schedule. A sale whose percentage is
 * wrong by a day is a sale that either gives away a point it didn't mean to or
 * quietly breaks a promise printed on the page — and both are invisible until a
 * customer does the arithmetic. So the ladder, the midnight boundary, the
 * timezone and the floor are all pinned, including on the two days a year the
 * offset moves.
 */
import assert from "node:assert/strict";
import {
  SALE_DEFAULTS,
  addDays,
  countdownParts,
  costOfWaiting,
  dollars,
  epochDay,
  honoredUntil,
  lockCode,
  parseSaleSettings,
  pctForDayIndex,
  saleLadder,
  saleLine,
  saleState,
  serializeSaleSettings,
  totalDays,
  validateLockIn,
  zonedDayStart,
  zonedIsoDay,
  type SaleSettings,
} from "./sale";
import { saleServices, serviceValues } from "./services";

const s = SALE_DEFAULTS;
const TZ = s.timeZone;

/* ---------------------------------------------------------------- calendar -- */

assert.equal(addDays("2026-12-01", 0), "2026-12-01");
assert.equal(addDays("2026-12-31", 1), "2027-01-01", "the sale's end rolls into the new year");
assert.equal(addDays("2026-02-28", 1), "2026-03-01", "2026 is not a leap year");
assert.equal(epochDay("2026-12-31") - epochDay("2026-12-01"), 30);

// Local midnight in New York is 05:00 UTC in winter and 04:00 UTC in summer.
assert.equal(
  zonedDayStart("2026-12-01", TZ),
  Date.UTC(2026, 11, 1, 5, 0, 0),
  "December midnight in New York is 05:00 UTC"
);
assert.equal(
  zonedDayStart("2026-07-01", TZ),
  Date.UTC(2026, 6, 1, 4, 0, 0),
  "July midnight in New York is 04:00 UTC — the offset is read, not assumed"
);
// The spring-forward day itself: the boundary is still real midnight.
assert.equal(zonedDayStart("2026-03-08", TZ), Date.UTC(2026, 2, 8, 5, 0, 0));
assert.equal(zonedDayStart("2026-03-09", TZ), Date.UTC(2026, 2, 9, 4, 0, 0));

// An instant one millisecond either side of midnight belongs to the right day.
assert.equal(zonedIsoDay(zonedDayStart("2026-12-02", TZ), TZ), "2026-12-02");
assert.equal(zonedIsoDay(zonedDayStart("2026-12-02", TZ) - 1, TZ), "2026-12-01");

/* ------------------------------------------------------------------ ladder -- */

const ladder = saleLadder(s);
assert.equal(ladder.length, 31, "December 1–31 inclusive");
assert.equal(totalDays(s), 31);
assert.equal(ladder[0].pct, 50, "day one is the headline number");
assert.equal(ladder[0].iso, "2026-12-01");
assert.equal(ladder[30].pct, 20, "50 − 30 steps lands exactly on the floor");
assert.equal(ladder[30].iso, "2026-12-31");

// Strictly one point a day, never below the floor, never above the start.
for (let i = 1; i < ladder.length; i += 1) {
  const drop = ladder[i - 1].pct - ladder[i].pct;
  assert.equal(drop, s.stepPct, `day ${i} drops by ${s.stepPct}`);
  assert.ok(ladder[i].pct >= s.floorPct && ladder[i].pct <= s.startPct);
}

// The floor holds past the end of the ladder, so a longer window can't go negative.
assert.equal(pctForDayIndex(999, s), s.floorPct);
assert.equal(pctForDayIndex(-5, s), s.startPct, "a day before day one is still day one");

/* ------------------------------------------------------------------- state -- */

const noon = (iso: string) => zonedDayStart(iso, TZ) + 12 * 3600_000;

{
  const before = saleState(noon("2026-11-20"), s);
  assert.equal(before.phase, "before");
  assert.equal(before.pct, 50, "a sale that hasn't opened advertises day one");
  assert.equal(before.deadlineKind, "start");
  assert.equal(before.deadline, zonedDayStart("2026-12-01", TZ));
}

{
  const day1 = saleState(noon("2026-12-01"), s);
  assert.equal(day1.phase, "live");
  assert.equal(day1.pct, 50);
  assert.equal(day1.nextPct, 49);
  assert.equal(day1.dayOf, 1);
  assert.equal(day1.deadlineKind, "drop");
  assert.equal(day1.deadline, zonedDayStart("2026-12-02", TZ), "the clock runs to midnight");
}

{
  const mid = saleState(noon("2026-12-15"), s);
  assert.equal(mid.pct, 36, "day 15 is 50 − 14");
  assert.equal(mid.nextPct, 35);
  assert.equal(mid.dayOf, 15);
}

{
  // The last day: nothing drops after it, so the clock runs to the sale's end.
  const last = saleState(noon("2026-12-31"), s);
  assert.equal(last.phase, "live");
  assert.equal(last.pct, 20);
  assert.equal(last.nextPct, null);
  assert.equal(last.deadlineKind, "end");
  assert.equal(last.deadline, zonedDayStart("2027-01-01", TZ));
}

{
  // One millisecond apart, either side of a midnight.
  const justBefore = saleState(zonedDayStart("2026-12-05", TZ) - 1, s);
  const justAfter = saleState(zonedDayStart("2026-12-05", TZ), s);
  assert.equal(justBefore.pct, 47, "still December 4");
  assert.equal(justAfter.pct, 46, "December 5 begins at midnight, not at 05:00 local");
}

{
  const over = saleState(noon("2027-01-02"), s);
  assert.equal(over.phase, "ended");
  assert.equal(over.pct, 20, "an ended sale reports the number it closed on");
  assert.equal(over.nextPct, null);
}

// The sale is live right up to the final instant, and not one past it.
assert.equal(saleState(zonedDayStart("2027-01-01", TZ) - 1, s).phase, "live");
assert.equal(saleState(zonedDayStart("2027-01-01", TZ), s).phase, "ended");

/* ------------------------------------------------- a floor reached early -- */

{
  // A 10-point sale over 30 days bottoms out on day 11 and then sits there.
  const flat: SaleSettings = { ...s, startPct: 30, floorPct: 20, stepPct: 1 };
  const atFloor = saleState(noon("2026-12-20"), flat);
  assert.equal(atFloor.pct, 20);
  assert.equal(atFloor.nextPct, null, "nothing drops at midnight, so nothing is promised");
  assert.equal(atFloor.deadlineKind, "end", "and the countdown points at the real deadline");
  assert.equal(costOfWaiting(1000, flat, atFloor), 0, "waiting costs nothing once it's flat");
}

/* ----------------------------------------------------------- the numbers -- */

{
  const day1 = saleState(noon("2026-12-01"), s);
  // Brand Builder's floor is $3,800 — the published "from" price.
  assert.equal(dollars(3800 * (1 - day1.pct / 100)), "$1,900");
  assert.equal(costOfWaiting(3800, s, day1), 38, "one point of $3,800 is what a day costs");
  assert.equal(dollars(costOfWaiting(6500, s, day1)), "$65");
}

assert.equal(dollars(1234.56), "$1,235");
assert.deepEqual(countdownParts(noon("2026-12-02") + 3_661_000, noon("2026-12-02")), {
  hours: 1,
  minutes: 1,
  seconds: 1,
  done: false,
});
assert.equal(countdownParts(0, 1_000).done, true, "a passed deadline never counts backwards");

/* ---------------------------------------------------------------- settings -- */

// Defaults survive an empty store, and round-trip through it unchanged.
assert.deepEqual(parseSaleSettings({}), SALE_DEFAULTS);
assert.deepEqual(parseSaleSettings(serializeSaleSettings(SALE_DEFAULTS)), SALE_DEFAULTS);

{
  // Garbage can't publish a broken sale.
  const bad = parseSaleSettings({
    sale_start_date: "not-a-date",
    sale_end_date: "2026-13-40",
    sale_start_pct: "abc",
    sale_step_pct: "-9",
    sale_time_zone: "Mars/Olympus_Mons",
    sale_title: "   ",
  });
  assert.equal(bad.startDate, s.startDate);
  assert.equal(bad.endDate, s.endDate);
  assert.equal(bad.startPct, s.startPct);
  assert.equal(bad.stepPct, 0, "a negative step is clamped, never applied as a rise");
  assert.equal(bad.timeZone, s.timeZone);
  assert.equal(bad.title, s.title, "a blanked row falls back rather than publishing an empty page");
}

{
  // An end date before the start would be a page that is never live.
  const inverted = parseSaleSettings({ sale_start_date: "2026-12-10", sale_end_date: "2026-12-01" });
  assert.equal(inverted.endDate, "2026-12-10");
  assert.equal(totalDays(inverted), 1);
}

{
  // A floor above the start would mean the discount rising as the sale runs.
  const silly = parseSaleSettings({ sale_start_pct: "25", sale_floor_pct: "60" });
  assert.equal(silly.floorPct, 25);
  assert.equal(pctForDayIndex(99, silly), 25);
}

{
  // The capacity note is the one field a blank is a real value for.
  assert.equal(parseSaleSettings({ sale_capacity_note: "" }).capacityNote, "");
  assert.equal(
    parseSaleSettings({ sale_capacity_note: "Four January starts left." }).capacityNote,
    "Four January starts left."
  );
}

/* ---------------------------------------------------------------- lock-ins -- */

assert.equal(honoredUntil(noon("2026-12-01"), { ...s, honorDays: 60 }), "2027-01-30");
assert.match(lockCode("EOY", () => 0), /^EOY-2{6}$/);
assert.ok(
  !/[01OIL]/.test(lockCode("EOY").split("-")[1]),
  "the body carries no characters that get misread off a screen"
);

{
  const services = saleServices();
  assert.ok(services.length >= 7, "six packages plus the custom route");
  assert.ok(services.some((x) => x.value === "brand-builder" && x.floor === 3800));
  assert.equal(services.at(-1)?.floor, null, "a custom scope has no advertised floor");
}

{
  const { errors } = validateLockIn({ name: "A", email: "nope", phone: "12", service: "nothing" }, serviceValues());
  assert.ok(errors.name && errors.email && errors.phone && errors.service);
}
{
  const { values, errors } = validateLockIn({
    name: "  Jane Smith ",
    email: " JANE@Company.com ",
    phone: "(804) 555-0199",
    service: "brand-builder",
    notes: "Q1 launch",
  }, serviceValues());
  assert.deepEqual(errors, {});
  assert.equal(values.name, "Jane Smith");
  assert.equal(values.email, "jane@company.com", "stored lowercase so a repeat lock-in is found");
  assert.equal(values.service, "brand-builder");
}

/* --------------------------------------------------------------- headline -- */

// The headline is an advertised price: it has to be true on the day it's read.
{
  const on = (iso: string, text = s.title) => saleLine(text, saleState(noon(iso), s), s);
  assert.equal(on("2026-12-01"), "50% off today. 1% less tomorrow.");
  assert.equal(on("2026-12-28"), "23% off today. 1% less tomorrow.");
  assert.equal(on("2026-12-31"), "20% off today.", "no drop left to promise on the last day");
  assert.equal(on("2026-12-30", s.closingTitle), s.closingTitle);
  assert.equal(on("2026-12-31", s.closingTitle), "20% is where it stops.");
  assert.equal(on("2026-12-28", "Up to 50% off."), "Up to 50% off.", "a claim about the whole sale stands");
}

console.log("sale.test.ts — all checks passed");
