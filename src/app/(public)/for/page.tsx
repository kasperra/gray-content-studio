import type { Metadata } from "next";
import { AUDIENCE_PAGES } from "@/content/pages";
import { HUB_GROUPS } from "@/content/pages/groups";
import { LandingHub } from "@/components/LandingHub";

export const metadata: Metadata = {
  title: "Who We Work With",
  description:
    "Video and photo production for wedding planners, event coordinators, photoshoot producers, ad managers, marketing directors, agencies, nonprofits, realtors, recruiters, restaurants, podcasters, and more.",
  alternates: { canonical: "/for" },
};

export default function AudienceHubPage() {
  return (
    <LandingHub
      kind="audience"
      eyebrow="Who We Work With"
      h1="Find the version of this built for your job"
      lede="A planner needs different footage from an ad manager, who needs something different again from a development director. Here is what the engagement looks like from where you are sitting."
      question="Who does Gray Content Studio work with?"
      answer="Gray Content Studio works with wedding and event planners, event coordinators, photoshoot producers and production managers, advertising and paid-media managers, in-house marketing directors, agencies and PR firms, nonprofit development directors, realtors and property managers, HR and recruiting teams, restaurants, gyms and studios, podcasters, authors and speakers, course creators, ecommerce and Amazon sellers, startup founders, SaaS marketers, political campaigns, venues, franchise marketers, creators, and corporate communications teams."
      pages={AUDIENCE_PAGES}
      groups={HUB_GROUPS.audience}
    />
  );
}
