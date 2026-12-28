/* The declining-discount sale — types, settings, and pure date/price logic.

   The offer: the discount starts high on day one and drops by a fixed step
   every calendar day until the sale's last day. Today is always the best day
   it will ever be, which is the whole mechanism — and it is a fact about a
   published schedule rather than a manufactured deadline, so the page can show
   the entire ladder and let the visitor check the maths.

   Deliberately free of React and database imports, so the schedule can be
   exercised in a plain node process (see sale.test.ts) and the same functions
   can run in the browser to re-compute the countdown between midnights.

   ── Timezone ─────────────────────────────────────────────────────────────
   A day boundary is only meaningful in one timezone, so the sale carries its
   own (the studio's, America/New_York by default). Every boundary below is
   local midnight in that zone, resolved through Intl rather than assumed to
   be a fixed UTC offset — a sale configured across a DST change still drops
   its discount at midnight on both sides of it.

   ── A second sale ────────────────────────────────────────────────────────
   The window, the percentages, the copy and the terms are all editable from
   Admin → Sale, so the next promotion is a settings change rather than a
   deploy: move the dates, reword the page, save. Only the URL is fixed. */

/* ---------------------------------------------------------------- settings -- */

/** The slug this sale's config rows are namespaced under, and its public URL. */
export const SALE_SLUG = "end-of-year-sale";

export type SaleSettings = {
  /** Switches the public page on. An unpublished sale 404s. */
  enabled: boolean;
  /** IANA zone the sale's days are measured in. */
  timeZone: string;
  /** First day of the sale, at `startPct`. ISO day. */
  startDate: string;
  /** Last day the sale runs, inclusive. ISO day. */
  endDate: string;
  /** Discount on day one, in percent. */
  startPct: number;
  /** How much the discount drops each day. */
  stepPct: number;
  /** The discount never goes below this, however long the sale runs. */
  floorPct: number;
  /** Days a locked rate is honoured for after it's claimed. */
  honorDays: number;
  /** Lock-in codes look like PREFIX-A7K2QM. */
  codePrefix: string;

  eyebrow: string;
  title: string;
  lede: string;
  ctaLabel: string;
  lockTitle: string;
  lockLede: string;
  confirmTitle: string;
  confirmBody: string;
  closingTitle: string;
  closingLede: string;
  /** Optional one-liner about real capacity limits. Blank by default on
      purpose: an invented spot count is the one urgency tactic that reliably
      costs a studio its credibility, so nothing goes here that the studio
      hasn't actually committed to. */
  capacityNote: string;
  /** The offer's rules, shown under the form and on the terms page. */
  terms: string;
  /** Shown instead of the offer once the sale's last day has passed. */
  endedTitle: string;
  endedBody: string;

  metaTitle: string;
  metaDescription: string;
};

export const SALE_DEFAULTS: SaleSettings = {
  enabled: true,
  timeZone: "America/New_York",
  startDate: "2026-12-01",
  endDate: "2026-12-31",
  startPct: 50,
  stepPct: 1,
  floorPct: 20,
  honorDays: 60,
  codePrefix: "EOY",

  eyebrow: "End of the Year Sale",
  title: "50% off today. 1% less tomorrow.",
  lede:
    "Every service in the studio is discounted until December 31 — and the discount drops one point at midnight, every night, for the rest of the year. Lock today's rate now and use it when you're ready.",
  ctaLabel: "Lock in today's discount",
  lockTitle: "Lock in today's rate",
  lockLede:
    "Tell us what you're after and today's percentage is yours in writing. It costs nothing, commits you to nothing, and holds even if the project starts next year.",
  confirmTitle: "Your rate is locked.",
  confirmBody:
    "We've recorded your discount and we'll reply personally within one business day with the next step. Your locked percentage applies to the quote we write you — not the lower one the site will be showing by then.",
  closingTitle: "Tomorrow this page says one percent less.",
  closingLede:
    "The schedule is published above and it doesn't reset. Lock the number you can see today.",
  capacityNote: "",
  terms:
    "The locked percentage applies to new work quoted by Gray Content Studio and is honoured for the period stated on your confirmation. One locked rate per business. It applies to the services quoted on your estimate, cannot be combined with other offers or applied to work already booked, and has no cash value. Locking a rate is a request for a quote, not a booking — nothing is scheduled until the studio confirms it with you in writing.",
  endedTitle: "The End of the Year Sale has closed.",
  endedBody:
    "This one ran its course on December 31. Rates are back to the published card — and if you locked a percentage while the sale was live, it still stands for as long as your confirmation says. Tell us what you're planning and we'll quote it.",

  metaTitle: "End of the Year Sale — up to 50% off video production",
  metaDescription:
    "Gray Content Studio's End of the Year Sale: the discount starts at 50% and drops one point every day until December 31. Lock in today's rate on any service — it holds even if your project starts next year.",
};

/* ------------------------------------------------------------ config store -- */

/* Same shape as the campaign and offer overrides: rows in the shared
   diagnostic_config table, every key optional, code defaults for anything
   missing, blank or malformed — so a bad row can never publish an empty page
   or, worse, a sale with no discount in it. */

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

function num(raw: string | undefined, fallback: number, lo: number, hi: number): number {
  const n = Number(raw);
  return Number.isFinite(n) ? clamp(Math.round(n), lo, hi) : fallback;
}

const bool = (raw: string | undefined, fallback: boolean) =>
  raw === undefined ? fallback : raw === "true";

const str = (raw: string | undefined, fallback: string, max: number) =>
  (raw ?? "").trim() ? (raw as string).trim().slice(0, max) : fallback;

/** Optional free text: unlike `str`, a blank stored value stays blank rather
    than falling back, so clearing the capacity note actually clears it. */
const optional = (raw: string | undefined, fallback: string, max: number) =>
  raw === undefined ? fallback : raw.trim().slice(0, max);

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

function isoDayValue(raw: string | undefined, fallback: string): string {
  const v = (raw ?? "").trim();
  if (!ISO_DAY.test(v)) return fallback;
  const [y, m, d] = v.split("-").map(Number);
  // Reject the shapes that parse but aren't days, e.g. 2026-13-40.
  const probe = new Date(Date.UTC(y, m - 1, d));
  if (probe.getUTCFullYear() !== y || probe.getUTCMonth() !== m - 1 || probe.getUTCDate() !== d) {
    return fallback;
  }
  return v;
}

function zoneValue(raw: string | undefined, fallback: string): string {
  const v = (raw ?? "").trim();
  if (!v) return fallback;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: v });
    return v;
  } catch {
    return fallback;
  }
}

export function parseSaleSettings(kv: Record<string, string>): SaleSettings {
  const d = SALE_DEFAULTS;
  const startDate = isoDayValue(kv.sale_start_date, d.startDate);
  // An end before the start would make the sale a page that is never live, so
  // it is treated as unset rather than published as a contradiction.
  const endRaw = isoDayValue(kv.sale_end_date, d.endDate);
  const endDate = epochDay(endRaw) >= epochDay(startDate) ? endRaw : startDate;

  const startPct = num(kv.sale_start_pct, d.startPct, 1, 90);
  const floorPct = Math.min(num(kv.sale_floor_pct, d.floorPct, 0, 90), startPct);

  return {
    enabled: bool(kv.sale_enabled, d.enabled),
    timeZone: zoneValue(kv.sale_time_zone, d.timeZone),
    startDate,
    endDate,
    startPct,
    stepPct: num(kv.sale_step_pct, d.stepPct, 0, 50),
    floorPct,
    honorDays: num(kv.sale_honor_days, d.honorDays, 1, 365),
    codePrefix:
      str(kv.sale_code_prefix, d.codePrefix, 12)
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "") || d.codePrefix,

    eyebrow: str(kv.sale_eyebrow, d.eyebrow, 120),
    title: str(kv.sale_title, d.title, 200),
    lede: str(kv.sale_lede, d.lede, 600),
    ctaLabel: str(kv.sale_cta_label, d.ctaLabel, 80),
    lockTitle: str(kv.sale_lock_title, d.lockTitle, 160),
    lockLede: str(kv.sale_lock_lede, d.lockLede, 600),
    confirmTitle: str(kv.sale_confirm_title, d.confirmTitle, 160),
    confirmBody: str(kv.sale_confirm_body, d.confirmBody, 800),
    closingTitle: str(kv.sale_closing_title, d.closingTitle, 200),
    closingLede: str(kv.sale_closing_lede, d.closingLede, 600),
    capacityNote: optional(kv.sale_capacity_note, d.capacityNote, 240),
    terms: str(kv.sale_terms, d.terms, 2000),
    endedTitle: str(kv.sale_ended_title, d.endedTitle, 200),
    endedBody: str(kv.sale_ended_body, d.endedBody, 800),

    metaTitle: str(kv.sale_meta_title, d.metaTitle, 200),
    metaDescription: str(kv.sale_meta_description, d.metaDescription, 400),
  };
}

export function serializeSaleSettings(s: SaleSettings): Record<string, string> {
  return {
    sale_enabled: String(s.enabled),
    sale_time_zone: s.timeZone,
    sale_start_date: s.startDate,
    sale_end_date: s.endDate,
    sale_start_pct: String(s.startPct),
    sale_step_pct: String(s.stepPct),
    sale_floor_pct: String(s.floorPct),
    sale_honor_days: String(s.honorDays),
    sale_code_prefix: s.codePrefix,
    sale_eyebrow: s.eyebrow,
    sale_title: s.title,
    sale_lede: s.lede,
    sale_cta_label: s.ctaLabel,
    sale_lock_title: s.lockTitle,
    sale_lock_lede: s.lockLede,
    sale_confirm_title: s.confirmTitle,
    sale_confirm_body: s.confirmBody,
    sale_closing_title: s.closingTitle,
    sale_closing_lede: s.closingLede,
    sale_capacity_note: s.capacityNote,
    sale_terms: s.terms,
    sale_ended_title: s.endedTitle,
    sale_ended_body: s.endedBody,
    sale_meta_title: s.metaTitle,
    sale_meta_description: s.metaDescription,
  };
}

/** The current instant.
 *
 * A one-line wrapper with a real purpose: `Date.now()` called inside a React
 * render body is an impure read, and the lint rules in this project reject it
 * (admin/offer/page.tsx hoists its clock read for the same reason). Everything
 * that needs the time for a render calls this instead, which also leaves one
 * obvious place to look when reasoning about what "now" means here. */
export function nowMs(): number {
  return Date.now();
}

/* ------------------------------------------------------- zoned day algebra -- */

const DAY_MS = 86_400_000;

const formatters = new Map<string, Intl.DateTimeFormat>();

function formatter(timeZone: string): Intl.DateTimeFormat {
  let f = formatters.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    formatters.set(timeZone, f);
  }
  return f;
}

type Parts = { year: number; month: number; day: number; hour: number; minute: number; second: number };

function zonedParts(ms: number, timeZone: string): Parts {
  const out: Record<string, number> = {};
  for (const p of formatter(timeZone).formatToParts(new Date(ms))) {
    if (p.type !== "literal") out[p.type] = Number(p.value);
  }
  return out as unknown as Parts;
}

/** The zone's offset from UTC at this instant, in ms (east of UTC is positive). */
function offsetAt(ms: number, timeZone: string): number {
  const p = zonedParts(ms, timeZone);
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000;
}

/** The ISO day an instant falls on, in the sale's timezone. */
export function zonedIsoDay(ms: number, timeZone: string): string {
  const p = zonedParts(ms, timeZone);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${p.year}-${pad(p.month)}-${pad(p.day)}`;
}

/** Days since the epoch for an ISO day — pure calendar arithmetic, so two days
    can be compared or subtracted without a timezone entering into it. */
export function epochDay(iso: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / DAY_MS);
}

/** An ISO day `n` days after `iso`. */
export function addDays(iso: string, n: number): string {
  const at = new Date((epochDay(iso) + n) * DAY_MS);
  const pad = (x: number) => String(x).padStart(2, "0");
  return `${at.getUTCFullYear()}-${pad(at.getUTCMonth() + 1)}-${pad(at.getUTCDate())}`;
}

/** The instant local midnight begins on an ISO day in the given zone.
 *
 * Solved rather than assumed: the offset is read at the naive guess and then
 * re-read at the corrected instant, which is what makes this right on the two
 * days a year the offset changes. */
export function zonedDayStart(iso: string, timeZone: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  const target = Date.UTC(y, m - 1, d);
  const first = target - offsetAt(target, timeZone);
  return target - offsetAt(first, timeZone);
}

/* ----------------------------------------------------------------- ladder -- */

/** The discount on day `index` (0 = the sale's first day). */
export function pctForDayIndex(index: number, s: SaleSettings): number {
  const raw = s.startPct - Math.max(0, index) * s.stepPct;
  return clamp(Math.round(raw), s.floorPct, s.startPct);
}

/** Every day of the sale and what it costs to wait for it. */
export type SaleDay = { index: number; iso: string; pct: number };

export function saleLadder(s: SaleSettings): SaleDay[] {
  const total = totalDays(s);
  const out: SaleDay[] = [];
  for (let i = 0; i < total; i += 1) {
    out.push({ index: i, iso: addDays(s.startDate, i), pct: pctForDayIndex(i, s) });
  }
  return out;
}

export function totalDays(s: SaleSettings): number {
  return Math.max(1, epochDay(s.endDate) - epochDay(s.startDate) + 1);
}

/* ------------------------------------------------------------------ state -- */

export type SalePhase = "before" | "live" | "ended";

export type SaleState = {
  phase: SalePhase;
  /** Today's discount. On a sale that hasn't opened this is day one's; once it
      has closed, the last day's — so a label never renders a bare zero. */
  pct: number;
  /** What it becomes at the next boundary, or null when it never drops again. */
  nextPct: number | null;
  /** 1-based day of the sale, clamped into the window. */
  dayOf: number;
  totalDays: number;
  /** The instant the countdown is running to: the next midnight while the
      discount still has somewhere to fall, the sale's own end once it doesn't,
      and the sale's opening before it starts. */
  deadline: number;
  /** What happens at `deadline` — which is also which sentence to put above it. */
  deadlineKind: "drop" | "end" | "start";
  startsAt: number;
  endsAt: number;
  /** The ISO day, in the sale's zone, the state was computed for. */
  today: string;
};

/** Where the sale stands at an instant. The single source of truth for the
    percentage: the page renders it, the countdown re-runs it every tick, and
    the server action calls it again at submit time so a locked rate is always
    the studio's own clock, never the visitor's. */
export function saleState(nowMs: number, s: SaleSettings): SaleState {
  const startsAt = zonedDayStart(s.startDate, s.timeZone);
  // The sale is over at the end of its last day, i.e. the start of the next.
  const endsAt = zonedDayStart(addDays(s.endDate, 1), s.timeZone);
  const total = totalDays(s);

  if (nowMs < startsAt) {
    return {
      phase: "before",
      pct: pctForDayIndex(0, s),
      nextPct: null,
      dayOf: 1,
      totalDays: total,
      deadline: startsAt,
      deadlineKind: "start",
      startsAt,
      endsAt,
      today: zonedIsoDay(nowMs, s.timeZone),
    };
  }

  if (nowMs >= endsAt) {
    return {
      phase: "ended",
      pct: pctForDayIndex(total - 1, s),
      nextPct: null,
      dayOf: total,
      totalDays: total,
      deadline: endsAt,
      deadlineKind: "end",
      startsAt,
      endsAt,
      today: zonedIsoDay(nowMs, s.timeZone),
    };
  }

  const today = zonedIsoDay(nowMs, s.timeZone);
  const index = clamp(epochDay(today) - epochDay(s.startDate), 0, total - 1);
  const pct = pctForDayIndex(index, s);
  const tomorrowPct = index + 1 < total ? pctForDayIndex(index + 1, s) : null;

  // A discount sitting on its floor doesn't fall at midnight, so pointing a
  // countdown at midnight would be pointing it at nothing. The deadline that
  // still means something then is the sale's own end.
  const drops = tomorrowPct !== null && tomorrowPct !== pct;

  return {
    phase: "live",
    pct,
    nextPct: drops ? tomorrowPct : null,
    dayOf: index + 1,
    totalDays: total,
    deadline: drops ? zonedDayStart(addDays(today, 1), s.timeZone) : endsAt,
    deadlineKind: drops ? "drop" : "end",
    startsAt,
    endsAt,
    today,
  };
}

/** Written copy made true for the moment it's read.
 *
 * Headlines like "50% off today. 1% less tomorrow." are right on day one and
 * false every day after, so a line naming the starting discount means today's,
 * and a sentence about tomorrow goes once there is no further drop to promise.
 * "Up to 50%" stays: that one is about the whole sale. */
export function saleLine(text: string, state: SaleState, s: SaleSettings): string {
  const line = text.replace(/(up to\s+)?\b(\d+)%/gi, (all, upTo, n) =>
    !upTo && Number(n) === s.startPct ? `${state.pct}%` : all
  );
  if (state.phase !== "live" || state.nextPct !== null) return line;
  const kept = line.split(/(?<=[.!?])\s+/).filter((sentence) => !/\btomorrow\b/i.test(sentence));
  return kept.join(" ") || `${state.pct}% is where it stops.`;
}

/* ------------------------------------------------------------- the numbers -- */

/** Whole-dollar money, for headline prices. The rate card's own `money()`
    always prints cents, which is right on an estimate and noise on a poster. */
export function dollars(n: number): string {
  return "$" + Math.round(n).toLocaleString("en-US");
}

export function discounted(amount: number, pct: number): number {
  return amount * (1 - pct / 100);
}

export function saved(amount: number, pct: number): number {
  return amount * (pct / 100);
}

/** What a day's delay costs on a given price — the loss-framed number, and the
    most persuasive honest thing on the page, because it's arithmetic the
    visitor can check against the published ladder. */
export function costOfWaiting(amount: number, s: SaleSettings, state: SaleState): number {
  if (state.nextPct === null) return 0;
  return amount * ((state.pct - state.nextPct) / 100);
}

/** Time left to a deadline, split for display. Never negative. */
export function countdownParts(deadline: number, nowMs: number) {
  const ms = Math.max(0, deadline - nowMs);
  const total = Math.floor(ms / 1000);
  return {
    hours: Math.floor(total / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    done: ms === 0,
  };
}

/** Human form of an ISO day, in the sale's own timezone. */
export function dayLabel(iso: string, opts: Intl.DateTimeFormatOptions = {}): string {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC", ...opts });
}

/* ---------------------------------------------------------------- lock-ins -- */

/** No 0/O/1/I/L — a code gets read off a screen and typed into an email. */
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

export function lockCode(prefix: string, random: () => number = Math.random): string {
  let body = "";
  for (let i = 0; i < 6; i += 1) body += ALPHABET[Math.floor(random() * ALPHABET.length)];
  return `${prefix}-${body}`;
}

/** The last day a locked rate is honoured. A date, not a timestamp: this is a
    promise a human keeps, and "through the 29th" is how humans keep it. */
export function honoredUntil(fromMs: number, s: SaleSettings): string {
  return addDays(zonedIsoDay(fromMs, s.timeZone), s.honorDays);
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type LockInInput = {
  name: string;
  email: string;
  phone: string;
  service: string;
  notes: string;
};

export type LockInErrors = Partial<Record<keyof LockInInput, string>>;

/** Keep what the visitor typed, but require enough digits to be a real number.
    Mirrors the campaign form and the offer popup so the CRM sees one shape of
    phone number. */
export function normalizePhone(raw: string): string | null {
  const trimmed = raw.trim().slice(0, 32);
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return null;
  return trimmed;
}

/** Validate a lock-in. The acceptable `service` values are passed in rather
    than imported, which is what keeps this file free of the rate card — the nav
    imports the schedule from here on every page. See services.ts. */
export function validateLockIn(
  raw: Partial<LockInInput>,
  serviceValues: string[]
): { values: LockInInput; errors: LockInErrors } {
  const errors: LockInErrors = {};

  const name = String(raw.name ?? "").trim().slice(0, 120);
  if (name.length < 2) errors.name = "Please enter your full name.";

  const email = String(raw.email ?? "").trim().toLowerCase().slice(0, 200);
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";

  const phoneRaw = String(raw.phone ?? "");
  const phone = normalizePhone(phoneRaw);
  if (!phone) errors.phone = "Please enter a phone number we can reach you on.";

  const service = String(raw.service ?? "").trim();
  if (!serviceValues.includes(service)) {
    errors.service = "Please choose what you'd like the discount on.";
  }

  const notes = String(raw.notes ?? "").trim().slice(0, 2000);

  return {
    values: { name, email, phone: phone ?? phoneRaw.trim().slice(0, 32), service, notes },
    errors,
  };
}
