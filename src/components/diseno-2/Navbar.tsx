"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface Diseno2NavbarProps {
  darkHeroLogo?: boolean;
}

function NavbarContent({ darkHeroLogo = false }: Diseno2NavbarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { openDrawer, totalCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let rafId = requestAnimationFrame(() => {
      setIsScrolled(window.scrollY >= 80);
    });
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setIsScrolled(window.scrollY >= 80);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isCatalog = pathname === "/diseno-2/catalogo";
  const activeCat = searchParams.get("categoria")?.toLowerCase() ?? "";
  const isBoutiqueActive = isCatalog && activeCat === "boutique";
  const isServicesActive = isCatalog && activeCat !== "boutique";

  const logoColorClass = darkHeroLogo
    ? isScrolled
      ? "text-[#2C2A29]"
      : "text-[#FAF6F2]"
    : "text-[#7D4E4A]";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-transparent border-b border-[#C5A059]/45 pointer-events-none">
      <div className="h-full flex items-center justify-between px-6 sm:px-12 lg:px-16">
        {/* Espacio reservado a la izquierda para el logotipo */}
        <div
          id="navbar-logo-slot"
          className="pointer-events-auto flex items-center"
        >
          <Link
            href="/diseno-2"
            onClick={(e) => {
              if (pathname === "/diseno-2") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            aria-label="Ir al inicio de AURA"
            className={`font-serif font-medium text-2xl tracking-[0.14em] transition-colors duration-300 ${logoColorClass}`}
          >
            AURA
          </Link>
        </div>

        <nav className="flex flex-wrap items-center justify-end gap-3 sm:gap-4 text-xs sm:text-sm text-[#2C2A29]">
          <Link
            href="/diseno-2/catalogo"
            className={`pointer-events-auto transition-colors hover:text-[#C5A059] ${
              isServicesActive
                ? "text-[#7D4E4A] border-b border-[#C5A059] pb-0.5"
                : ""
            }`}
          >
            Servicios
          </Link>
          <span className="text-[#C5A059]">•</span>
          <Link
            href="/admin/turnos"
            className="pointer-events-auto hover:text-[#C5A059] transition-colors"
          >
            Agenda
          </Link>
          <span className="text-[#C5A059]">•</span>
          <Link
            href="/diseno-2/catalogo?categoria=boutique"
            className={`pointer-events-auto transition-colors hover:text-[#C5A059] ${
              isBoutiqueActive
                ? "text-[#7D4E4A] border-b border-[#C5A059] pb-0.5"
                : ""
            }`}
          >
            Boutique
          </Link>
          <span className="text-[#C5A059]">•</span>
          <Link
            href="/diseno-2#ubicacion"
            className="pointer-events-auto hover:text-[#C5A059] transition-colors"
          >
            Ubicación
          </Link>

          <Link
            href="/diseno-2/catalogo"
            className="pointer-events-auto hidden sm:inline-block ml-2 text-sm text-[#2C2A29] underline underline-offset-4 hover:text-[#C5A059] transition-colors"
          >
            Reservar ↗
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Abrir bolsa de reserva"
            className="pointer-events-auto inline-flex items-center gap-1.5 ml-1 text-[#2C2A29] hover:text-[#C5A059] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
            <span className="text-xs tabular-nums">({totalCount})</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

export function Diseno2Navbar({ darkHeroLogo = false }: Diseno2NavbarProps) {
  return (
    <Suspense
      fallback={
        <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-transparent border-b border-[#C5A059]/45 pointer-events-none" />
      }
    >
      <NavbarContent darkHeroLogo={darkHeroLogo} />
    </Suspense>
  );
}
