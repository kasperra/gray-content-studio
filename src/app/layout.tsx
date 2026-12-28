import type { Metadata } from "next";
import localFont from "next/font/local";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

/* Both faces are self-hosted from src/app/fonts rather than fetched by
   next/font/google.

   next/font/google downloads the font at BUILD time, so every Docker build on
   the VPS needed to reach fonts.gstatic.com. That turned an outside service
   into a hard build dependency: a deploy failed in the build container with
   `module-not-found` on the generated Hanken CSS purely because the fetch did
   not land, and a retry of the identical commit succeeded. Shipping the files
   makes the build hermetic — no network, no flake, one less thing that can
   break a deploy at the worst moment.

   These are the upstream latin-subset variable files (Archivo v25, Hanken
   Grotesk v12), which carry the whole 100–900 weight axis in one file each, so
   three files replace the ten static cuts the old config requested. Declaring
   the range as `weight: "100 900"` lets any weight in it be used; the six and
   four weights listed before are all inside it. To refresh, re-fetch the latin
   @font-face from the Google Fonts CSS API and drop the .woff2 in place. */

// Brand display face — bold, wide, modern (stand-in for "Horizon").
const archivo = localFont({
  src: [
    { path: "./fonts/archivo-latin.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/archivo-latin-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-archivo",
  display: "swap",
  fallback: ["sans-serif"],
});

// Brand body face — clean, professional grotesque (stand-in for "Telegraf").
const hanken = localFont({
  src: [{ path: "./fonts/hanken-grotesk-latin.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-hanken",
  display: "swap",
  fallback: ["sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // "./" resolves per-route, so every page gets a self-referencing canonical
  // instead of leaving the choice of hostname to the crawler.
  alternates: { canonical: "./" },
  title: {
    default: "Gray Content Studio — Video Production, Editing & Animation",
    template: "%s — Gray Content Studio",
  },
  description:
    "Gray Content Studio crafts cinematic video content for Fortune 500 brands, campaigns, and creators — production, editing, and 2D animation trusted by ExxonMobil, Anthem, iHeartRadio, and more.",
  openGraph: {
    type: "website",
    siteName: "Gray Content Studio",
    images: ["/img/iheart.jpg"],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${archivo.variable} ${hanken.variable}`}>
      <body>{children}</body>
    </html>
  );
}
