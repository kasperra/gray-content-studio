import { findService } from "./data";

/** Event packages and the hours each one covers before overtime starts. */
export const EVENT_TIERS = [
  { id: "evtessentials", bundleId: "event-essentials", hours: 2 },
  { id: "evtstory", bundleId: "event-story", hours: 4 },
  { id: "evtspotlight", bundleId: "event-spotlight", hours: 6 },
] as const;

export type EventTierId = (typeof EVENT_TIERS)[number]["id"];

export const EVENT_ADDONS = [
  "evtphotog",
  "evtvideog",
  "evtselects",
  "evtsameday",
  "evtreel",
  "evtheadshots",
  "evtdrone",
];

export const MAX_EVENT_HOURS = 10;

/** One package, plus overtime only for hours it doesn't already include. */
export function eventSelections(tier: EventTierId, hours: number, addons: string[]): Record<string, number> {
  const included = EVENT_TIERS.find((t) => t.id === tier)!.hours;
  const extra = Math.max(0, Math.min(hours, MAX_EVENT_HOURS) - included);
  return {
    [tier]: 1,
    ...(extra > 0 && { evthour: extra }),
    ...Object.fromEntries(addons.filter((id) => EVENT_ADDONS.includes(id) && findService(id)).map((id) => [id, 1])),
  };
}
