/** A plain `YYYY-MM-DD` is a calendar day, not midnight in London, so it's read
    in local time; a timestamp is read as the instant it is. */
function toDate(d: string): Date {
  return new Date(/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T00:00:00` : d);
}

export const shortDay = (d: string) => toDate(d).toLocaleDateString("en-US", { month: "short", day: "numeric" });

export const longDay = (d: string) =>
  toDate(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
