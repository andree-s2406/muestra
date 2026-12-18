"use client";

import React, { Suspense, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Diseno3Navbar } from "@/components/diseno-3/Navbar";
import { Diseno3Footer } from "@/components/diseno-3/Footer";
import { DesignSwitcher } from "@/components/layout/DesignSwitcher";
import { BOUTIQUE_PRODUCTS, TREATMENTS, formatPrice } from "@/data/mock-data";
import { useCart } from "@/context/CartContext";

type FilterSlug =
  | "todos"
  | "color"
  | "alisados"
  | "unas"
  | "pestanas"
  | "boutique";

interface EditorialItem {
  kind: "service" | "product";
  id: string;
  name: string;
  category: string;
  filterSlug: Exclude<FilterSlug, "todos">;
  durationOrSize: string;
  durationMinutes?: number;
  price: number;
  description: string;
  image: string;
}

const FILTER_TABS: Array<{ slug: FilterSlug; label: string }> = [
  { slug: "todos", label: "Todos" },
  { slug: "color", label: "Color de pelo" },
  { slug: "alisados", label: "Alisados" },
  { slug: "unas", label: "Uñas" },
  { slug: "pestanas", label: "Pestañas" },
  { slug: "boutique", label: "Boutique" },
];

function normalizeCat(raw: string | null): FilterSlug {
  if (!raw) return "todos";
  const v = raw.toLowerCase().trim();
  if (v === "color" || v === "color de pelo") return "color";
  if (v === "alisados") return "alisados";
  if (v === "unas" || v === "uñas") return "unas";
  if (v === "pestanas" || v === "pestañas") return "pestanas";
  if (v === "boutique" || v === "productos boutique") return "boutique";
  return "todos";
}

function mapSlug(cat: string): Exclude<FilterSlug, "todos"> {
  if (cat === "Color de pelo") return "color";
  if (cat === "Alisados") return "alisados";
  if (cat === "Uñas") return "unas";
  return "pestanas";
}

function Diseno3CatalogoContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addItem } = useCart();

  const activeFilter = normalizeCat(searchParams.get("categoria"));

  const allItems: EditorialItem[] = useMemo(() => {
    const services: EditorialItem[] = TREATMENTS.map((t) => ({
      kind: "service",
      id: t.id,
      name: t.name,
      category: t.category,
      filterSlug: mapSlug(t.category),
      durationOrSize: `${t.durationMinutes} min`,
      durationMinutes: t.durationMinutes,
      price: t.price,
      description: t.shortDescription,
      image: t.image,
    }));

    const products: EditorialItem[] = BOUTIQUE_PRODUCTS.map((p) => ({
      kind: "product",
      id: p.id,
      name: p.name,
      category: `Boutique • ${p.category}`,
      filterSlug: "boutique",
      durationOrSize: p.size,
      price: p.price,
      description: p.shortDescription,
      image: p.image,
    }));

    return [...services, ...products];
  }, []);

  const visibleItems = useMemo(() => {
    if (activeFilter === "todos") {
      return allItems.filter((i) => i.kind === "service");
    }
    return allItems.filter((i) => i.filterSlug === activeFilter);
  }, [allItems, activeFilter]);

  const [selectedId, setSelectedId] = useState<string>("tr-01");
  const previewItem =
    visibleItems.find((i) => i.id === selectedId) ?? visibleItems[0];

  const handleFilter = (slug: FilterSlug) => {
    if (slug === "todos") {
      router.push("/diseno-3/catalogo", { scroll: false });
    } else {
      router.push(`/diseno-3/catalogo?categoria=${slug}`, { scroll: false });
    }
  };

  const handleReserve = (item: EditorialItem) => {
    addItem({
      kind: item.kind,
      id: item.id,
      name: item.name,
      category: item.category,
      price: item.price,
      durationMinutes: item.durationMinutes,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#2F2223]">
      <Diseno3Navbar />

      <main className="flex-1">
        {/* Cabecera Editorial */}
        <section className="bg-[#FFFFFF] pt-6 md:pt-12 pb-5 md:pb-8 border-b border-[#D4A3A0]/50">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 space-y-4 md:space-y-6">
            <div className="space-y-1.5 md:space-y-2">
              <Link
                href="/diseno-3"
                className="inline-block text-xs text-[#2F2223]/65 hover:text-[#2F2223] transition-colors pb-1"
              >
                ← Volver al inicio
              </Link>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A3A0]">
                CARTA COMPLETA • 2026
              </p>
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2F2223] font-normal">
                Todos los Servicios &amp; Boutique
              </h1>
            </div>

            {/* Selector desplegable minimalista en móvil (< md) */}
            <div className="md:hidden pt-1">
              <div className="relative">
                <select
                  aria-label="Filtrar por categoría"
                  value={activeFilter}
                  onChange={(e) => handleFilter(e.target.value as FilterSlug)}
                  className="w-full appearance-none bg-[#FFFFFF] border border-[#D4A3A0]/55 rounded-lg pl-3.5 pr-8 py-2.5 text-xs text-[#2F2223] focus:outline-none focus:border-[#2F2223]"
                >
                  {FILTER_TABS.map((tab) => (
                    <option key={`mob-${tab.slug}`} value={tab.slug}>
                      Categoría: {tab.label}
                    </option>
                  ))}
                </select>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#D4A3A0]"
                >
                  ▾
                </span>
              </div>
            </div>

            {/* Barra de Filtros Minimalista en escritorio (md+) */}
            <div className="hidden md:flex items-center gap-6 pt-2 border-t border-[#D4A3A0]/40">
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab.slug;
                return (
                  <button
                    key={tab.slug}
                    type="button"
                    onClick={() => handleFilter(tab.slug)}
                    className={`py-3 text-xs sm:text-sm whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? "border-b-2 border-[#2F2223] text-[#2F2223] font-medium"
                        : "text-[#2F2223]/60 hover:text-[#2F2223]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Lista Editorial + Vista Previa */}
        <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Columna Izquierda: Filas Tipográficas */}
          <div className="lg:col-span-7 px-5 sm:px-8 lg:px-14 pt-6 pb-14 md:py-10 divide-y divide-[#D4A3A0]/45">
            {visibleItems.map((item) => {
              const isSelected = previewItem?.id === item.id;
              return (
                <article
                  key={item.id}
                  onMouseEnter={() => setSelectedId(item.id)}
                  onClick={() => setSelectedId(item.id)}
                  className={`py-5 md:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors cursor-pointer ${
                    isSelected ? "lg:bg-[#F7E7E6]/25 lg:px-3 lg:-mx-3" : ""
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <div className="relative w-16 h-16 shrink-0 overflow-hidden bg-[#F7E7E6]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#D4A3A0] tabular-nums">
                        {item.category} • {item.durationOrSize}
                      </p>
                      <h2 className="font-serif text-xl sm:text-2xl text-[#2F2223] leading-snug">
                        {item.name}
                      </h2>
                      <p className="text-xs text-[#2F2223]/70 leading-relaxed lg:line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0 pl-20 sm:pl-0">
                    <span className="text-sm font-medium tabular-nums text-[#2F2223]">
                      {formatPrice(item.price)}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleReserve(item);
                      }}
                      className="text-xs border-b border-[#2F2223] pb-0.5 text-[#2F2223] hover:text-[#D4A3A0] hover:border-[#D4A3A0] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Reservar ↗
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Columna Derecha: Vista Previa Editorial en #F7E7E6 (solo escritorio) */}
          {previewItem && (
            <aside className="hidden lg:flex lg:col-span-5 bg-[#F7E7E6] border-l border-[#D4A3A0]/50 p-8 lg:p-12 flex-col justify-start">
              <div className="lg:sticky lg:top-28 space-y-5">
                <div className="w-full aspect-[4/3] relative overflow-hidden bg-[#EFE3DC]">
                  <Image
                    src={previewItem.image}
                    alt={previewItem.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#2F2223]/65">
                    {previewItem.category} • {previewItem.durationOrSize}
                  </p>
                  <h2 className="font-serif text-3xl text-[#2F2223]">
                    {previewItem.name}
                  </h2>
                  <p className="text-sm text-[#2F2223]/75 leading-relaxed">
                    {previewItem.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#D4A3A0]/50 flex items-center justify-between">
                  <span className="text-lg font-medium tabular-nums text-[#2F2223]">
                    {formatPrice(previewItem.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleReserve(previewItem)}
                    className="border-b border-[#2F2223] pb-0.5 text-sm font-medium text-[#2F2223] hover:text-[#D4A3A0] hover:border-[#D4A3A0] transition-colors cursor-pointer"
                  >
                    Reservar este servicio ↗
                  </button>
                </div>
              </div>
            </aside>
          )}
        </section>
      </main>

      <Diseno3Footer />
      <DesignSwitcher />
    </div>
  );
}

export default function Diseno3CatalogoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center text-xs text-[#2F2223]/65">
          Cargando carta editorial...
        </div>
      }
    >
      <Diseno3CatalogoContent />
    </Suspense>
  );
}
