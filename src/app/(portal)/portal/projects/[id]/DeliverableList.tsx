"use client";

import { useState } from "react";
import { getDownloadUrl } from "@/lib/storage";

type Deliverable = {
  id: string;
  title: string;
  status: "pending" | "in_review" | "approved" | "delivered";
  storagePath: string | null;
  /** The newest cut in the review room, if there is one. */
  version: number | null;
  changesRequested: boolean;
};

const statusLabel: Record<Deliverable["status"], string> = {
  pending: "In production",
  in_review: "Ready for you to review",
  approved: "Approved",
  delivered: "Delivered",
};

export function DeliverableList({ deliverables }: { deliverables: Deliverable[] }) {
  const [busy, setBusy] = useState<string | null>(null);

  if (!deliverables.length) {
    return (
      <p className="text-muted text-[1rem] leading-relaxed max-w-136">
        Your files will appear here as they&apos;re ready — review cuts first, final masters on
        approval.
      </p>
    );
  }

  const download = async (d: Deliverable) => {
    if (!d.storagePath) return;
    setBusy(d.id);
    try {
      const url = await getDownloadUrl("deliverables", d.storagePath);
      if (url) window.open(url, "_blank");
      else alert("Could not generate a download link — please contact the studio.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <ul className="border-t border-rule">
      {deliverables.map((d) => {
        const yours = d.status === "in_review" && d.version !== null && !d.changesRequested;
        return (
          <li key={d.id} className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b border-rule py-6">
            <div>
              <h3 className="font-display text-[1.25rem] font-semibold tracking-[-0.01em]">{d.title}</h3>
              <p className={`text-[0.95rem] mt-1 ${yours ? "text-accent" : d.status === "approved" || d.status === "delivered" ? "text-[#8ec98e]" : "text-muted"}`}>
                {d.changesRequested && d.status === "in_review" ? (
                  `We're making your changes to version ${d.version}`
                ) : (
                  <>
                    {statusLabel[d.status]}
                    {d.version !== null && <span className="text-muted">, version {d.version}</span>}
                  </>
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {d.version !== null && (
                <a
                  href={`/review/${d.id}`}
                  className={`rounded-full border border-accent px-5 py-2.5 text-[0.95rem] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    yours ? "bg-accent text-bg hover:bg-transparent hover:text-accent" : "text-accent hover:bg-accent hover:text-bg"
                  }`}
                >
                  {yours ? "Watch and comment" : "Open review room"}
                </a>
              )}
              {d.storagePath && (
                <button
                  onClick={() => download(d)}
                  disabled={busy === d.id}
                  className="rounded-full border border-rule px-5 py-2.5 text-[0.95rem] font-semibold transition-colors hover:border-accent hover:text-accent disabled:opacity-60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {busy === d.id ? "Preparing" : "Download"}
                </button>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
