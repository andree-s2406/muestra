"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Monitor, Smartphone } from "lucide-react";

const DESIGNS = [
  { label: "Diseño 1", href: "/diseno-1" },
  { label: "Diseño 2", href: "/diseno-2" },
  { label: "Diseño 3", href: "/diseno-3" },
];

const PREVIEW_STORAGE_KEY = "aura_viewport_mode";

export function DesignSwitcher() {
  const pathname = usePathname();
  const [isEmbedded, setIsEmbedded] = useState(false);
  const [viewportMode, setViewportMode] = useState<"pc" | "mobile">("pc");

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      try {
        if (window.self !== window.top) {
          setIsEmbedded(true);
          return;
        }
        const saved = sessionStorage.getItem(PREVIEW_STORAGE_KEY);
        if (saved === "mobile") {
          setViewportMode("mobile");
        }
      } catch {
        // Ignore storage/frame access errors
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  const toggleViewport = () => {
    setViewportMode((prev) => {
      const next = prev === "pc" ? "mobile" : "pc";
      try {
        sessionStorage.setItem(PREVIEW_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  if (isEmbedded) {
    return null;
  }

  return (
    <>
      {/* Simulador de vista Celular (390px reales mediante iframe) */}
      {viewportMode === "mobile" && (
        <div className="fixed inset-0 z-[90] bg-[#EFE9E4] flex flex-col items-center justify-center p-4 pb-20">
          <div className="w-[390px] max-w-full h-[800px] max-h-[calc(100vh-112px)] bg-white rounded-[32px] border-[6px] border-[#2C2A29] shadow-2xl overflow-hidden">
            <iframe
              key={pathname}
              src={pathname || "/diseno-1"}
              title="Vista previa en celular"
              className="w-full h-full border-0 block bg-white"
            />
          </div>
        </div>
      )}

      {/* Barra flotante inferior */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] max-w-[calc(100vw-24px)]">
        <nav
          aria-label="Selector de diseños"
          className="flex items-center gap-1.5 sm:gap-2.5 bg-charcoal/95 text-cream border border-gold/40 rounded-full px-3 py-2 backdrop-blur-sm overflow-x-auto whitespace-nowrap text-[10px] sm:text-xs [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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

          <span className="h-3.5 w-px bg-cream/20" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleViewport}
            aria-label={
              viewportMode === "pc"
                ? "Cambiar a vista celular"
                : "Cambiar a vista PC"
            }
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full uppercase tracking-[0.12em] transition-colors cursor-pointer ${
              viewportMode === "mobile"
                ? "bg-gold text-surface font-medium"
                : "text-cream/85 hover:text-cream"
            }`}
          >
            {viewportMode === "pc" ? (
              <>
                <Smartphone className="w-3.5 h-3.5" />
                <span>Celular</span>
              </>
            ) : (
              <>
                <Monitor className="w-3.5 h-3.5" />
                <span>PC</span>
              </>
            )}
          </button>
        </nav>
      </div>
    </>
  );
}
