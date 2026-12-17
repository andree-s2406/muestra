"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

function Diseno3NavbarContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { totalCount, openDrawer } = useCart();

  const isCatalog = pathname === "/diseno-3/catalogo";
  const activeCat = searchParams.get("categoria")?.toLowerCase() ?? "";
  const isBoutique = isCatalog && activeCat === "boutique";
  const isServices = isCatalog && activeCat !== "boutique";

  return (
    <header className="sticky top-0 z-50 h-20 bg-[#FFFFFF]/95 backdrop-blur-xs border-b border-[#D4A3A0]/50">
      <div className="max-w-7xl mx-auto h-full px-6 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
        {/* Izquierda */}
        <nav className="hidden md:flex items-center gap-3 text-xs tracking-wide text-[#2F2223]/75">
          <Link
            href="/diseno-3/catalogo"
            className={`hover:text-[#2F2223] transition-colors ${
              isServices
                ? "text-[#2F2223] border-b border-[#D4A3A0] pb-0.5 font-medium"
                : ""
            }`}
          >
            Carta de Servicios
          </Link>
          <span className="text-[#D4A3A0]">•</span>
          <Link
            href="/diseno-3/catalogo?categoria=boutique"
            className={`hover:text-[#2F2223] transition-colors ${
              isBoutique
                ? "text-[#2F2223] border-b border-[#D4A3A0] pb-0.5 font-medium"
                : ""
            }`}
          >
            Boutique
          </Link>
        </nav>

        {/* Centro */}
        <Link
          href="/diseno-3"
          className="font-serif text-2xl tracking-[0.22em] font-light text-[#2F2223]"
        >
          AURA
        </Link>

        {/* Derecha */}
        <div className="flex items-center gap-3 text-xs text-[#2F2223]/75">
          <Link
            href="/diseno-3#espacio"
            className="hidden sm:inline hover:text-[#2F2223] transition-colors"
          >
            El Espacio
          </Link>
          <span className="hidden sm:inline text-[#D4A3A0]">•</span>
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Abrir bolsa de reserva"
            className="inline-flex items-center gap-1.5 text-[#2F2223] hover:text-[#D4A3A0] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.35]" />
            <span className="hidden sm:inline">Mi Reserva</span>
            <span className="tabular-nums">({totalCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export function Diseno3Navbar() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-50 h-20 bg-[#FFFFFF]/95 border-b border-[#D4A3A0]/50" />
      }
    >
      <Diseno3NavbarContent />
    </Suspense>
  );
}
