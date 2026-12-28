"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { SALE_DEFAULTS, SALE_SLUG, saleState } from "@/modules/sale/sale";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`font-display text-[0.86rem] tracking-[0.16em] sm:text-[1.02rem] sm:tracking-[0.22em] font-semibold uppercase whitespace-nowrap rounded-sm ${focusRing} ${className}`}
    >
      Gray<span className="text-accent">·</span>Content<span className="text-accent">·</span>Studio
    </Link>
  );
}

/* Whether to put the sale in the nav.

   
   Checked against the window in the code defaults rather than the config store:
   the nav is on every public page, and a database read here would make the
   whole marketing site render dynamically. The consequence is the one to know
   about — if the studio moves the sale's dates from Admin → Sale, this link
   follows the dates in modules/sale/sale.ts, not the edited ones, so a moved
   window wants the defaults moved with it.

   Read as an external store rather than held in state. The nav sits in a
   statically generated layout, so its HTML is built once and served for as
   long as the cache holds it — deciding this at build time would bake in a
   sale that had since ended, or hide one that had since started. The server
   snapshot is therefore always false and the real answer arrives on the
   client, which is the same shape the contact form uses for its stored
   estimate. The link then takes itself out of the nav the moment the sale
   ends, with nothing to remember to remove in January. */
function saleRunning(): boolean {
  return saleState(Date.now(), SALE_DEFAULTS).phase === "live";
}

function saleServerSnapshot(): boolean {
  return false;
}

/** Re-read on return, so a tab left open across the sale's last midnight stops
    offering a discount that has closed. */
function subscribeToSale(onChange: () => void): () => void {
  document.addEventListener("visibilitychange", onChange);
  window.addEventListener("focus", onChange);
  return () => {
    document.removeEventListener("visibilitychange", onChange);
    window.removeEventListener("focus", onChange);
  };
}

const links = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/diagnostic", label: "Diagnostic" },
  { href: "/process", label: "Process" },
  { href: "/blog", label: "Blog" },
  { href: "/portal", label: "Client Login" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const sale = useSyncExternalStore(subscribeToSale, saleRunning, saleServerSnapshot);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer whenever the route changes. Adjusted during render rather
  // than in an effect so the drawer never paints once over the new page first.
  const [drawerRoute, setDrawerRoute] = useState(pathname);
  if (pathname !== drawerRoute) {
    setDrawerRoute(pathname);
    setOpen(false);
  }

  // While the drawer is open: lock body scroll and close on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-100 h-[76px] flex items-center transition-all duration-400 ${
          scrolled || open ? "bg-bg/88 backdrop-blur-xl shadow-[0_1px_0_var(--color-rule)]" : ""
        }`}
      >
      <div className="w-[min(1200px,92vw)] mx-auto flex items-center justify-between gap-8">
        <Wordmark />

        {/* Desktop navigation */}
        <nav className="hidden xl:flex items-center gap-8">
          {sale && (
            <Link
              href={`/${SALE_SLUG}`}
              aria-current={isActive(pathname, `/${SALE_SLUG}`) ? "page" : undefined}
              className={`relative shrink-0 text-[0.88rem] font-semibold tracking-[0.06em] text-accent rounded-sm transition-colors hover:text-ink ${focusRing} after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-accent after:transition-all after:duration-300 ${
                isActive(pathname, `/${SALE_SLUG}`) ? "after:w-full" : "after:w-0 hover:after:w-full"
              }`}
            >
              Sale
            </Link>
          )}
          {links.map((l) => {
            const active = isActive(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`relative shrink-0 whitespace-nowrap text-[0.88rem] font-medium tracking-[0.06em] rounded-sm transition-colors ${focusRing} ${
                  active ? "text-ink" : "text-ink/75 hover:text-ink"
                } after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-accent after:transition-all after:duration-300 ${
                  active ? "after:w-full" : "after:w-0 hover:after:w-full"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <Link
            href="/#contact"
            className={`inline-block shrink-0 whitespace-nowrap rounded-full bg-accent text-bg border border-accent font-semibold uppercase text-[0.8rem] tracking-[0.08em] px-[1.5em] py-[0.62em] transition-all duration-200 hover:bg-transparent hover:text-accent hover:-translate-y-0.5 ${focusRing}`}
          >
            Start a Project
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
          className={`xl:hidden relative -mr-2 grid h-11 w-11 place-items-center rounded-full text-ink ${focusRing}`}
        >
          <span className="relative block h-4 w-6" aria-hidden="true">
            <span
              className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ${
                open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 block h-0.5 w-6 -translate-y-1/2 bg-current transition-all duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ${
                open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
              }`}
            />
          </span>
        </button>
        </div>
      </header>

      {/* Mobile drawer — sibling of <header>, not a child, so the header's
          backdrop-filter can't turn the panel's background transparent. */}
      <div
        id="mobile-menu"
        className={`xl:hidden fixed inset-x-0 top-[76px] bottom-0 z-40 bg-bg transition-[opacity,transform] duration-300 ease-out ${
          open ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 -translate-y-2"
        }`}
      >
        <nav className="w-[min(1200px,92vw)] mx-auto flex flex-col pt-6" aria-label="Mobile">
          {sale && (
            <Link
              href={`/${SALE_SLUG}`}
              className={`flex items-center justify-between border-b border-rule py-5 font-display text-[1.4rem] font-semibold text-accent rounded-sm transition-colors hover:text-ink ${focusRing}`}
            >
              Sale
              <span aria-hidden="true" className="text-accent text-[1rem]">
                →
              </span>
            </Link>
          )}
          {links.map((l) => {
            const active = isActive(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center justify-between border-b border-rule py-5 font-display text-[1.4rem] font-semibold rounded-sm transition-colors ${focusRing} ${
                  active ? "text-accent" : "text-ink hover:text-accent"
                }`}
              >
                {l.label}
                <span aria-hidden="true" className="text-muted text-[1rem]">
                  →
                </span>
              </Link>
            );
          })}
          <Link
            href="/#contact"
            className={`mt-8 inline-block rounded-full bg-accent text-bg border border-accent text-center font-semibold uppercase text-[0.88rem] tracking-[0.08em] px-[1.9em] py-[0.9em] transition-colors hover:bg-transparent hover:text-accent ${focusRing}`}
          >
            Start a Project
          </Link>
        </nav>
      </div>
    </>
  );
}
