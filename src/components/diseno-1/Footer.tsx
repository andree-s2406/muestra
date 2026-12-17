"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export function Diseno1Footer() {
  const { openDrawer } = useCart();

  return (
    <footer className="bg-[#F6EFEA] border-t border-[#C5A059]/45 text-[#2C2A29]">
      <div className="max-w-6xl mx-auto px-5 md:px-10 py-10 md:py-14">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-6 md:gap-10 items-start">
          {/* Columna 1 — Marca */}
          <div className="col-span-2 md:col-span-4">
            <p className="font-serif text-xl md:text-2xl tracking-[0.18em] text-[#2C2A29]">
              AURA <span className="text-[#C5A059]">•</span> ESTÉTICA
            </p>

            <div className="hidden md:block mt-4">
              <div className="flex flex-wrap gap-5 text-sm">
                <a
                  href="https://maps.google.com/?q=Av.+Alvear+1420+Buenos+Aires"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#2C2A29] underline decoration-[#C5A059]/60 underline-offset-4 hover:decoration-[#C5A059] hover:text-[#7D4E4A] transition-colors"
                >
                  Cómo llegar ↗
                </a>
                <a
                  href="https://wa.me/5491148921020"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#2C2A29] underline decoration-[#C5A059]/60 underline-offset-4 hover:decoration-[#C5A059] hover:text-[#7D4E4A] transition-colors"
                >
                  Instagram / WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Columna 2 — Ubicación & Horarios */}
          <div className="col-span-1 md:col-span-4 space-y-2">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A059]">
              UBICACIÓN &amp; HORARIOS
            </p>
            <p className="text-sm text-[#2C2A29] font-medium leading-snug">
              Av. Alvear 1420, Piso 2 • Recoleta
            </p>
            <p className="text-xs sm:text-sm text-[#5C5552] leading-snug">
              Mar–Vie 09:30–19:30 / Sáb 09:30–18:00
            </p>
            <a
              href="tel:+5491148921020"
              className="inline-flex items-center min-h-[40px] md:min-h-0 text-sm text-[#2C2A29] tabular-nums hover:text-[#7D4E4A] transition-colors"
            >
              +54 9 11 4892 1020
            </a>
          </div>

          {/* Columna 3 — Explorar */}
          <div className="col-span-1 md:col-span-4 md:justify-self-end space-y-2">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A059]">
              EXPLORAR
            </p>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/diseno-1/catalogo"
                  className="text-sm min-h-[40px] md:min-h-0 flex items-center text-[#5C5552] hover:text-[#2C2A29] transition-colors"
                >
                  Carta de Servicios
                </Link>
              </li>
              <li>
                <Link
                  href="/diseno-1/catalogo?categoria=boutique"
                  className="text-sm min-h-[40px] md:min-h-0 flex items-center text-[#5C5552] hover:text-[#2C2A29] transition-colors"
                >
                  Boutique en Casa
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openDrawer}
                  className="text-sm min-h-[40px] md:min-h-0 flex items-center text-[#5C5552] hover:text-[#2C2A29] transition-colors cursor-pointer text-left"
                >
                  Mi Reserva
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Fila de enlaces en móvil */}
        <div className="md:hidden grid grid-cols-2 gap-4 mt-6">
          <div>
            <a
              href="https://maps.google.com/?q=Av.+Alvear+1420+Buenos+Aires"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 inline-flex items-center text-sm font-medium text-[#2C2A29] underline decoration-[#C5A059]/60 underline-offset-4 hover:decoration-[#C5A059] hover:text-[#7D4E4A] transition-colors"
            >
              Cómo llegar ↗
            </a>
          </div>
          <div>
            <a
              href="https://wa.me/5491148921020"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 inline-flex items-center text-sm font-medium text-[#2C2A29] underline decoration-[#C5A059]/60 underline-offset-4 hover:decoration-[#C5A059] hover:text-[#7D4E4A] transition-colors"
            >
              Instagram / WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Cierre inferior */}
      <div className="border-t border-[#C5A059]/30">
        <div className="max-w-6xl mx-auto px-5 md:px-10 py-4 pb-20 md:pb-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-[#5C5552] text-center sm:text-left">
          <p>© 2026 AURA • ESTÉTICA. Todos los derechos reservados.</p>
          <p>Políticas de cancelación • Turnos privados</p>
        </div>
      </div>
    </footer>
  );
}
