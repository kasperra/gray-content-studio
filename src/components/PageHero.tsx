import Link from "next/link";
import type { Media } from "@/content/reel";
import { Container } from "./sections";
import { Screen } from "./Screen";

/** Opens a landing page on its promise beside a frame of ours that moves. */
export function PageHero({
  crumb,
  here,
  title,
  lede,
  media,
  children,
}: {
  crumb: { href: string; label: string };
  /** Where this page sits under the crumb, when the title doesn't say. */
  here?: string;
  title: string;
  lede: string;
  media: Media;
  /** The calls to action. */
  children: React.ReactNode;
}) {
  return (
    <section className="pt-36 pb-20 overflow-clip">
      <Container className="grid lg:grid-cols-[1.1fr_1fr] gap-x-16 gap-y-12 items-center">
        <div>
          <nav aria-label="Breadcrumb" className="text-[0.95rem] text-muted">
            <Link href={crumb.href} className="underline decoration-rule underline-offset-4 transition-colors hover:text-accent">
              {crumb.label}
            </Link>
            {here && <span> / {here}</span>}
          </nav>
          <h1 className="font-display font-semibold leading-[1.03] tracking-[-0.03em] text-balance text-[clamp(2.3rem,5.2vw,4.3rem)] mt-5">
            {title}
          </h1>
          <p className="text-muted text-[1.08rem] max-w-136 mt-6 leading-relaxed">{lede}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-9">{children}</div>
        </div>
        <figure>
          <Screen media={media} glow priority className="aspect-4/3" />
          <figcaption className="relative text-muted text-[0.88rem] mt-3">{media.credit}</figcaption>
        </figure>
      </Container>
    </section>
  );
}
