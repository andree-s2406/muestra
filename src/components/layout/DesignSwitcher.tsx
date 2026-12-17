"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const DESIGNS = [
  { label: "Diseño 1", href: "/diseno-1" },
  { label: "Diseño 2", href: "/diseno-2" },
  { label: "Diseño 3", href: "/diseno-3" },
];

export function DesignSwitcher() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-24px)]">
      <nav
        aria-label="Selector de diseños"
        className="flex items-center gap-1.5 sm:gap-3 bg-charcoal/95 text-cream border border-gold/40 rounded-full px-3 py-2 backdrop-blur-sm overflow-x-auto whitespace-nowrap text-[10px] sm:text-xs [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {DESIGNS.map((d) => {
          const active = pathname === d.href;
          return (
            <Link
              key={d.href}
              href={d.href}
              className={`px-2.5 sm:px-3.5 py-1 rounded-full uppercase tracking-[0.12em] sm:tracking-[0.14em] transition-colors ${
                active
                  ? "bg-gold text-surface font-medium"
                  : "text-cream/80 hover:text-cream"
              }`}
            >
              {d.label}
            </Link>
          );
        })}

        <span className="h-3.5 w-px bg-cream/20" aria-hidden="true" />

        <Link
          href="/admin/turnos"
          className={`px-2.5 sm:px-3 py-1 rounded-full uppercase tracking-[0.12em] sm:tracking-[0.14em] transition-colors ${
            pathname?.startsWith("/admin")
              ? "bg-rose-soft text-charcoal font-medium"
              : "text-cream/75 hover:text-cream"
          }`}
        >
          Admin
        </Link>
      </nav>
    </div>
  );
}
