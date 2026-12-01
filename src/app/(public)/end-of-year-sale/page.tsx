import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/site";
import { getSaleSettings } from "@/modules/sale/actions";
import { SalePage } from "@/modules/sale/SalePage";
import { SALE_SLUG, nowMs, saleState, type SaleSettings } from "@/modules/sale/sale";

/* The End of the Year Sale. Copy, window and percentages are all editable from
   Admin → Sale, so this page is regenerated periodically rather than pinned at
   build time — and the percentage it renders is corrected on the client within
   a tick either way (see useSaleClock), so a cached copy can never quote a
   number the server wouldn't honour. */
export const revalidate = 120;

async function settings(): Promise<SaleSettings> {
  return getSaleSettings();
}

export async function generateMetadata(): Promise<Metadata> {
  const s = await settings();
  const live = saleState(nowMs(), s).phase !== "ended" && s.enabled;
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `/${SALE_SLUG}` },
    // A sale that has closed, or hasn't been switched on, stays out of the
    // index even though the URL keeps working for anyone holding a rate.
    ...(live ? {} : { robots: { index: false, follow: false } }),
    openGraph: {
      title: s.metaTitle,
      description: s.metaDescription,
      url: `${SITE_URL}/${SALE_SLUG}`,
      type: "website",
    },
    twitter: { card: "summary_large_image" },
  };
}

/* The offer as structured data. Deliberately carries no percentage: this page
   is cached for a couple of minutes and the number changes at midnight, so a
   figure here could be quoted back as stale. The mechanic is static and true
   for the whole run, and the dates are the facts worth publishing. */
function jsonLd(s: SaleSettings) {
  const url = `${SITE_URL}/${SALE_SLUG}`;
  return {
    "@context": "https://schema.org",
    "@type": "Offer",
    name: s.metaTitle,
    description: s.metaDescription,
    url,
    category: "Video production and content services",
    availability: "https://schema.org/LimitedAvailability",
    validFrom: s.startDate,
    validThrough: s.endDate,
    seller: { "@type": "Organization", name: "Gray Content Studio", url: SITE_URL },
    itemOffered: {
      "@type": "Service",
      name: "Video production, photography and content services",
      provider: { "@type": "Organization", name: "Gray Content Studio", url: SITE_URL },
    },
  };
}

export default async function EndOfYearSaleRoute() {
  const s = await settings();
  const state = saleState(nowMs(), s);

  // Switched off entirely is a 404, the way an unpublished campaign is. A sale
  // that merely ended still renders — it says so, and anyone holding a locked
  // rate needs that page to exist.
  if (!s.enabled && state.phase !== "ended") notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(s)) }}
      />
      {/* The server's clock, handed to the client so the countdown and the
          percentage are the studio's time rather than the visitor's. */}
      <SalePage settings={s} serverNow={nowMs()} />
    </>
  );
}
