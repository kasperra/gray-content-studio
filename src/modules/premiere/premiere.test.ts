import assert from "node:assert/strict";
import { computeEstimate } from "../pricing/compute";
import { findService } from "../pricing/data";
import {
  BRAND_MAX,
  DEFAULT_FILM,
  DURATION,
  FORMATS,
  SHOT_COUNT,
  TITLE_AT,
  cueAt,
  decodeFilm,
  encodeFilm,
  fileStem,
  realFilmSelections,
  type Film,
} from "./premiere";

// Cuts land exactly on their boundary, and out-of-range times clamp.
assert.equal(cueAt(0).index, 0);
assert.equal(cueAt(2.999).index, 0);
assert.equal(cueAt(3).index, 1);
assert.equal(cueAt(3).local, 0);
assert.equal(cueAt(TITLE_AT - 0.001).index, SHOT_COUNT - 1);
assert.equal(cueAt(TITLE_AT).index, SHOT_COUNT);
assert.equal(cueAt(DURATION + 50).progress, 1);
assert.equal(cueAt(-4).index, 0);

// A share link round-trips, including characters that mean something in a URL.
const film: Film = {
  brand: "Smith & Sons + Co #1",
  line: "50% café = 100% ours",
  mood: "noir",
  format: "vertical",
  shots: ["ink", "ink", "beam", "ridge"],
};
assert.deepEqual(decodeFilm("#" + encodeFilm(film)), film);

// Links are untrusted: junk falls back, long text is cut, nothing throws.
assert.equal(decodeFilm(""), null);
assert.equal(decodeFilm("#contact"), null);
const junk = decodeFilm(`#b=${"x".repeat(500)}&m=nope&f=__proto__&s=ink.nope`);
assert.equal(junk?.brand.length, BRAND_MAX);
assert.equal(junk?.mood, DEFAULT_FILM.mood);
assert.equal(junk?.format, DEFAULT_FILM.format);
assert.deepEqual(junk?.shots, ["ink", ...DEFAULT_FILM.shots.slice(1)]);

assert.equal(fileStem("Café Olé!"), "cafe-ole-premiere");
assert.equal(fileStem("株式会社"), "my-premiere");

// Every quoted line exists on the rate card. computeEstimate silently ignores
// an unknown id, so a renamed service would otherwise just quote too low.
for (const { id: format } of FORMATS) {
  const selections = realFilmSelections({ ...DEFAULT_FILM, format });
  for (const id of Object.keys(selections)) assert.ok(findService(id), `unknown service ${id}`);
  const estimate = computeEstimate({
    selections,
    rushId: "none",
    travelMiles: 0,
    discountType: "none",
    discountValue: 0,
    depositPct: 50,
  });
  assert.equal(estimate.items.length, Object.keys(selections).length);
  // All-inclusive deliverable: never stack production or edit time on it.
  for (const id of ["videohalf", "videofull", "basicedit", "advedit"]) assert.ok(!(id in selections));
}

console.log("premiere: all checks passed");
