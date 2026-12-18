"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Menu, ShoppingBag, User, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

function Diseno1NavbarContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { totalCount, openDrawer } = useCart();
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isCatalog = pathname === "/diseno-1/catalogo";
  const isTurnos = pathname === "/turnos";
  const isCuenta = pathname?.startsWith("/cuenta");
  const activeCat = searchParams.get("categoria")?.toLowerCase() ?? "";
  const isBoutique = isCatalog && activeCat === "boutique";
  const isServices = isCatalog && activeCat !== "boutique";
  const accountHref = user ? "/cuenta" : "/cuenta/ingresar";
  const accountLabel = user ? "Mi Cuenta" : "Iniciar sesión";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAF6F2]/95 backdrop-blur-sm border-b border-[#C5A059]/30">
      <div className="max-w-7xl mx-auto h-16 sm:h-20 px-4 sm:px-8 lg:px-14 flex items-center justify-between gap-2">
        {/* Izquierda: hamburguesa en móvil, enlaces en escritorio */}
        <div className="w-16 md:w-auto flex items-center justify-start">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            className="md:hidden p-2 -ml-2 text-[#2C2A29] hover:text-[#C5A059] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 stroke-[1.5]" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.5]" />
            )}
          </button>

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
              href="/turnos?tema=diseno-1"
              className={`hover:text-[#2C2A29] transition-colors ${
                isTurnos
                  ? "text-[#2C2A29] border-b border-[#C5A059] pb-0.5 font-medium"
                  : ""
              }`}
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
        </div>

        {/* Centro: marca protagonista */}
        <Link
          href="/diseno-1"
          className="font-serif text-base sm:text-2xl tracking-[0.12em] sm:tracking-[0.18em] text-[#2C2A29] whitespace-nowrap text-center"
        >
          AURA <span className="text-[#C5A059]">•</span> ESTÉTICA
        </Link>

        {/* Derecha: Mi Cuenta + bolsa de reserva */}
        <div className="w-20 md:w-auto flex items-center justify-end gap-3.5">
          <Link
            href={accountHref}
            aria-label={accountLabel}
            className={`hidden md:inline-flex items-center gap-1.5 text-xs transition-colors ${
              isCuenta
                ? "text-[#2C2A29] border-b border-[#C5A059] pb-0.5 font-medium"
                : "text-[#5C5552] hover:text-[#2C2A29]"
            }`}
          >
            <User className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>{accountLabel}</span>
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Abrir bolsa de reserva"
            className="inline-flex items-center gap-1.5 text-xs text-[#2C2A29] hover:text-[#C5A059] transition-colors cursor-pointer py-1.5"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
            <span className="hidden sm:inline">Mi Reserva</span>
            <span className="tabular-nums">({totalCount})</span>
          </button>
        </div>
      </div>

      {/* Menú desplegable vertical en móvil */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden border-t border-[#C5A059]/30 bg-[#FAF6F2] px-5 py-4 flex flex-col gap-3 text-sm text-[#2C2A29]"
        >
          <Link
            href="/diseno-1/catalogo"
            onClick={() => setMobileMenuOpen(false)}
            className="py-1.5 border-b border-[#C5A059]/20"
          >
            Servicios
          </Link>
          <Link
            href="/turnos?tema=diseno-1"
            onClick={() => setMobileMenuOpen(false)}
            className="py-1.5 border-b border-[#C5A059]/20"
          >
            Turnos
          </Link>
          <Link
            href="/diseno-1/catalogo?categoria=boutique"
            onClick={() => setMobileMenuOpen(false)}
            className="py-1.5 border-b border-[#C5A059]/20"
          >
            Boutique
          </Link>
          <Link
            href={accountHref}
            onClick={() => setMobileMenuOpen(false)}
            className="py-1.5 inline-flex items-center gap-2 text-[#2C2A29]"
          >
            <User className="w-4 h-4 stroke-[1.5]" />
            <span>{accountLabel}</span>
          </Link>
        </nav>
      )}
    </header>
  );
}

export function Diseno1Navbar() {
  return (
    <Suspense
      fallback={
        <header className="fixed top-0 left-0 right-0 z-50 h-16 sm:h-20 bg-[#FAF6F2]/95 backdrop-blur-sm border-b border-[#C5A059]/30" />
      }
    >
      <Diseno1NavbarContent />
    </Suspense>
  );
}
