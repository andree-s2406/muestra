"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

function Diseno1NavbarContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { totalCount, openDrawer } = useCart();

  const isCatalog = pathname === "/diseno-1/catalogo";
  const activeCat = searchParams.get("categoria")?.toLowerCase() ?? "";
  const isBoutique = isCatalog && activeCat === "boutique";
  const isServices = isCatalog && activeCat !== "boutique";

  return (
    <header className="sticky top-0 z-50 h-20 bg-[#FAF6F2]/95 backdrop-blur-xs border-b border-[#C5A059]/45">
      <div className="max-w-7xl mx-auto h-full px-6 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
        {/* Izquierda: enlaces limpios con puntos dorados */}
        <nav className="hidden md:flex items-center gap-3.5 text-xs tracking-wide text-[#5C5552]">
          <Link
            href="/diseno-1/catalogo"
            className={`hover:text-[#2C2A29] transition-colors ${
              isServices
                ? "text-[#2C2A29] border-b border-[#C5A059] pb-0.5 font-medium"
                : ""
            }`}
          >
            Servicios
          </Link>
          <span className="text-[#C5A059]">•</span>
          <Link
            href="/admin/turnos"
            className="hover:text-[#2C2A29] transition-colors"
          >
            Turnos
          </Link>
          <span className="text-[#C5A059]">•</span>
          <Link
            href="/diseno-1/catalogo?categoria=boutique"
            className={`hover:text-[#2C2A29] transition-colors ${
              isBoutique
                ? "text-[#2C2A29] border-b border-[#C5A059] pb-0.5 font-medium"
                : ""
            }`}
          >
            Boutique
          </Link>
        </nav>

        {/* Centro: marca protagonista */}
        <Link
          href="/diseno-1"
          className="font-serif text-xl sm:text-2xl tracking-[0.18em] text-[#2C2A29] whitespace-nowrap"
        >
          AURA <span className="text-[#C5A059]">•</span> ESTÉTICA
        </Link>

        {/* Derecha: únicamente Mi Reserva */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Abrir bolsa de reserva"
            className="inline-flex items-center gap-1.5 text-xs text-[#2C2A29] hover:text-[#C5A059] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
            <span className="hidden sm:inline">Mi Reserva</span>
            <span className="tabular-nums">({totalCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export function Diseno1Navbar() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-50 h-20 bg-[#FAF6F2]/95 border-b border-[#C5A059]/45" />
      }
    >
      <Diseno1NavbarContent />
    </Suspense>
  );
}
