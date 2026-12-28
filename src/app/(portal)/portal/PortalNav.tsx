"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/portal", label: "Projects" },
  { href: "/portal/assets", label: "Files" },
  { href: "/portal/social", label: "Social" },
];

export function PortalNav() {
  const path = usePathname();
  return (
    <nav aria-label="Portal" className="flex gap-6">
      {LINKS.map((l) => {
        const on = l.href === "/portal" ? path === l.href || path.startsWith("/portal/projects") : path.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={on ? "page" : undefined}
            className="py-1.5 text-[0.95rem] text-muted transition-colors hover:text-ink aria-[current]:text-accent rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
