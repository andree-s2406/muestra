"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Menu, ShoppingBag, User, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

function Diseno3NavbarContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { totalCount, openDrawer } = useCart();
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isCatalog = pathname === "/diseno-3/catalogo";
  const activeCat = searchParams.get("categoria")?.toLowerCase() ?? "";
  const isBoutique = isCatalog && activeCat === "boutique";
  const isServices = isCatalog && activeCat !== "boutique";
  const accountHref = user ? "/cuenta" : "/cuenta/ingresar";
  const accountLabel = user ? "Mi Cuenta" : "Iniciar sesión";

  return (
    <header className="sticky top-0 z-50 bg-[#FFFFFF]/95 backdrop-blur-xs border-b border-[#D4A3A0]/50">
      <div className="max-w-7xl mx-auto h-16 md:h-20 px-4 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
        {/* Izquierda: hamburguesa en móvil, enlaces en escritorio */}
        <div className="w-16 md:w-auto flex items-center justify-start">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            className="md:hidden p-2 -ml-2 text-[#2F2223] hover:text-[#D4A3A0] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 stroke-[1.35]" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.35]" />
            )}
          </button>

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
        </div>

        {/* Centro */}
        <Link
          href="/diseno-3"
          onClick={() => setMobileMenuOpen(false)}
          className="font-serif text-xl sm:text-2xl tracking-[0.22em] font-light text-[#2F2223]"
        >
          AURA
        </Link>

        {/* Derecha */}
        <div className="w-16 md:w-auto flex items-center justify-end gap-3 text-xs text-[#2F2223]/75">
          <Link
            href="/diseno-3#espacio"
            className="hidden sm:inline hover:text-[#2F2223] transition-colors"
          >
            El Espacio
          </Link>
          <span className="hidden sm:inline text-[#D4A3A0]">•</span>
          <Link
            href={accountHref}
            aria-label={accountLabel}
            className="hidden md:inline-flex items-center gap-1 hover:text-[#2F2223] transition-colors"
          >
            <User className="w-3.5 h-3.5 stroke-[1.35]" />
            <span>{accountLabel}</span>
          </Link>
          <span className="hidden md:inline text-[#D4A3A0]">•</span>
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Abrir bolsa de reserva"
            className="inline-flex items-center gap-1.5 text-[#2F2223] hover:text-[#D4A3A0] transition-colors cursor-pointer py-1"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.35]" />
            <span className="hidden sm:inline">Mi Reserva</span>
            <span className="tabular-nums">({totalCount})</span>
          </button>
        </div>
      </div>

      {/* Menú desplegable móvil */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil Diseño 3"
          className="md:hidden border-t border-[#D4A3A0]/40 bg-[#FFFFFF] px-5 py-4 flex flex-col gap-3 text-sm text-[#2F2223]"
        >
          <Link
            href="/diseno-3/catalogo"
            onClick={() => setMobileMenuOpen(false)}
            className="py-1.5 border-b border-[#D4A3A0]/30"
          >
            Servicios
          </Link>
          <Link
            href="/diseno-3/catalogo?categoria=boutique"
            onClick={() => setMobileMenuOpen(false)}
            className="py-1.5 border-b border-[#D4A3A0]/30"
          >
            Boutique
          </Link>
          <Link
            href="/diseno-3#espacio"
            onClick={() => setMobileMenuOpen(false)}
            className="py-1.5 border-b border-[#D4A3A0]/30"
          >
            Ubicación
          </Link>
          <Link
            href={accountHref}
            onClick={() => setMobileMenuOpen(false)}
            className="py-1.5 inline-flex items-center gap-2 text-[#2F2223]"
          >
            <User className="w-4 h-4 stroke-[1.35]" />
            <span>{accountLabel}</span>
          </Link>
        </nav>
      )}
    </header>
  );
}

export function Diseno3Navbar() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-50 h-16 md:h-20 bg-[#FFFFFF]/95 border-b border-[#D4A3A0]/50" />
      }
    >
      <Diseno3NavbarContent />
    </Suspense>
  );
}
