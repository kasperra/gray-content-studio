/* What a visitor can lock a rate against.

   Kept apart from sale.ts for one practical reason: the nav imports the sale's
   schedule on every public page, and the schedule has no business pulling the
   rate card and all 86 services into that bundle. sale.ts is therefore free of
   imports, and anything that needs to know about packages reads this instead. */

import { BUNDLES } from "@/modules/pricing/bundles";

/** The way out for anything the published packages don't cover. */
export const CUSTOM_SERVICE = "custom";

export type SaleService = {
  value: string;
  label: string;
  /** The package's advertised "from" price, or null for a custom scope. */
  floor: number | null;
};

/** The published packages, plus the custom route. Values are the bundle ids, so
    a CRM record survives a package being renamed. */
export function saleServices(): SaleService[] {
  return [
    ...BUNDLES.map((b) => ({ value: b.id, label: b.name, floor: b.floor })),
    { value: CUSTOM_SERVICE, label: "Something else / a custom scope", floor: null },
  ];
}

/** Just the stable values, for validateLockIn. */
export function serviceValues(): string[] {
  return saleServices().map((s) => s.value);
}

export function serviceLabel(value: string): string {
  return saleServices().find((s) => s.value === value)?.label ?? value;
}
