"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { BOUTIQUE_PRODUCTS, TREATMENTS, formatPrice } from "@/data/mock-data";
import { Diseno2Navbar } from "@/components/diseno-2/Navbar";
import { Diseno2Footer } from "@/components/diseno-2/Footer";
import { DesignSwitcher } from "@/components/layout/DesignSwitcher";

const HERO_RITUALS = [
  {
    num: "01",
    treatmentId: "tr-01",
    title: "COLOR COUTURE & GLOSS",
    meta: "120 min • $95.000",
    desc: "Balayage a mano alzada y baño de brillo ácido personalizado.",
  },
  {
    num: "02",
    treatmentId: "tr-02",
    title: "ALISADO ORGÁNICO DE SEDA",
    meta: "150 min • $78.000",
    desc: "Control del frizz y textura espejo sin formol ni vapores.",
  },
  {
    num: "03",
    treatmentId: "tr-03",
    title: "MANICURA RUSA & PESTAÑAS",
    meta: "60 min • $32.000",
    desc: "Uñas kapping nude de precisión y curvatura natural de pestañas.",
  },
];

const FEATURED_FOUR = [
  {
    id: "tr-01",
    category: "Color de Pelo",
    title: "Balayage Couture & Gloss",
    duration: "120 min",
    price: 95000,
    desc: "Iluminación a mano alzada sin marcas de crecimiento y baño de brillo ácido.",
    image: "/images/service-hair.jpg",
  },
  {
    id: "tr-02",
    category: "Alisados",
    title: "Alisado Orgánico de Seda",
    duration: "120 min",
    price: 78000,
    desc: "Control del frizz y textura espejo sin formol ni vapores con queratina vegetal.",
    image: "/images/service-alisado.jpg",
  },
  {
    id: "tr-03",
    category: "Uñas",
    title: "Manicura Rusa & Kapping Nude",
    duration: "60 min",
    price: 32000,
    desc: "Limpieza profunda en seco, nivelación estructural fina y acabado atemporal.",
    image: "/images/service-nails.jpg",
  },
  {
    id: "tr-04",
    category: "Pestañas",
    title: "Lifting & Diseño de Mirada",
    duration: "75 min",
    price: 38000,
    desc: "Curvatura natural desde la raíz con tinte intenso y nutrición con queratina.",
    image: "/images/service-lashes.jpg",
  },
];

export default function Diseno2Page() {
  const { addItem } = useCart();

  const handleBookTreatment = (treatmentId: string) => {
    const tr = TREATMENTS.find((t) => t.id === treatmentId) ?? TREATMENTS[0];
    addItem({
      kind: "service",
      id: tr.id,
      name: tr.name,
      category: tr.category,
      price: tr.price,
      durationMinutes: tr.durationMinutes,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F2] text-[#2C2A29] overflow-x-clip">
      <Diseno2Navbar darkHeroLogo />
      {/* 1. PRIMERA VISTA — HERO (50% / 50% en Desktop, superpuesto limpio en móvil) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 lg:h-screen lg:min-h-[760px]">
        {/* Columna Izquierda */}
        <div className="bg-[#7D4E4A] relative overflow-hidden flex flex-col justify-between min-h-[540px] lg:min-h-0 pt-20 pb-24 px-6 sm:px-12 lg:p-16 text-[#FAF6F2]">
          {/* Bloque vertical malva rosado más claro detrás del arco (55% derecho) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-[55%] bg-[#A67B77] z-0"
          />

          {/* Espacio superior limpio sin texto duplicado */}
          <div className="relative z-10 h-4 lg:h-6" aria-hidden="true" />

          {/* Fotografía en Arco a la derecha (móvil y escritorio) */}
          <div className="pointer-events-none absolute right-0 bottom-0 w-[72%] h-[88%] lg:h-[92%] z-0 pr-3 sm:pr-5">
            <div className="h-full w-full rounded-t-full border border-[#C5A059] p-1.5 sm:p-2 pb-0">
              <div className="h-full w-full rounded-t-full overflow-hidden relative bg-[#6E4541]">
                <Image
                  src="/images/portrait-aura.jpg"
                  alt="Retrato editorial AURA Alta Estética & Cuidado"
                  fill
                  priority
                  sizes="(max-width: 1024px) 72vw, 36vw"
                  className="object-cover object-[50%_15%]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#7D4E4A]/70 via-[#7D4E4A]/15 to-transparent" />
              </div>
            </div>
          </div>

          {/* Degradado muy sutil oscuro solo en móvil detrás del texto izquierdo */}
          <div
            aria-hidden="true"
            className="lg:hidden pointer-events-none absolute inset-y-0 left-0 w-[68%] bg-gradient-to-r from-[#4E2F2C]/55 via-[#7D4E4A]/20 to-transparent z-[1]"
          />

          {/* Bloque Central Superpuesto (sin logo AURA duplicado ni enlace secundario) */}
          <div className="relative z-10 max-w-[380px] sm:max-w-[460px] my-auto py-8 sm:pl-6 lg:pl-20 text-left">
            <h1 className="font-serif text-[34px] sm:text-5xl xl:text-[56px] leading-[1.06] text-[#FAF6F2]">
              Tu belleza como santuario.
            </h1>

            <p className="mt-4 sm:mt-5 max-w-[270px] sm:max-w-[380px] text-xs sm:text-sm leading-relaxed text-[#FAF6F2]/95">
              Estudio privado especializado en Color de pelo, Alisados
              orgánicos, Uñas y Pestañas diseñados a tu medida.
            </p>

            <div className="mt-6 sm:mt-7">
              <Link
                href="/diseno-2/catalogo"
                className="inline-flex items-center gap-2 bg-[#C5A059] text-[#2C2A29] py-3 px-6 text-sm rounded font-medium shadow-md shadow-[#2C2A29]/25 hover:bg-[#FAF6F2] transition-colors"
              >
                Explorar la experiencia
                <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
              </Link>
            </div>
          </div>

          {/* Pie izquierdo */}
          <div className="relative z-10 sm:pl-6 lg:pl-20 text-left">
            <p className="text-[10px] lg:text-[11px] uppercase tracking-[0.16em] lg:tracking-[0.18em] text-[#FAF6F2]/85">
              ATENCIÓN EXCLUSIVA CON CITA PREVIA
            </p>
          </div>
        </div>

        {/* Columna Derecha */}
        <div className="bg-[#F4E6DF] relative flex flex-col justify-between px-5 sm:px-12 lg:px-16 py-6 lg:py-0 lg:pb-12 border-t lg:border-t-0 lg:border-l border-[#C5A059]/45">
          {/* Espaciador para el Navbar fijo */}
          <div className="hidden lg:block h-20" aria-hidden="true" />

          {/* Lista Numerada Editorial (carrusel horizontal en móvil) */}
          <div className="my-auto flex md:grid md:grid-cols-3 lg:flex lg:flex-col gap-5 lg:gap-0 lg:divide-y lg:divide-[#C5A059]/40 overflow-x-auto md:overflow-visible snap-x snap-mandatory px-5 md:px-0 -mx-5 md:mx-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {HERO_RITUALS.map((r) => (
              <article
                key={r.num}
                className="shrink-0 w-[80%] sm:w-[55%] md:w-auto snap-center md:snap-align-none py-4 lg:py-7 border-r border-[#C5A059]/30 pr-5 last:border-r-0 md:border-r-0 md:pr-0 flex items-start gap-4 lg:gap-6"
              >
                <span className="font-serif text-4xl leading-none text-[#C5A059] tabular-nums shrink-0">
                  {r.num} /
                </span>
                <div className="space-y-1.5 min-w-0">
                  <h2 className="text-xl font-medium tracking-wide text-[#2C2A29]">
                    {r.title}
                  </h2>
                  <p className="text-[13px] text-[#6E6966] tabular-nums">
                    — {r.meta}
                  </p>
                  <p className="text-sm text-[#5B524C] leading-relaxed">
                    {r.desc}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleBookTreatment(r.treatmentId)}
                    className="inline-block pt-1 text-[13px] text-[#2C2A29] underline underline-offset-4 hover:text-[#C5A059] transition-colors cursor-pointer"
                  >
                    Ver detalle + Reservar
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SECCIONES INFERIORES — CONTINUIDAD EDITORIAL QUIET LUXURY */}
      {/* 01 / ESPECIALIDADES DE LA CASA — Sin cajas encerradas, arcos dorados */}
      <section
        id="filosofia"
        className="bg-[#FAF6F2] border-t border-[#C5A059]/45 pt-24 pb-20"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
                CURADURÍA DEL ESTUDIO
              </p>
              <h2 className="font-serif text-3xl tracking-wide text-[#2C2A29]">
                ESPECIALIDADES DE LA CASA
              </h2>
            </div>
            <Link
              href="/diseno-2/catalogo"
              className="text-xs uppercase tracking-[0.18em] text-[#2C2A29] underline underline-offset-4 hover:text-[#C5A059] self-start sm:self-auto"
            >
              Ver los {TREATMENTS.length} tratamientos →
            </Link>
          </div>

          {/* Mobile swipe carousel -> Desktop 3/4-column unboxed arch layout */}
          <div className="flex md:grid md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory px-5 md:px-0 -mx-5 md:mx-0 pb-4 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {FEATURED_FOUR.map((item) => (
              <article
                key={item.id}
                className="shrink-0 w-[76%] sm:w-[55%] md:w-auto snap-start flex flex-col items-center text-center"
              >
                <div className="w-full aspect-[4/3] md:aspect-[3/4] rounded-t-full border border-[#C5A059]/70 p-2 pb-0">
                  <div className="relative w-full h-full rounded-t-full overflow-hidden bg-[#EFE3DC]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 76vw, 24vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="pt-6 px-2 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#C5A059]">
                      {item.category}
                    </p>
                    <h3 className="font-serif text-2xl text-[#2C2A29] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6E6966] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-3 space-y-2.5">
                    <p className="text-xs text-[#6E6966] tabular-nums">
                      {item.duration} •{" "}
                      <span className="text-[#2C2A29] font-medium">
                        {formatPrice(item.price)}
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() => handleBookTreatment(item.id)}
                      className="text-xs uppercase tracking-[0.16em] text-[#2C2A29] underline underline-offset-4 hover:text-[#C5A059] transition-colors cursor-pointer"
                    >
                      Reservar turno +
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / BOUTIQUE & CUIDADO EN CASA — Sobre #F7E7E6 */}
      <section
        id="boutique"
        className="bg-[#F7E7E6] border-t border-[#C5A059]/45 py-20 sm:py-24"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
                FÓRMULAS EXCLUSIVAS
              </p>
              <h2 className="font-serif text-3xl tracking-wide text-[#2C2A29]">
                BOUTIQUE &amp; CUIDADO EN CASA
              </h2>
            </div>
            <Link
              href="/diseno-2/catalogo?categoria=boutique"
              className="text-xs uppercase tracking-[0.18em] text-[#2C2A29] underline underline-offset-4 hover:text-[#C5A059] self-start sm:self-auto"
            >
              Ver tienda boutique →
            </Link>
          </div>

          <div className="flex md:grid md:grid-cols-4 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth px-5 md:px-0 pb-4 -mx-5 md:mx-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {BOUTIQUE_PRODUCTS.map((product) => (
              <article
                key={product.id}
                className="shrink-0 w-[68%] sm:w-[45%] md:w-auto snap-center md:snap-align-none bg-[#FAF6F2] border border-[#C5A059]/35 rounded-xl p-3.5 md:p-5 flex flex-col h-full gap-3 md:gap-5"
              >
                <div className="space-y-2.5 md:space-y-4">
                  <div className="relative aspect-square md:aspect-[4/3] w-full rounded-lg overflow-hidden border border-[#C5A059]/25 bg-[#EFE3DC]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-1 md:space-y-1.5">
                    <div className="flex items-center justify-between gap-1 text-[10px] md:text-[11px] uppercase tracking-[0.12em]">
                      <span className="text-[#C5A059] truncate">
                        {product.category}
                      </span>
                      <span className="text-[#6E6966] tabular-nums shrink-0">
                        {product.size}
                      </span>
                    </div>
                    <h3 className="font-serif text-base md:text-xl text-[#2C2A29] leading-snug line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="hidden md:block text-xs text-[#6E6966] leading-relaxed line-clamp-2">
                      {product.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="mt-auto pt-3 md:pt-4 border-t border-[#C5A059]/30 flex items-center justify-between gap-2">
                  <span className="text-xs md:text-sm font-medium tabular-nums text-[#2C2A29]">
                    {formatPrice(product.price)}
                  </span>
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
                    className="text-[11px] md:text-xs uppercase tracking-[0.14em] text-[#2C2A29] underline underline-offset-4 hover:text-[#C5A059] transition-colors cursor-pointer"
                  >
                    + Añadir
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / VISÍTANOS & UBICACIÓN — Sobre #FAF6F2 */}
      <section
        id="ubicacion"
        className="bg-[#FAF6F2] border-t border-[#C5A059]/45 py-20 sm:py-24"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
              NUESTRO ESPACIO
            </p>
            <h2 className="font-serif text-3xl tracking-wide text-[#2C2A29]">
              VISÍTANOS &amp; UBICACIÓN
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            {/* Mapa interactivo */}
            <div className="relative z-0 w-full h-[260px] lg:h-[320px] rounded-2xl overflow-hidden border border-[#C5A059]/40 bg-[#F6EFEA]">
              <iframe
                title="Ubicación AURA Estética en Av. Alvear 1420"
                src="https://maps.google.com/maps?q=Av.+Alvear+1420,+Buenos+Aires&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 block"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Datos limpios directamente sobre crema #FAF6F2 */}
            <div className="space-y-8">
              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C5A059]">
                  Dirección del Atelier
                </p>
                <p className="font-serif text-3xl text-[#2C2A29]">
                  Av. Alvear 1420, Piso 2 · Recoleta
                </p>
                <p className="text-sm text-[#6E6966] leading-relaxed">
                  Entre Montevideo y Rodríguez Peña. Timbre 2B · Estudio
                  privado con atención exclusiva mediante cita previa.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#C5A059]/35 text-xs">
                <div className="space-y-1.5">
                  <p className="uppercase tracking-[0.18em] text-[#C5A059]">
                    Horarios
                  </p>
                  <p className="text-[#2C2A29]">
                    Martes a Viernes: 09:30 – 19:30 hs
                  </p>
                  <p className="text-[#2C2A29]">Sábados: 09:30 – 18:00 hs</p>
                </div>
                <div className="space-y-1.5">
                  <p className="uppercase tracking-[0.18em] text-[#C5A059]">
                    Contacto Directo
                  </p>
                  <p className="text-[#2C2A29] tabular-nums">
                    +54 9 11 4892 1020
                  </p>
                  <p className="text-[#6E6966]">hola@auraestetica.com</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href="https://maps.google.com/?q=Av.+Alvear+1420+Buenos+Aires"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-medium bg-[#C5A059] text-[#2C2A29] rounded hover:bg-[#7D4E4A] hover:text-[#FAF6F2] transition-colors"
                >
                  Cómo llegar en Google Maps ↗
                </a>
                <a
                  href="https://wa.me/5491148921020"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-[0.16em] text-[#2C2A29] underline underline-offset-4 hover:text-[#C5A059] transition-colors"
                >
                  Consultar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Diseno2Footer />
      <DesignSwitcher />
    </div>
  );
}
