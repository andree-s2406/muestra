"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { BOUTIQUE_PRODUCTS, TREATMENTS, formatPrice } from "@/data/mock-data";
import { Diseno1Navbar } from "@/components/diseno-1/Navbar";
import { Diseno1Footer } from "@/components/diseno-1/Footer";
import { DesignSwitcher } from "@/components/layout/DesignSwitcher";

const MONTHS_ES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

const UPCOMING_DAYS = [
  { id: "2026-12-16", dayName: "Hoy", dayNum: "16" },
  { id: "2026-12-17", dayName: "Jue", dayNum: "17" },
  { id: "2026-12-18", dayName: "Vie", dayNum: "18" },
  { id: "2026-12-19", dayName: "Sáb", dayNum: "19" },
  { id: "2026-12-22", dayName: "Mar", dayNum: "22" },
];

function getCalendarData(date: Date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const todayDate = date.getDate();
  const monthLabel = `${MONTHS_ES[month]} ${year}`;
  const firstDayOffset = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  return {
    monthLabel,
    todayDate,
    monthDays: Array.from({ length: daysInMonth }, (_, i) => i + 1),
    leadingBlanks: Array.from({ length: firstDayOffset }, (_, i) => i),
  };
}

export default function Diseno1Page() {
  const { addItem } = useCart();
  const [calendar, setCalendar] = useState<{
    monthLabel: string;
    todayDate: number | null;
    monthDays: number[];
    leadingBlanks: number[];
  }>(() => ({
    monthLabel: "Diciembre 2026",
    todayDate: null,
    monthDays: Array.from({ length: 31 }, (_, i) => i + 1),
    leadingBlanks: [0],
  }));

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      setCalendar(getCalendarData(new Date()));
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  const featuredServices = TREATMENTS.filter((t) => t.featured).slice(0, 3);
  const featuredProducts = BOUTIQUE_PRODUCTS.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F2] text-[#2C2A29] overflow-x-clip">
      <Diseno1Navbar />

      <main className="flex-1 overflow-x-clip pt-16 sm:pt-20">
        {/* Hero Mobile-First */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 pt-6 lg:pt-12 pb-10 lg:pb-14">
          <div className="flex flex-col lg:grid lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            {/* Columna Izquierda: Composición Fotográfica */}
            <div className="w-full lg:col-span-5 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[280px] sm:max-w-[360px] mx-auto lg:mx-0">
                <div className="w-[82%] max-w-[260px] sm:max-w-[340px] h-[300px] sm:h-[440px] mx-auto rounded-t-full border border-[#C5A059]/70 p-2 pb-0">
                  <div className="relative w-full h-full rounded-t-full overflow-hidden bg-[#EFE3DC]">
                    <Image
                      src="/images/portrait-aura.jpg"
                      alt="Retrato editorial de belleza en AURA"
                      fill
                      priority
                      sizes="(max-width: 1024px) 260px, 340px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                {/* Foto cuadrada superpuesta */}
                <div className="absolute -right-2 sm:-right-6 bottom-3 w-[100px] h-[100px] sm:w-[170px] sm:h-[170px] rounded-xl overflow-hidden border-4 border-[#FAF6F2] shadow-lg bg-[#FAF6F2]">
                  <Image
                    src="/images/service-nails.jpg"
                    alt="Detalle de manicura y cuidado"
                    fill
                    sizes="(max-width: 640px) 100px, 170px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Columna Derecha: Titular, CTA visible arriba del pliegue y Bloque Dorado */}
            <div className="w-full lg:col-span-7 space-y-6 lg:space-y-7">
              <div className="space-y-3 text-center lg:text-left">
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight font-normal text-[#2C2A29] uppercase">
                  Revela
                  <br />
                  Tu Esencia
                </h1>
                <p className="text-sm sm:text-base text-[#5C5552] max-w-lg mx-auto lg:mx-0 leading-relaxed">
                  Tratamientos de autor en Color, Alisados, Uñas y Pestañas.
                </p>
                <div className="pt-1">
                  <Link
                    href="/turnos"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#C5A059] text-[#2C2A29] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#b59049] transition-colors"
                  >
                    Reservar turno →
                  </Link>
                </div>
              </div>

              {/* Bloque Dorado de Turnos */}
              <div className="bg-gradient-to-br from-[#D8B673] to-[#C29B52] rounded-2xl p-5 sm:p-6 shadow-md max-w-[540px] mx-auto lg:mx-0 text-[#2C2A29]">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                  <div className="md:col-span-7 space-y-3">
                    <div>
                      <p className="text-base sm:text-lg font-medium text-[#2C2A29]">
                        Agenda tu turno hoy —
                      </p>
                      <p className="text-xs text-[#2C2A29]/85 mt-0.5">
                        Selecciona fecha preferida en nuestra agenda
                      </p>
                    </div>

                    {/* Tira fija de 5 días en móvil (no interactiva) + botón único */}
                    <div className="md:hidden space-y-3.5">
                      <div className="grid grid-cols-5 gap-2 pointer-events-none select-none">
                        {UPCOMING_DAYS.map((d, idx) => (
                          <div
                            key={d.id}
                            className={`rounded-xl py-2 text-center ${
                              idx === 0
                                ? "bg-[#2C2A29] text-white"
                                : "bg-[#FAF6F2] text-[#2C2A29]"
                            }`}
                          >
                            <span className="block text-[10px] uppercase tracking-wider opacity-80">
                              {d.dayName}
                            </span>
                            <span className="block text-sm font-semibold tabular-nums">
                              {d.dayNum}
                            </span>
                          </div>
                        ))}
                      </div>
                      <Link
                        href="/turnos"
                        className="inline-flex items-center justify-center w-full py-3 rounded-xl bg-[#2C2A29] text-[#FAF6F2] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#3d3a39] transition-colors"
                      >
                        Reservar turno →
                      </Link>
                    </div>
                  </div>

                  {/* Mini Calendario Informativo en escritorio (md+) */}
                  <div className="hidden md:block md:col-span-5 bg-[#FAF6F2] rounded-xl p-3.5 border border-[#EAE3DF] text-[10px] text-[#2C2A29] pointer-events-none select-none">
                    <div className="text-center font-medium pb-2 border-b border-[#C5A059]/30">
                      <span>{calendar.monthLabel}</span>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center text-[#5C5552] py-1.5">
                      <span>L</span>
                      <span>M</span>
                      <span>M</span>
                      <span>J</span>
                      <span>V</span>
                      <span>S</span>
                      <span>D</span>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center tabular-nums">
                      {calendar.leadingBlanks.map((blank) => (
                        <span key={`b-${blank}`} />
                      ))}
                      {calendar.monthDays.map((day) => (
                        <span
                          key={day}
                          className={`h-5 w-5 mx-auto flex items-center justify-center ${
                            day === calendar.todayDate
                              ? "bg-[#C5A059] text-[#FAF6F2] font-medium rounded-md"
                              : "text-[#5C5552]"
                          }`}
                        >
                          {day}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección 1 debajo del Hero — Los más elegidos */}
        <section className="bg-[#FAF6F2] border-t border-[#C5A059]/45 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 space-y-6 sm:space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#C5A059]/40 pb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
                  Selección del Estudio
                </p>
                <h2 className="font-serif text-3xl text-[#2C2A29]">
                  Los más elegidos
                </h2>
              </div>
              <Link
                href="/diseno-1/catalogo"
                className="text-xs uppercase tracking-[0.16em] text-[#2C2A29] border-b border-[#C5A059] pb-0.5 hover:text-[#7D4E4A] self-start sm:self-auto"
              >
                Ver todos los servicios →
              </Link>
            </div>

            <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth px-5 md:px-0 pb-4 -mx-5 md:mx-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {featuredServices.map((service) => (
                <article
                  key={service.id}
                  className="shrink-0 w-[82%] sm:w-[60%] md:w-auto snap-center md:snap-align-none flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3.5">
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#C5A059]/35 bg-[#EFE3DC]">
                      <Image
                        src={service.image}
                        alt={service.name}
                        fill
                        sizes="(max-width: 768px) 82vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#C5A059] tabular-nums">
                        {service.category} • {service.durationMinutes} min •{" "}
                        {formatPrice(service.price)}
                      </p>
                      <h3 className="font-serif text-2xl text-[#2C2A29]">
                        {service.name}
                      </h3>
                      <p className="text-xs text-[#5C5552] leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#C5A059]/30 flex items-center justify-between">
                    <span className="text-sm font-medium tabular-nums text-[#2C2A29]">
                      {formatPrice(service.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          kind: "service",
                          id: service.id,
                          name: service.name,
                          category: service.category,
                          price: service.price,
                          durationMinutes: service.durationMinutes,
                        })
                      }
                      className="inline-flex items-center py-2.5 px-4 min-h-[44px] text-xs uppercase tracking-[0.14em] text-[#2C2A29] border border-[#C5A059]/60 rounded-full hover:bg-[#C5A059]/15 transition-colors cursor-pointer"
                    >
                      Reservar ↗
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <p className="md:hidden text-right text-[11px] text-[#8C7678]">
              Desliza para ver más →
            </p>
          </div>
        </section>

        {/* Sección 2 — Boutique en Casa */}
        <section className="bg-[#F6EFEA]/55 py-12 sm:py-16 border-t border-[#C5A059]/45">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 space-y-6 sm:space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#C5A059]/40 pb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
                  Fórmulas Exclusivas
                </p>
                <h2 className="font-serif text-3xl text-[#2C2A29]">
                  Boutique en Casa
                </h2>
              </div>
              <Link
                href="/diseno-1/catalogo?categoria=boutique"
                className="text-xs uppercase tracking-[0.16em] text-[#2C2A29] border-b border-[#C5A059] pb-0.5 hover:text-[#7D4E4A] self-start sm:self-auto"
              >
                Ver tienda boutique →
              </Link>
            </div>

            <div className="flex md:grid md:grid-cols-4 gap-4 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth px-5 md:px-0 pb-4 -mx-5 md:mx-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {featuredProducts.map((product) => (
                <article
                  key={product.id}
                  className="shrink-0 w-[72%] sm:w-[50%] md:w-auto snap-center md:snap-align-none flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3.5">
                    <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#C5A059]/40 bg-[#EFE3DC]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 72vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#C5A059] tabular-nums">
                        {product.category} • {product.size}
                      </p>
                      <h3 className="font-serif text-xl text-[#2C2A29] leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-sm font-medium tabular-nums text-[#2C2A29]">
                        {formatPrice(product.price)}
                      </p>
                    </div>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          kind: "product",
                          id: product.id,
                          name: product.name,
                          category: product.category,
                          price: product.price,
                        })
                      }
                      className="inline-flex items-center py-2 px-0 min-h-[40px] text-xs tracking-wide text-[#2C2A29] border-b border-[#C5A059] hover:text-[#7D4E4A] transition-colors cursor-pointer"
                    >
                      + Añadir a reserva
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <p className="md:hidden text-right text-[11px] text-[#8C7678]">
              Desliza para ver más →
            </p>
          </div>
        </section>

        {/* Sección 3 — Ubicación Editorial */}
        <section className="bg-[#FAF6F2] py-12 sm:py-16 border-t border-[#C5A059]/45">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Columna Izquierda — Datos del Estudio */}
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
                  EL ESTUDIO • BUENOS AIRES
                </p>
                <h2 className="font-serif text-3xl text-[#2C2A29]">
                  Dónde encontrarnos
                </h2>
              </div>

              <div className="space-y-1.5 text-sm text-[#5C5552]">
                <p className="text-[#2C2A29] font-medium">
                  Av. Alvear 1420, Piso 2 • Recoleta
                </p>
                <p className="text-xs">Referencia: Timbre 2B</p>
              </div>

              <div className="space-y-1 text-xs text-[#5C5552] pt-3 border-t border-[#C5A059]/35">
                <p>Martes a Viernes 09:30–19:30 hs</p>
                <p>Sábados 09:30–18:00 hs</p>
                <p className="pt-1 text-[#2C2A29] tabular-nums">
                  +54 9 11 4892 1020
                </p>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-5">
                <a
                  href="https://maps.google.com/?q=Av.+Alvear+1420+Buenos+Aires"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs text-[#2C2A29] border-b border-[#C5A059] pb-0.5 hover:text-[#7D4E4A] transition-colors"
                >
                  Abrir en Google Maps ↗
                </a>
                <a
                  href="https://wa.me/5491148921020"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs text-[#2C2A29] border-b border-[#C5A059] pb-0.5 hover:text-[#7D4E4A] transition-colors"
                >
                  Consultar por WhatsApp ↗
                </a>
              </div>
            </div>

            {/* Columna Derecha — Mapa Interactivo Enmarcado */}
            <div className="lg:col-span-7">
              <div className="relative z-0 w-full h-[260px] lg:h-[320px] rounded-2xl overflow-hidden border border-[#C5A059]/40 bg-[#F6EFEA]">
                <iframe
                  title="Ubicación AURA Estética en Av. Alvear 1420"
                  src="https://maps.google.com/maps?q=Av.+Alvear+1420,+Buenos+Aires&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0 block"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Diseno1Footer />
      <DesignSwitcher />
    </div>
  );
}
