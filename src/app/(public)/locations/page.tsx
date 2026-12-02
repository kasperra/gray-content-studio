import type { Metadata } from "next";
import { LOCATION_PAGES } from "@/content/pages";
import { HUB_GROUPS } from "@/content/pages/groups";
import { LandingHub } from "@/components/LandingHub";

export const metadata: Metadata = {
  title: "Service Areas — Richmond, Virginia & Beyond",
  description:
    "Video production across Virginia from a Richmond studio — Henrico, Chesterfield, Short Pump, Williamsburg, Charlottesville, Fredericksburg, Hampton Roads, Northern Virginia, and Washington DC, with travel costs published.",
  alternates: { canonical: "/locations" },
};

export default function LocationsHubPage() {
  return (
    <LandingHub
      kind="location"
      eyebrow="Service Areas"
      h1="Where we shoot, and what the drive costs"
      lede="Based at 815 Porter Street in Richmond. The first 25 round-trip miles are included and the rest bills at 75 cents a mile — so every page below publishes the actual travel figure rather than hiding it in a quote."
      question="What areas does Gray Content Studio serve?"
      answer="Gray Content Studio is based in Richmond, Virginia and shoots across the state and into Washington DC. Metro Richmond, Henrico, Chesterfield, and Ashland carry little or no travel charge. Petersburg is about $17, Williamsburg $56, Fredericksburg $68, Charlottesville $86, Norfolk $121, Virginia Beach $139, Northern Virginia $142, and Washington DC $143 per round trip, with overnight travel at $250 per night for multi-day work."
      pages={LOCATION_PAGES}
      groups={HUB_GROUPS.location}
    />
  );
}
