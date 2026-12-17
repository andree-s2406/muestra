"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export function Diseno1Footer() {
  const { openDrawer } = useCart();

  return (
    <footer className="bg-[#F6EFEA] border-t border-[#C5A059]/45 text-[#2C2A29]">
      {/* Bloque superior — 3 columnas equilibradas */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-14 py-14 grid grid-cols-1 md:grid-cols-3 gap-10 text-xs">
        {/* Columna 1 — Marca */}
        <div className="space-y-3">
          <p className="font-serif text-2xl tracking-[0.18em] text-[#2C2A29]">
            AURA <span className="text-[#C5A059]">•</span> ESTÉTICA
          </p>
          <p className="text-[#5C5552] leading-relaxed max-w-xs">
            Estudio boutique de alta estética, coloración de autor y rituales de
            bienestar con cita previa.
          </p>
        </div>

        {/* Columna 2 — Ubicación & Horarios */}
        <div className="space-y-2.5">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A059]">
            UBICACIÓN &amp; HORARIOS
          </p>
          <p className="text-[#2C2A29] font-medium">
            Av. Alvear 1420, Piso 2 • Recoleta, Buenos Aires
          </p>
          <p className="text-[#5C5552]">Referencia: Timbre 2B</p>
          <p className="text-[#5C5552]">
            Mar a Vie 09:30–19:30 • Sáb 09:30–18:00
          </p>
          <p className="text-[#2C2A29] tabular-nums">+54 9 11 4892 1020</p>

          <div className="pt-2">
            <a
              href="https://maps.google.com/?q=Av.+Alvear+1420+Buenos+Aires"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#2C2A29] border-b border-[#C5A059] pb-0.5 hover:text-[#7D4E4A] transition-colors"
            >
              Cómo llegar ↗
            </a>
          </div>
        </div>

        {/* Columna 3 — Navegación & Redes */}
        <div className="space-y-3">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A059]">
            EXPLORAR
          </p>
          <ul className="space-y-2 text-[#5C5552]">
            <li>
              <Link
                href="/diseno-1/catalogo"
                className="hover:text-[#2C2A29] transition-colors"
              >
                Carta de Servicios
              </Link>
            </li>
            <li>
              <Link
                href="/diseno-1/catalogo?categoria=boutique"
                className="hover:text-[#2C2A29] transition-colors"
              >
                Boutique en Casa
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={openDrawer}
                className="hover:text-[#2C2A29] transition-colors cursor-pointer"
              >
                Mi Reserva
              </button>
            </li>
            <li>
              <Link
                href="/admin/turnos"
                className="hover:text-[#2C2A29] transition-colors"
              >
                Acceso Especialistas
              </Link>
            </li>
          </ul>

          <p className="pt-2 text-[#5C5552]">
            @aura.estetica —{" "}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2C2A29]"
            >
              Instagram
            </a>{" "}
            /{" "}
            <a
              href="https://wa.me/5491148921020"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2C2A29]"
            >
              WhatsApp
            </a>
          </p>
        </div>
      </div>

      {/* Franja inferior de derechos */}
      <div className="border-t border-[#C5A059]/30 py-5">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-14 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#5C5552]">
          <p>© 2026 AURA • ESTÉTICA. Todos los derechos reservados.</p>
          <p>Políticas de cancelación • Turnos privados</p>
        </div>
      </div>
    </footer>
  );
}
