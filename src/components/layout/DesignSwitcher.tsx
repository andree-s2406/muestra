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
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[95vw]">
      <nav
        aria-label="Selector de diseños"
        className="flex items-center gap-1 bg-charcoal/95 text-cream border border-gold/40 rounded-full px-2 py-1.5 backdrop-blur-sm overflow-x-auto whitespace-nowrap"
      >
        {DESIGNS.map((d) => {
          const active = pathname === d.href;
          return (
            <Link
              key={d.href}
              href={d.href}
              className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.14em] transition-colors ${
                active
                  ? "bg-gold text-surface font-medium"
                  : "text-cream/80 hover:text-cream"
              }`}
            >
              {d.label}
            </Link>
          );
        })}

        <span className="h-4 w-px bg-cream/20 mx-1" aria-hidden="true" />

        <Link
          href="/servicios"
          className={`px-3 py-1.5 rounded-full text-[11px] uppercase tracking-[0.14em] transition-colors ${
            pathname === "/servicios"
              ? "bg-rose-soft text-charcoal font-medium"
              : "text-cream/75 hover:text-cream"
          }`}
        >
          Catálogo
        </Link>
        <Link
          href="/admin/turnos"
          className={`px-3 py-1.5 rounded-full text-[11px] uppercase tracking-[0.14em] transition-colors ${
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
