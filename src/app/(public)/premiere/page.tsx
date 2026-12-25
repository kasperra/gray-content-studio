import type { Metadata } from "next";
import { Container } from "@/components/sections";
import { Eyebrow } from "@/components/Buttons";
import { PremiereStudio } from "@/modules/premiere/PremiereStudio";

export const metadata: Metadata = {
  title: "Premiere: Make a Trailer for Your Company",
  description:
    "Type your company name and watch a cinematic trailer for it, scored and graded live in your browser. Choose the shots, save the video, and share it. Free, no signup.",
  alternates: { canonical: "/premiere" },
};

export default function PremierePage() {
  return (
    <section className="pt-32 pb-28">
      <Container>
        <Eyebrow>Premiere</Eyebrow>
        <h1 className="font-display font-semibold leading-[1.08] tracking-[-0.015em] text-[clamp(2.4rem,6vw,4.6rem)] mt-4">
          See your name in lights
        </h1>
        <p className="text-muted text-[1.06rem] max-w-136 mt-4 mb-10">
          Type your company name and press play. Every frame and every note is generated live in
          your browser. There is no stock footage in it.
        </p>
        <PremiereStudio />
      </Container>
    </section>
  );
}
