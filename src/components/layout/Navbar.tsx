"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

const CATEGORIES = [
  { label: "Color de pelo", href: "/servicios?categoria=Color+de+pelo" },
  { label: "Alisados", href: "/servicios?categoria=Alisados" },
  { label: "Uñas", href: "/servicios?categoria=U%C3%B1as" },
  { label: "Pestañas", href: "/servicios?categoria=Pesta%C3%B1as" },
  { label: "Productos Boutique", href: "/servicios?categoria=Productos+Boutique" },
];

export function Navbar() {
  const { totalCount, openDrawer } = useCart();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-sm border-b border-hairline">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 h-20 flex items-center justify-between gap-6">
        {/* Brand */}
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-serif text-2xl sm:text-[26px] tracking-[0.14em] text-charcoal">
            AURA
          </span>
          <span className="text-[10px] uppercase tracking-[0.26em] text-charcoal-muted mt-0.5">
            Estética &amp; Bienestar
          </span>
        </Link>

        {/* Center Editorial Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-charcoal-muted">
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 py-2 text-charcoal hover:text-gold transition-colors cursor-pointer uppercase tracking-[0.18em]"
            >
              Tratamientos
              <ChevronDown className="w-3.5 h-3.5 stroke-[1.5]" />
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 top-full pt-1 w-56 z-50">
                <div className="bg-surface border border-hairline py-2">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.label}
                      href={cat.href}
                      onClick={() => setDropdownOpen(false)}
                      className="block px-5 py-2.5 text-xs normal-case tracking-wide text-charcoal hover:bg-rose-soft/50 transition-colors"
                    >
                      {cat.label}
                    </Link>
                  ))}
                  <div className="my-1 border-t border-hairline" />
                  <Link
                    href="/servicios"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-5 py-2 text-[11px] uppercase tracking-[0.16em] text-gold hover:bg-rose-soft/40 transition-colors"
                  >
                    Ver todos →
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#atelier"
            className="hover:text-charcoal transition-colors"
          >
            El Atelier
          </Link>
          <Link
            href="/#mas-vendidos"
            className="hover:text-charcoal transition-colors"
          >
            Más Vendidos
          </Link>
          <Link
            href="/admin/turnos"
            className="hover:text-gold transition-colors"
          >
            Panel Admin
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/servicios"
            className="hidden sm:inline-flex items-center px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] border border-hairline-strong bg-surface text-charcoal hover:border-gold rounded-full transition-colors"
          >
            Reservar Turno
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Abrir bolsa de reserva"
            className="relative inline-flex items-center gap-2 px-3.5 py-2.5 border border-hairline bg-surface hover:border-gold rounded-full text-xs text-charcoal transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
            <span className="hidden lg:inline tracking-wide">Mi Reserva</span>
            <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 text-[11px] rounded-full bg-rose-soft text-charcoal tabular-nums">
              {totalCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Abrir menú"
            className="md:hidden p-2 border border-hairline bg-surface text-charcoal cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-4 h-4 stroke-[1.5]" />
            ) : (
              <Menu className="w-4 h-4 stroke-[1.5]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-hairline bg-surface px-5 py-4 space-y-3 text-xs">
          <p className="uppercase tracking-[0.18em] text-gold">Tratamientos</p>
          <div className="grid grid-cols-2 gap-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 border border-hairline text-charcoal"
              >
                {cat.label}
              </Link>
            ))}
          </div>
          <div className="pt-2 border-t border-hairline flex flex-wrap gap-4 uppercase tracking-[0.16em] text-charcoal-muted">
            <Link href="/servicios" onClick={() => setMobileOpen(false)}>
              Catálogo Completo
            </Link>
            <Link href="/#atelier" onClick={() => setMobileOpen(false)}>
              El Atelier
            </Link>
            <Link href="/admin/turnos" onClick={() => setMobileOpen(false)}>
              Panel Admin
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
