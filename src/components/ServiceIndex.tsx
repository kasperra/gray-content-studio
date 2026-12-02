import Link from "next/link";
import { HUB_GROUPS, SERVICE_PAGES } from "@/content/pages";
import { landingHref } from "@/content/landing";
import { Container } from "@/components/sections";
import { Eyebrow, SectionTitle } from "@/components/Buttons";
import { Reveal } from "@/components/Reveal";

/* The twenty service pages as a priced index.

   /pricing and /process are two of the highest-authority pages on the
   site and neither had a route into any service page — a visitor who
   has just read the rate card or the process has nowhere to go but the
   contact form. This block is that route, and it earns its place for
   the reader too: it is the only view on the site that puts every
   service beside its starting price.

   Grouped with the same HUB_GROUPS the hub uses, so the ordering here
   can never drift from /services, and the content test's "every page
   in exactly one group" check covers this rendering too. */
export function ServiceIndex({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <section className="py-24 border-t border-rule">
      <Container>
        <Reveal className="mb-12">
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionTitle className="text-[clamp(1.7rem,3.6vw,2.6rem)]">{title}</SectionTitle>
          <p className="text-muted text-[1.02rem] max-w-136 mt-4 leading-relaxed">{lede}</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
          {HUB_GROUPS.service.map((group) => {
            const pages = group.slugs
              .map((slug) => SERVICE_PAGES.find((p) => p.slug === slug))
              .filter((p): p is NonNullable<typeof p> => Boolean(p));
            return (
              <Reveal key={group.title}>
                <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-accent">
                  {group.title}
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {pages.map((p) => (
                    <li key={p.slug}>
                      <Link href={landingHref(p)} className="group block">
                        <span className="block text-[0.95rem] text-ink/85 leading-snug transition-colors group-hover:text-accent">
                          {p.title}
                        </span>
                        {p.priceFrom && (
                          <span className="block text-muted text-[0.82rem] mt-0.5">
                            {p.priceFrom}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <p className="mt-14 flex flex-wrap gap-x-8 gap-y-3">
            <Link
              href="/services"
              className="text-accent text-[0.9rem] font-semibold hover:underline underline-offset-4"
            >
              Compare all twenty services →
            </Link>
            <Link
              href="/for"
              className="text-muted text-[0.9rem] hover:text-ink transition-colors"
            >
              Or find the version built for your role →
            </Link>
            <Link
              href="/locations"
              className="text-muted text-[0.9rem] hover:text-ink transition-colors"
            >
              Service areas and travel costs →
            </Link>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
