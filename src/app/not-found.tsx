import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/sections";
import { ButtonGold, ButtonGhost } from "@/components/Buttons";
import { Screen } from "@/components/Screen";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Nav />
      <main>
        <section className="pt-36 pb-24 overflow-clip">
          <Container className="grid lg:grid-cols-[1fr_1.15fr] gap-14 items-center">
            <div>
              <h1 className="font-display font-semibold leading-[1.02] tracking-[-0.03em] text-balance text-[clamp(2.6rem,6vw,4.8rem)]">
                This scene got cut
              </h1>
              <p className="text-muted text-[1.06rem] max-w-[44ch] mt-6 leading-relaxed">
                The page you asked for has moved or never existed. The rest of the film is still here.
              </p>
              <div className="flex flex-wrap gap-4 mt-9">
                <ButtonGold href="/work">See the work</ButtonGold>
                <ButtonGhost href="/">Go to the home page</ButtonGhost>
              </div>
              <p className="text-muted text-[0.98rem] mt-9">
                Or go to{" "}
                <Link href="/services" className="text-ink underline underline-offset-4 hover:text-accent">
                  services
                </Link>
                ,{" "}
                <Link href="/pricing" className="text-ink underline underline-offset-4 hover:text-accent">
                  pricing
                </Link>{" "}
                or{" "}
                <Link href="/#contact" className="text-ink underline underline-offset-4 hover:text-accent">
                  contact
                </Link>
                .
              </p>
            </div>
            <Screen
              media={{ still: "/img/reel/gigantic.jpg", video: "/video/preview/gigantic.mp4", credit: "Gigantic" }}
              glow
              priority
              className="aspect-16/10"
            />
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
