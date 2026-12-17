"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Menu, ShoppingBag, User, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

interface Diseno2NavbarProps {
  darkHeroLogo?: boolean;
}

function NavbarContent({ darkHeroLogo = false }: Diseno2NavbarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { openDrawer, totalCount } = useCart();
  const { user } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
  const isCuenta = pathname?.startsWith("/cuenta");
  const activeCat = searchParams.get("categoria")?.toLowerCase() ?? "";
  const isBoutiqueActive = isCatalog && activeCat === "boutique";
  const isServicesActive = isCatalog && activeCat !== "boutique";
  const accountHref = user ? "/cuenta" : "/cuenta/ingresar";
  const accountLabel = user ? "Mi Cuenta" : "Iniciar sesión";

  const logoColorClass = darkHeroLogo
    ? isScrolled
      ? "text-[#2C2A29]"
      : "text-[#FAF6F2]"
    : "text-[#7D4E4A]";

  const mobileBarBg = isScrolled
    ? "bg-[#FAF6F2] text-[#2C2A29]"
    : "bg-[#7D5A55] text-[#FAF6F2]";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b border-[#C5A059]/30 transition-colors duration-300 ${mobileBarBg} md:bg-transparent md:border-[#C5A059]/45 md:pointer-events-none`}
    >
      <div className="h-16 md:h-20 flex items-center justify-between px-4 sm:px-12 lg:px-16">
        {/* Izquierda: hamburguesa en móvil, logo AURA en escritorio */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            className="md:hidden p-2 -ml-2 pointer-events-auto cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 stroke-[1.5]" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.5]" />
            )}
          </button>

          <div
            id="navbar-logo-slot"
            className="hidden md:flex pointer-events-auto items-center"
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
        </div>

        {/* Centro en móvil: AURA */}
        <Link
          href="/diseno-2"
          onClick={() => setMobileMenuOpen(false)}
          className="md:hidden font-serif font-medium text-xl tracking-[0.18em]"
        >
          AURA
        </Link>

        {/* Derecha: enlaces en escritorio + bolsa */}
        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-4 text-sm text-[#2C2A29]">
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
          </nav>

          <Link
            href={accountHref}
            aria-label={accountLabel}
            className={`pointer-events-auto hidden md:inline-flex items-center gap-1.5 text-xs lg:text-sm transition-colors hover:text-[#C5A059] ${
              isCuenta
                ? "text-[#7D4E4A] border-b border-[#C5A059] pb-0.5"
                : "text-[#2C2A29]"
            }`}
          >
            <User className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>{accountLabel}</span>
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Abrir bolsa de reserva"
            className="pointer-events-auto inline-flex items-center gap-1.5 md:text-[#2C2A29] hover:text-[#C5A059] transition-colors cursor-pointer py-1"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
            <span className="text-xs tabular-nums">({totalCount})</span>
          </button>
        </div>
      </div>

      {/* Menú desplegable móvil */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil Diseño 2"
          className="md:hidden border-t border-[#C5A059]/30 bg-[#FAF6F2] text-[#2C2A29] px-5 py-4 flex flex-col gap-3 text-sm"
        >
          <Link
            href="/diseno-2/catalogo"
            onClick={() => setMobileMenuOpen(false)}
            className="py-1.5 border-b border-[#C5A059]/20"
          >
            Servicios
          </Link>
          <Link
            href="/diseno-2/catalogo?categoria=boutique"
            onClick={() => setMobileMenuOpen(false)}
            className="py-1.5 border-b border-[#C5A059]/20"
          >
            Boutique
          </Link>
          <Link
            href="/diseno-2#ubicacion"
            onClick={() => setMobileMenuOpen(false)}
            className="py-1.5 border-b border-[#C5A059]/20"
          >
            Ubicación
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

export function Diseno2Navbar({ darkHeroLogo = false }: Diseno2NavbarProps) {
  return (
    <Suspense
      fallback={
        <header className="fixed top-0 left-0 right-0 z-50 h-16 md:h-20 bg-[#7D5A55] md:bg-transparent border-b border-[#C5A059]/30 md:pointer-events-none" />
      }
    >
      <NavbarContent darkHeroLogo={darkHeroLogo} />
    </Suspense>
  );
}
