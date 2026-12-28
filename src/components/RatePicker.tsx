"use client";

import Link from "next/link";
import { useState } from "react";
import { money, type Service } from "@/modules/pricing/data";
import { encodeEstimate } from "@/modules/pricing/estimate-link";

/** The page's rate table, tickable. The total is one of each; quantities, rush
    and travel are the calculator's job, and it opens with these lines loaded. */
export function RatePicker({ rates }: { rates: Service[] }) {
  const [picked, setPicked] = useState<string[]>([]);
  const lines = rates.filter((r) => picked.includes(r.id));
  const total = lines.reduce((sum, r) => sum + r.price, 0);
  const href = lines.length
    ? `/pricing#${encodeEstimate({
        selections: Object.fromEntries(lines.map((r) => [r.id, 1])),
        rushId: "none",
        travelMiles: 0,
      })}`
    : "/pricing";

  return (
    <div className="grid lg:grid-cols-[1.6fr_1fr] gap-x-16 gap-y-10 items-start">
      <table className="w-full text-left border-collapse">
        <caption className="sr-only">
          Published rates for the services most often used on this kind of project. Tick a line to add it to the total.
        </caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">Service</th>
            <th scope="col">Rate</th>
          </tr>
        </thead>
        <tbody>
          {rates.map((r) => {
            const on = picked.includes(r.id);
            return (
              <tr key={r.id} className={`border-b border-rule transition-colors ${on ? "bg-accent/8" : "hover:bg-ink/3"}`}>
                <td>
                  <label className="flex items-center gap-4 min-h-14 px-3 py-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => setPicked(on ? picked.filter((id) => id !== r.id) : [...picked, r.id])}
                      className="accent-accent scheme-dark h-[18px] w-[18px] shrink-0 cursor-pointer"
                    />
                    <span className="text-[1.02rem] leading-snug">{r.name}</span>
                  </label>
                </td>
                <td className="pr-3 text-right text-[0.95rem] tabular-nums text-muted">
                  <span className={on ? "text-ink" : ""}>{money(r.price)}</span>
                  <span className="lowercase"> / {r.unit}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="lg:sticky lg:top-28 rounded-lg border border-rule bg-surface p-7">
        <p role="status" className="text-muted text-[0.95rem]">
          {lines.length === 0
            ? "Tick what you need"
            : `${lines.length} ${lines.length === 1 ? "line" : "lines"}, one of each`}
          <span
            className={`block font-display text-[2.6rem] font-semibold leading-none tracking-[-0.03em] tabular-nums mt-2 transition-colors ${
              total ? "text-accent" : "text-muted"
            }`}
          >
            {money(total)}
          </span>
        </p>
        <Link
          href={href}
          className="mt-6 block rounded-full border border-accent px-5 py-3 text-center text-[0.95rem] font-semibold text-accent transition-colors hover:bg-accent hover:text-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {lines.length ? "Set quantities in the calculator" : "Open the full calculator"}
        </Link>
        <p className="text-muted text-[0.86rem] mt-5 leading-relaxed">
          Starting rates from the published rate card. Final quotes vary with scope, crew, location, deliverables,
          turnaround, and travel.
        </p>
      </div>
    </div>
  );
}
