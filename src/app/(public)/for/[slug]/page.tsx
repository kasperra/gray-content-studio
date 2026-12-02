import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { landingPagesOf, getLandingPage } from "@/content/pages";
import { LandingPageView, landingMetadata } from "@/components/LandingPage";

const KIND = "audience" as const;

export function generateStaticParams() {
  return landingPagesOf(KIND).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const page = getLandingPage(KIND, (await params).slug);
  return page ? landingMetadata(page) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const page = getLandingPage(KIND, (await params).slug);
  if (!page) notFound();
  return <LandingPageView page={page} />;
}
