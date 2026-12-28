"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EstimateBuilder, type BuilderState } from "@/modules/pricing/EstimateBuilder";
import { encodeEstimate, saveDraft } from "@/modules/pricing/estimate-link";

/** Controlled by PricingPackages so a package card can load its services here. */
export function PublicCalculator({
  state,
  onChange,
}: {
  state: BuilderState;
  onChange: (next: BuilderState) => void;
}) {
  const router = useRouter();

  const [notice, setNotice] = useState("");
  const draft = { selections: state.selections, rushId: state.rushId, travelMiles: state.travelMiles };

  const requestQuote = () => {
    saveDraft(draft);
    router.push("/#contact");
  };

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${encodeEstimate(draft)}`;
    window.history.replaceState(null, "", url);
    try {
      await navigator.clipboard.writeText(url);
      setNotice("Link copied. It opens on this exact estimate.");
    } catch {
      setNotice("The link is in your address bar, ready to copy.");
    }
  };

  return (
    <EstimateBuilder
      mode="public"
      state={state}
      onChange={onChange}
      sidebar={(estimate) => (
        <div className="grid gap-3">
          {estimate.items.length > 0 ? (
            <button
              onClick={requestQuote}
              className="block w-full text-center rounded-full bg-accent text-bg border border-accent font-semibold uppercase text-[0.82rem] tracking-[0.08em] px-4 py-3 transition-all duration-200 hover:bg-transparent hover:text-accent cursor-pointer"
            >
              Request This Quote
            </button>
          ) : (
            <Link
              href="/#contact"
              className="block text-center rounded-full bg-accent text-bg border border-accent font-semibold uppercase text-[0.82rem] tracking-[0.08em] px-4 py-3 transition-all duration-200 hover:bg-transparent hover:text-accent"
            >
              Talk To Us
            </Link>
          )}
          {estimate.items.length > 0 && (
            <button
              type="button"
              onClick={share}
              className="w-full rounded-full border border-rule text-ink font-semibold uppercase text-[0.82rem] tracking-[0.08em] px-4 py-3 transition-colors hover:border-accent hover:text-accent cursor-pointer"
            >
              Copy link to share
            </button>
          )}
          <p role="status" aria-live="polite" className="text-accent text-[0.86rem] text-center empty:hidden">
            {notice}
          </p>
          <p className="text-muted text-[0.84rem] text-center">
            {estimate.items.length > 0
              ? "Your estimate rides along with the inquiry — no retyping."
              : "Estimates are a starting point — every proposal is confirmed after a short discovery call."}
          </p>
        </div>
      )}
    />
  );
}
