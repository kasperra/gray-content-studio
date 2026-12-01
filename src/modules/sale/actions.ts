"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { adminDb, dbConfigured } from "@/lib/db";
import { parseDraft } from "@/modules/pricing/estimate-link";
import { computeEstimate } from "@/modules/pricing/compute";
import { DEFAULT_DEPOSIT_PCT, money } from "@/modules/pricing/data";
import {
  SALE_DEFAULTS,
  SALE_SLUG,
  dayLabel,
  honoredUntil,
  lockCode,
  parseSaleSettings,
  saleState,
  serializeSaleSettings,
  validateLockIn,
  type LockInErrors,
  type SaleSettings,
} from "./sale";
import { serviceLabel, serviceValues } from "./services";

/* Every sale write happens here, server-side, through the service-role client —
   the same pattern the contact form, the diagnostic, the offer popup and the
   campaign pages use. The browser never holds a key, and it never gets to say
   what percentage it locked. */

const CONFIG_TABLE = "diagnostic_config"; // shared site config store, see 0004/0006/0007

function connected() {
  return dbConfigured();
}

/** Crude per-IP throttle, same shape as the offer popup's and the campaign
    form's. Resets on cold start: it exists to stop a loop minting locked rates,
    not as a security boundary. */
const hits = new Map<string, { n: number; resetAt: number }>();

async function rateLimited(limit = 8, windowMs = 60_000): Promise<boolean> {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  const now = Date.now();
  const rec = hits.get(ip);
  if (!rec || now > rec.resetAt) {
    hits.set(ip, { n: 1, resetAt: now + windowMs });
    return false;
  }
  rec.n += 1;
  return rec.n > limit;
}

/** The sale's window, percentages and copy, with code defaults for anything
    the store doesn't hold — so the page renders correctly before the migration
    runs and can't be blanked out by a bad row. */
export async function getSaleSettings(): Promise<SaleSettings> {
  try {
    if (!connected()) return SALE_DEFAULTS;
    const { data } = await adminDb().from(CONFIG_TABLE).select("key, value");
    return parseSaleSettings(Object.fromEntries((data ?? []).map((r) => [r.key, r.value])));
  } catch {
    return SALE_DEFAULTS;
  }
}

export async function saveSaleSettings(next: SaleSettings): Promise<{ ok: boolean }> {
  const { requireAdmin } = await import("@/lib/auth");
  await requireAdmin();
  try {
    // Round-tripped through the parser before it's written, so the store can
    // only ever hold values the public page would accept.
    const rows = Object.entries(
      serializeSaleSettings(parseSaleSettings(serializeSaleSettings(next)))
    ).map(([key, value]) => ({
      key,
      value: String(value).slice(0, 2000),
      updated_at: new Date().toISOString(),
    }));
    const { error } = await adminDb().from(CONFIG_TABLE).upsert(rows);
    if (!error) {
      revalidatePath(`/${SALE_SLUG}`);
      revalidatePath("/admin/sale");
    }
    return { ok: !error };
  } catch {
    return { ok: false };
  }
}

/* --------------------------------------------------------------- lock-ins -- */

export type LockInState = {
  ok: boolean;
  message: string;
  errors?: LockInErrors;
  /** Everything the confirmation screen states back to the visitor. Returned
      from the server rather than kept from the form, because the percentage
      that counts is the one the studio recorded. */
  locked?: {
    pct: number;
    code: string;
    honoredUntil: string;
    honoredUntilLabel: string;
    service: string;
    /** Present only when they arrived from the calculator. */
    total?: string;
    saved?: string;
    /** True when they already held a rate and this returned it unchanged. */
    existing: boolean;
  };
} | null;

/** Lock today's rate: record the promise, put the person on the CRM board, and
    hand back the code.
 *
 * The percentage is computed here from the studio's own clock. A page that has
 * been open since before midnight shows yesterday's number, and a page served
 * from the cache can be a few minutes stale — neither gets to decide what was
 * promised.
 *
 * Idempotent by email: locking twice returns the rate already held rather than
 * minting a second one, and never puts a duplicate card on the board. Because
 * the discount only ever falls, the rate someone already holds is always the
 * better of the two, so this costs the visitor nothing. */
export async function lockInRate(
  _prev: LockInState,
  formData: FormData
): Promise<LockInState> {
  // Honeypot: silently accept bots without recording anything.
  if (formData.get("_gotcha")) {
    return { ok: true, message: "Thank you — your rate is locked." };
  }

  const settings = await getSaleSettings();
  const now = new Date();
  const state = saleState(now.getTime(), settings);

  if (!settings.enabled || state.phase !== "live") {
    return {
      ok: false,
      message:
        state.phase === "ended"
          ? "This sale has closed, so there's no rate left to lock. Send us your project and we'll quote it."
          : "This sale isn't running right now.",
    };
  }

  const { values, errors } = validateLockIn({
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    service: String(formData.get("service") ?? ""),
    notes: String(formData.get("notes") ?? ""),
  }, serviceValues());

  if (Object.keys(errors).length) {
    return { ok: false, message: "Please check the highlighted fields.", errors };
  }

  if (await rateLimited()) {
    return { ok: false, message: "Too many attempts. Please try again shortly." };
  }

  if (!connected()) {
    return {
      ok: false,
      message: "We couldn't save your rate. Please try again, or email us directly.",
    };
  }

  const admin = adminDb();
  const label = serviceLabel(values.service);

  // An estimate handed over from the pricing calculator. Recomputed from the
  // canonical rate card with the locked percentage applied — the client's own
  // totals are never trusted, here or anywhere else in this app.
  const draft = parseDraft(String(formData.get("estimate") ?? ""));
  const estimate = draft
    ? computeEstimate({
        selections: draft.selections,
        rushId: draft.rushId,
        travelMiles: draft.travelMiles,
        discountType: "pct",
        discountValue: state.pct,
        depositPct: DEFAULT_DEPOSIT_PCT,
      })
    : null;
  const hasEstimate = Boolean(estimate && estimate.items.length > 0);

  // A rate already held is returned as-is: one locked rate per business.
  const { data: prior } = await admin
    .from("sale_lockins")
    .select("id, code, locked_pct, honored_until, service, estimate")
    .eq("sale_slug", SALE_SLUG)
    .ilike("email", values.email)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (prior) {
    const until = prior.honored_until ?? honoredUntil(now.getTime(), settings);
    return {
      ok: true,
      message: "You already have a rate locked — here it is again.",
      locked: {
        pct: Number(prior.locked_pct),
        code: prior.code,
        honoredUntil: until,
        honoredUntilLabel: dayLabel(until, { year: "numeric" }),
        service: serviceLabel(prior.service ?? values.service),
        existing: true,
      },
    };
  }

  const until = honoredUntil(now.getTime(), settings);
  const untilLabel = dayLabel(until, { year: "numeric" });

  const note = [
    `${settings.eyebrow} — locked ${state.pct}% off on day ${state.dayOf} of ${state.totalDays}.`,
    `Wants the discount on: ${label}`,
    `Rate honoured through ${untilLabel}.`,
    ...(values.notes ? ["", "What they said:", values.notes] : []),
    ...(hasEstimate && estimate
      ? [
          "",
          "— Estimate built with the pricing calculator —",
          ...estimate.items.map((i) => `• ${i.qty}× ${i.name} — ${money(i.total)}`),
          `Before discount: ${money(estimate.subtotal + estimate.rushAmt + estimate.travelAmt)}`,
          `Locked discount (${state.pct}%): −${money(estimate.discountAmt)}`,
          `Discounted total: ${money(estimate.total)}`,
        ]
      : []),
  ].join("\n");

  // 1) CRM record, so a lock-in lands on the same board as everything else.
  //    Tolerates the `phone` and `estimate` columns being absent the way the
  //    other lead inserts do — migrations are applied in order, but an install
  //    can be mid-sequence.
  const leadRow = {
    name: values.name,
    email: values.email,
    phone: values.phone,
    project_type: label,
    message: note,
    source: `sale_${SALE_SLUG.replace(/-/g, "_")}`,
    estimate: hasEstimate ? estimate : null,
  };

  let leadId: string | null = null;
  {
    let { data, error } = await admin.from("leads").insert(leadRow).select("id").single();
    if (error) {
      ({ data, error } = await admin
        .from("leads")
        .insert({ ...leadRow, phone: undefined, estimate: undefined })
        .select("id")
        .single());
    }
    leadId = data?.id ?? null;
  }

  // 2) The promise itself. This is the record that must survive, so a failure
  //    here is the only one the visitor is told about.
  //
  //    Retry on the unique-code collision rather than pre-checking: the index
  //    is the only thing that can guarantee uniqueness under concurrency.
  let code = "";
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const candidate = lockCode(settings.codePrefix);
    const { error } = await admin.from("sale_lockins").insert({
      sale_slug: SALE_SLUG,
      lead_id: leadId,
      name: values.name,
      email: values.email,
      phone: values.phone,
      service: values.service,
      notes: values.notes || null,
      locked_pct: state.pct,
      honored_until: until,
      code: candidate,
      estimate: hasEstimate ? estimate : null,
    });
    if (!error) {
      code = candidate;
      break;
    }
    if (error.code !== "23505") {
      return {
        ok: false,
        message: "We couldn't lock your rate. Please try again, or email us directly.",
      };
    }
  }
  if (!code) {
    return {
      ok: false,
      message: "We couldn't lock your rate. Please try again, or email us directly.",
    };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/crm");
  revalidatePath("/admin/sale");

  return {
    ok: true,
    message: "Your rate is locked.",
    locked: {
      pct: state.pct,
      code,
      honoredUntil: until,
      honoredUntilLabel: untilLabel,
      service: label,
      ...(hasEstimate && estimate
        ? { total: money(estimate.total), saved: money(estimate.discountAmt) }
        : {}),
      existing: false,
    },
  };
}

/** Mark a locked rate as used, or undo that. Tracked by hand: there is no
    checkout in this app for a discount to be redeemed against, so the studio
    records it when the percentage is written into a proposal. */
export async function setLockInRedeemed(
  id: string,
  redeemed: string
): Promise<{ ok: boolean; message: string }> {
  const { requireAdmin } = await import("@/lib/auth");
  await requireAdmin();
  if (!id) return { ok: false, message: "Missing lock-in." };

  const { error } = await adminDb()
    .from("sale_lockins")
    .update({ redeemed_at: redeemed === "true" ? new Date().toISOString() : null })
    .eq("id", id);

  if (error) return { ok: false, message: "Could not update this locked rate." };
  revalidatePath("/admin/sale");
  return { ok: true, message: "Updated." };
}

/** Delete a locked rate. The CRM lead it created is left alone — the person is
    still a lead, they just no longer hold a rate. */
export async function deleteLockIn(id: string): Promise<{ ok: boolean; message: string }> {
  const { requireAdmin } = await import("@/lib/auth");
  await requireAdmin();
  if (!id) return { ok: false, message: "Missing lock-in." };

  const { error } = await adminDb().from("sale_lockins").delete().eq("id", id);
  if (error) return { ok: false, message: "Could not delete this locked rate." };
  revalidatePath("/admin/sale");
  return { ok: true, message: "Locked rate deleted." };
}
