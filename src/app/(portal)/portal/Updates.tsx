import { shortDay } from "@/modules/projects/dates";

export type Update = { body: string | null; created_at: string };

export function Updates({ items, empty }: { items: Update[] | null; empty: string }) {
  if (!items?.length) return <p className="text-muted text-[0.98rem]">{empty}</p>;
  return (
    <ul className="border-t border-rule">
      {items.map((a, i) => (
        <li key={i} className="grid grid-cols-[4rem_1fr] gap-4 border-b border-rule py-3.5 text-[0.95rem] leading-relaxed">
          <span className="text-muted tabular-nums">{shortDay(a.created_at)}</span>
          <span>{a.body}</span>
        </li>
      ))}
    </ul>
  );
}
