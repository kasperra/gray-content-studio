import Link from "next/link";

const base =
  "inline-block rounded-full font-body text-[0.88rem] font-semibold uppercase tracking-[0.08em] px-[1.9em] py-[0.78em] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

export function ButtonGold({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`${base} bg-accent text-bg border border-accent hover:bg-transparent hover:text-accent ${className}`}
    >
      {children}
    </Link>
  );
}

export function ButtonGhost({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`${base} bg-transparent text-ink border border-rule hover:border-accent hover:text-accent ${className}`}
    >
      {children}
    </Link>
  );
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`font-body text-[0.78rem] font-medium uppercase tracking-[0.32em] text-accent ${className}`}>
      {children}
    </p>
  );
}

export function SectionTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  // Two text-[…] classes on one element resolve by stylesheet order, not by
  // which came last, so the default size steps aside when a caller sets one.
  const size = className.includes("text-[") ? "" : "text-[clamp(2.1rem,4.8vw,3.7rem)]";
  return (
    <h2
      className={`font-display font-semibold leading-[1.04] tracking-[-0.025em] text-balance mt-2 ${size} ${className}`}
    >
      {children}
    </h2>
  );
}

/** A quiet onward link, for the end of a section. */
export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 text-accent text-[0.98rem] font-semibold rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
    >
      <span className="underline decoration-accent/35 underline-offset-[5px] transition-colors group-hover:decoration-accent">
        {children}
      </span>
      <svg
        viewBox="0 0 16 10"
        width="16"
        height="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-1"
      >
        <path d="M0 5h14M10.5 1 14.5 5l-4 4" />
      </svg>
    </Link>
  );
}
