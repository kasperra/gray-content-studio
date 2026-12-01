"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { setLockInRedeemed } from "@/modules/sale/actions";

/* Marked by hand, like the offer popup's coupons: there is no checkout in this
   app for a discount to be redeemed against, so the studio records it when the
   locked percentage is actually written into a proposal. */
export function LockRedeemToggle({ id, redeemed }: { id: string; redeemed: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        start(async () => {
          await setLockInRedeemed(id, String(!redeemed));
          router.refresh();
        })
      }
      className={`rounded-full border text-[0.68rem] font-semibold uppercase tracking-[0.08em] px-2.5 py-1 transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap ${
        redeemed
          ? "border-[#8ec98e] text-[#8ec98e] hover:bg-[#8ec98e1a]"
          : "border-rule text-muted hover:text-accent hover:border-accent"
      }`}
      title={redeemed ? "Mark as not applied" : "Mark as applied to a proposal"}
    >
      {pending ? "…" : redeemed ? "Applied" : "Mark applied"}
    </button>
  );
}
