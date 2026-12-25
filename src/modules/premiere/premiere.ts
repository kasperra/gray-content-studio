/* Premiere — a visitor types their company name and watches a trailer for it.

   This file is the pure half: what a film is, where its cuts fall, how it is
   packed into a share link, and which rate-card lines the real thing maps to.
   Nothing here touches the DOM, so premiere.test.ts can pin all of it. */

export const SHOTS = [
  { id: "ridge", name: "First light" },
  { id: "tide", name: "Open water" },
  { id: "city", name: "City, 2 a.m." },
  { id: "ink", name: "Ink" },
  { id: "beam", name: "Projector" },
  { id: "eclipse", name: "Totality" },
] as const;
export type ShotId = (typeof SHOTS)[number]["id"];

type Rgb = readonly [number, number, number];

/** A mood is a grade and a key: the palette feeds the shaders, the root and
    chord feed the score, so picture and sound always change together. */
export const MOODS = [
  {
    id: "golden",
    name: "Golden hour",
    shadow: [0.075, 0.03, 0.018] as Rgb,
    mid: [0.62, 0.23, 0.08] as Rgb,
    light: [1.0, 0.8, 0.42] as Rgb,
    root: 55,
    chord: [0, 7, 12, 16, 19],
  },
  {
    id: "nordic",
    name: "Nordic",
    shadow: [0.012, 0.035, 0.055] as Rgb,
    mid: [0.12, 0.33, 0.43] as Rgb,
    light: [0.82, 0.94, 0.96] as Rgb,
    root: 49,
    chord: [0, 7, 12, 15, 22],
  },
  {
    id: "noir",
    name: "Noir",
    shadow: [0.018, 0.018, 0.02] as Rgb,
    mid: [0.27, 0.265, 0.26] as Rgb,
    light: [0.97, 0.95, 0.91] as Rgb,
    root: 46.25,
    chord: [0, 7, 12, 15, 18],
  },
  {
    id: "fever",
    name: "Fever",
    shadow: [0.055, 0.01, 0.06] as Rgb,
    mid: [0.68, 0.07, 0.2] as Rgb,
    light: [1.0, 0.62, 0.48] as Rgb,
    root: 51.9,
    chord: [0, 7, 12, 15, 19],
  },
] as const;
export type Mood = (typeof MOODS)[number];
export type MoodId = Mood["id"];

export const FORMATS = [
  { id: "wide", name: "Widescreen", ratio: "16:9", w: 1280, h: 720 },
  { id: "scope", name: "Cinema", ratio: "2.39:1", w: 1280, h: 536 },
  { id: "vertical", name: "Vertical", ratio: "9:16", w: 720, h: 1280 },
] as const;
export type Format = (typeof FORMATS)[number];
export type FormatId = Format["id"];

export type Film = {
  brand: string;
  line: string;
  mood: MoodId;
  format: FormatId;
  shots: ShotId[];
};

export const BRAND_MAX = 28;
export const LINE_MAX = 64;
export const PLACEHOLDER_BRAND = "Your name here";

export const DEFAULT_FILM: Film = {
  brand: "",
  line: "Some stories refuse to sit still",
  mood: "golden",
  format: "wide",
  shots: ["ridge", "city", "tide", "eclipse"],
};

/* ---------- The cut ---------- */

/** One bar of 4/4 at 80bpm, so every cut lands on a downbeat of the score. */
export const SHOT_SECONDS = 3;
export const SHOT_COUNT = 4;
export const TITLE_AT = SHOT_SECONDS * SHOT_COUNT;
export const DURATION = TITLE_AT + 5;
/** Where the still frame sits before anyone presses play: name fully lit. */
export const POSTER_AT = TITLE_AT + 2.6;

export type Cue = {
  /** 0–3 for the shots, SHOT_COUNT for the title card. */
  index: number;
  /** Seconds since this cut. */
  local: number;
  /** 0–1 through this shot. */
  progress: number;
};

export function cueAt(time: number): Cue {
  const t = Math.min(Math.max(time, 0), DURATION);
  if (t >= TITLE_AT) {
    const local = t - TITLE_AT;
    return { index: SHOT_COUNT, local, progress: local / (DURATION - TITLE_AT) };
  }
  const index = Math.floor(t / SHOT_SECONDS);
  const local = t - index * SHOT_SECONDS;
  return { index, local, progress: local / SHOT_SECONDS };
}

/* ---------- Share links ----------

   Packed into the URL fragment, which browsers never send to the server: a
   film exists only in the link itself. Links are untrusted input, so anything
   unrecognised falls back to the default rather than reaching the renderer. */

export function cleanText(s: string, max: number): string {
  const flat = s.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").replace(/\s+/g, " ");
  return Array.from(flat).slice(0, max).join("");
}

export function encodeFilm(film: Film): string {
  return new URLSearchParams({
    b: film.brand.trim(),
    l: film.line.trim(),
    m: film.mood,
    f: film.format,
    s: film.shots.join("."),
  }).toString();
}

export function decodeFilm(fragment: string): Film | null {
  const q = new URLSearchParams(fragment.replace(/^#/, ""));
  if (!q.has("b")) return null;
  const wanted = (q.get("s") ?? "").split(".");
  return {
    brand: cleanText(q.get("b") ?? "", BRAND_MAX),
    line: cleanText(q.get("l") ?? "", LINE_MAX),
    mood: MOODS.find((m) => m.id === q.get("m"))?.id ?? DEFAULT_FILM.mood,
    format: FORMATS.find((f) => f.id === q.get("f"))?.id ?? DEFAULT_FILM.format,
    shots: DEFAULT_FILM.shots.map((d, i) => SHOTS.find((s) => s.id === wanted[i])?.id ?? d),
  };
}

export function fileStem(brand: string): string {
  const slug = brand
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${slug || "my"}-premiere`;
}

/* ---------- The real one ---------- */

/** Rate-card lines for a produced version. `commercial` is an all-inclusive
    deliverable (see pricing/bundles.ts), so no shoot day or edit hours are
    stacked on it — only finishing extras the trailer itself shows off. */
export function realFilmSelections(film: Film): Record<string, number> {
  const s: Record<string, number> = { commercial: 1, colorgrade: 1, sounddesign: 1 };
  if (film.format === "vertical") s.vertical = 1;
  return s;
}
