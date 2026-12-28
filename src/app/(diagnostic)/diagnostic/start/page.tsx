import type { Metadata } from "next";
import { getConfig } from "@/modules/diagnostic/actions";
import { STAGES, DEFAULT_BOOKING_URL } from "@/modules/diagnostic/content";
import { DiagnosticFrame, Wordmark } from "../../DiagnosticFrame";
import { QUESTIONS } from "@/modules/diagnostic/questions";
import { DiagnosticFlow } from "./DiagnosticFlow";

export const metadata: Metadata = {
  title: "Content Growth Diagnostic",
  description: "Identify the bottleneck limiting your content's business results.",
  // The questions themselves add nothing to search and shouldn't be indexed.
  robots: { index: false, follow: true },
};

export default async function StartPage({
  searchParams,
}: {
  searchParams: Promise<{ business_type?: string | string[] }>;
}) {
  const [config, { business_type }] = await Promise.all([getConfig(), searchParams]);
  // The landing page asks the first question; anything else in the URL is ignored.
  const first = QUESTIONS[0].options.find((o) => o.id === business_type)?.id;

  const ctaByStage = Object.fromEntries(
    STAGES.map((s) => [s.id, config[`cta_stage_${s.id}`] ?? s.cta])
  ) as Record<number, string>;

  return (
    <DiagnosticFrame>
      <header className="w-[min(1080px,92vw)] mx-auto pt-8 pb-2">
        <Wordmark />
      </header>
      <main>
        <DiagnosticFlow
          firstAnswer={first}
          ctaByStage={ctaByStage}
          bookingUrl={config.booking_url ?? DEFAULT_BOOKING_URL}
          footerCopy={
            config.result_footer ??
            "Your diagnostic was created by Gray Content Studio to help businesses understand where their content is working, where it's breaking down, and what to do next."
          }
        />
      </main>
    </DiagnosticFrame>
  );
}
