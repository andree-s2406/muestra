"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Diseno3Navbar } from "@/components/diseno-3/Navbar";
import { Diseno3Footer } from "@/components/diseno-3/Footer";
import { DesignSwitcher } from "@/components/layout/DesignSwitcher";
import { useCart } from "@/context/CartContext";
import { TREATMENTS, formatPrice } from "@/data/mock-data";

const CURATED_RITUALS = [
  {
    num: "01",
    id: "tr-01",
    title: "Balayage Couture & Gloss",
    category: "Color de pelo",
    duration: "150 min",
    durationMinutes: 150,
    price: 95000,
    shortDesc: "Iluminación a mano alzada y baño de brillo ácido.",
    image: "/images/service-hair.jpg",
  },
  {
    num: "02",
    id: "tr-02",
    title: "Alisado Orgánico de Seda",
    category: "Alisados",
    duration: "120 min",
    durationMinutes: 120,
    price: 78000,
    shortDesc: "Control del frizz y textura espejo sin formol.",
    image: "/images/service-alisado.jpg",
  },
  {
    num: "03",
    id: "tr-03",
    title: "Manicura Rusa & Kapping Nude",
    category: "Uñas",
    duration: "60 min",
    durationMinutes: 60,
    price: 32000,
    shortDesc: "Cutícula en seco y nivelación estructural fina.",
    image: "/images/service-nails.jpg",
  },
];

export default function Diseno3Page() {
  const { addItem } = useCart();
  const [activeRitual, setActiveRitual] = useState(CURATED_RITUALS[0]);

  const handleBookActive = () => {
    const found =
      TREATMENTS.find((t) => t.id === activeRitual.id) ?? TREATMENTS[0];
    addItem({
      kind: "service",
      id: found.id,
      name: found.name,
      category: found.category,
      price: found.price,
      durationMinutes: found.durationMinutes,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#2F2223]">
      <Diseno3Navbar />

      <main className="flex-1">
        {/* Hero Tipográfico sobre Blanco Puro */}
        <section className="w-full px-6 sm:px-8 lg:px-14 pt-8 md:pt-12 pb-6 md:pb-8 space-y-4">
          <div className="space-y-2.5">
            <h1 className="font-serif text-4xl lg:text-6xl tracking-tight text-[#2F2223] font-normal">
              ALTA ESTÉTICA &amp; CUIDADO
            </h1>
            <p className="text-sm sm:text-base text-[#2F2223]/65">
              Atelier de autor en color, alisados orgánicos, manicura y mirada.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-1">
            <Link
              href="/turnos"
              className="inline-flex items-center px-5 py-2.5 bg-[#2F2223] text-[#FFFFFF] text-xs uppercase tracking-[0.14em] hover:bg-[#D4A3A0] hover:text-[#2F2223] transition-colors"
            >
              Reservar Turno ↗
            </Link>
            <Link
              href="/diseno-3/catalogo"
              className="text-xs uppercase tracking-[0.14em] text-[#2F2223] border-b border-[#D4A3A0] pb-0.5 hover:border-[#2F2223] transition-colors"
            >
              Ver Servicios
            </Link>
          </div>
        </section>

        {/* Franja Fotográfica Panorámica Full-Bleed */}
        <section className="w-full h-[260px] sm:h-[340px] lg:h-[400px] relative overflow-hidden border-y border-[#D4A3A0]/50 bg-[#F7E7E6]">
          <Image
            src="/images/hero-salon.jpg"
            alt="Salón AURA en tonos rosa empolvado y piedra natural"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </section>

        {/* Menú Interactivo Dividido — Móvil (2 columnas compactas) */}
        <section className="lg:hidden border-b border-[#D4A3A0]/50 bg-[#FFFFFF] px-4 py-8 space-y-5">
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#D4A3A0]">
              SELECCIÓN DEL ATELIER
            </p>
            <h2 className="font-serif text-2xl text-[#2F2223] font-normal">
              Servicios Destacados
            </h2>
          </div>

          <div className="grid grid-cols-12 gap-3 items-stretch">
            {/* Izquierda: lista compacta 01, 02, 03 */}
            <div className="col-span-6 border-y border-[#D4A3A0]/45 divide-y divide-[#D4A3A0]/45 flex flex-col justify-between">
              {CURATED_RITUALS.map((ritual) => {
                const isActive = activeRitual.id === ritual.id;
                return (
                  <button
                    key={ritual.id}
                    type="button"
                    onClick={() => setActiveRitual(ritual)}
                    className={`w-full flex-1 py-2.5 px-2 text-left transition-colors cursor-pointer flex flex-col justify-center ${
                      isActive
                        ? "bg-[#F7E7E6]/70 border-l-2 border-[#D4A3A0]"
                        : "hover:bg-[#F7E7E6]/25"
                    }`}
                  >
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-serif text-xs text-[#D4A3A0] tabular-nums shrink-0">
                        {ritual.num}
                      </span>
                      <span className="font-serif text-sm leading-tight text-[#2F2223] line-clamp-2">
                        {ritual.title}
                      </span>
                    </div>
                    <p className="text-[10px] text-[#2F2223]/65 mt-1 tabular-nums pl-5">
                      {ritual.duration} • {formatPrice(ritual.price)}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Derecha: foto compacta + descripción breve + Reservar */}
            <div className="col-span-6 bg-[#F7E7E6] p-2.5 flex flex-col justify-between border border-[#D4A3A0]/35">
              <div>
                <div className="w-full aspect-[4/3] relative overflow-hidden mb-2.5 bg-[#EFE3DC]">
                  <Image
                    src={activeRitual.image}
                    alt={activeRitual.title}
                    fill
                    sizes="45vw"
                    className="object-cover"
                  />
                </div>
                <p className="text-[11px] leading-snug text-[#2F2223]/80 line-clamp-2">
                  {activeRitual.shortDesc}
                </p>
              </div>

              <button
                type="button"
                onClick={handleBookActive}
                className="mt-3 self-start border-b border-[#2F2223] pb-0.5 text-[11px] font-medium text-[#2F2223] cursor-pointer"
              >
                Reservar este servicio ↗
              </button>
            </div>
          </div>

          <div>
            <Link
              href="/diseno-3/catalogo"
              className="inline-block text-xs text-[#2F2223] border-b border-[#D4A3A0] pb-0.5"
            >
              Ver carta completa de servicios →
            </Link>
          </div>
        </section>

        {/* Menú Interactivo Dividido — Escritorio (intacto) */}
        <section className="hidden lg:grid lg:grid-cols-12 border-b border-[#D4A3A0]/50">
          {/* Izquierda: Lista Interactiva */}
          <div className="lg:col-span-7 bg-[#FFFFFF] py-10 md:py-14 px-6 sm:px-8 lg:px-14 flex flex-col justify-center">
            <div className="space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4A3A0]">
                SELECCIÓN DEL ATELIER
              </p>
              <h2 className="font-serif text-3xl text-[#2F2223] font-normal">
                Servicios Destacados
              </h2>
            </div>

            <div className="mt-5 md:mt-8 border-y border-[#D4A3A0]/45 divide-y divide-[#D4A3A0]/45">
              {CURATED_RITUALS.map((ritual) => {
                const isActive = activeRitual.id === ritual.id;
                return (
                  <button
                    key={ritual.id}
                    type="button"
                    onMouseEnter={() => setActiveRitual(ritual)}
                    onClick={() => setActiveRitual(ritual)}
                    className={`w-full py-3.5 md:py-5 px-2 flex flex-wrap items-center justify-between gap-2 md:gap-4 text-left transition-colors cursor-pointer ${
                      isActive ? "bg-[#F7E7E6]/35" : "hover:bg-[#F7E7E6]/20"
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-serif text-xl text-[#D4A3A0] tabular-nums">
                        {ritual.num}
                      </span>
                      <span className="text-[#D4A3A0]">—</span>
                      <span className="font-serif text-xl sm:text-2xl text-[#2F2223]">
                        {ritual.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-5 text-xs text-[#2F2223]/65 tabular-nums ml-auto">
                      <span>{ritual.duration}</span>
                      <span>—</span>
                      <span className="text-[#2F2223] font-medium">
                        {formatPrice(ritual.price)}
                      </span>
                      <span className="text-[#2F2223] hidden sm:inline">
                        Ver servicio ↗
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <Link
                href="/diseno-3/catalogo"
                className="inline-block text-sm text-[#2F2223] border-b border-[#D4A3A0] pb-0.5 hover:border-[#2F2223] transition-colors"
              >
                Ver carta completa de servicios →
              </Link>
            </div>
          </div>

          {/* Derecha: Panel de Vista Previa en #F7E7E6 */}
          <div className="lg:col-span-5 bg-[#F7E7E6] py-14 px-6 sm:px-8 lg:px-12 flex flex-col justify-center items-start border-t lg:border-t-0 lg:border-l border-[#D4A3A0]/50">
            <div className="w-full aspect-[4/3] relative overflow-hidden mb-5 bg-[#EFE3DC]">
              <Image
                src={activeRitual.image}
                alt={activeRitual.title}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <p className="text-xs text-[#2F2223]/65 mb-1.5">
              Servicio Destacado • {activeRitual.title}
            </p>
            <p className="text-sm text-[#2F2223]/80 leading-relaxed mb-4 line-clamp-2">
              {activeRitual.shortDesc}
            </p>
            <button
              type="button"
              onClick={handleBookActive}
              className="border-b border-[#2F2223] pb-0.5 text-sm font-medium text-[#2F2223] hover:text-[#D4A3A0] hover:border-[#D4A3A0] transition-colors cursor-pointer"
            >
              Reservar este servicio ↗
            </button>
          </div>
        </section>
      </main>

      <Diseno3Footer />
      <DesignSwitcher />
    </div>
  );
}
