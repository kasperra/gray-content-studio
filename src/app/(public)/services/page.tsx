import type { Metadata } from "next";
import { SERVICE_PAGES } from "@/content/pages";
import { HUB_GROUPS } from "@/content/pages/groups";
import { LandingHub } from "@/components/LandingHub";

export const metadata: Metadata = {
  title: "Video Production Services & Pricing",
  description:
    "Every service Gray Content Studio offers, with starting prices: commercial and brand film production, corporate video, editing, motion graphics, drone, photography, podcast, livestream, and social content.",
  alternates: { canonical: "/services" },
};

export default function ServicesHubPage() {
  return (
    <LandingHub
      kind="service"
      eyebrow="Services"
      h1="Twenty services, one published rate card"
      lede="Production, post, photography, and social — each one with what it includes, what it costs, and what actually arrives at the end. No discovery call required to find out a price."
      question="What services does Gray Content Studio offer?"
      answer="Gray Content Studio offers commercial and brand film production, corporate and internal video, video editing and color, motion graphics and 2D animation, explainer and product video, testimonial and recruitment film, short-form social content, drone and FPV aerial, real estate media, podcast production, livestream and webcast, commercial photography, headshots, product photography, training and course video, and social media management. Starting prices run from $35 for a vertical conversion to $6,500 for a full commercial campaign."
      pages={SERVICE_PAGES}
      groups={HUB_GROUPS.service}
    />
  );
}
