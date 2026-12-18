"use client";

import React, { Suspense, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { Diseno2Navbar } from "@/components/diseno-2/Navbar";
import { Diseno2Footer } from "@/components/diseno-2/Footer";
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

type SortMode = "recomendados" | "precio-asc" | "precio-desc" | "duracion";

interface CatalogEntry {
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
  featured?: boolean;
}

const FILTER_TABS: Array<{ slug: FilterSlug; label: string }> = [
  { slug: "todos", label: "Todos" },
  { slug: "color", label: "Color de pelo" },
  { slug: "alisados", label: "Alisados" },
  { slug: "unas", label: "Uñas" },
  { slug: "pestanas", label: "Pestañas" },
  { slug: "boutique", label: "Boutique" },
];

function normalizeCategoryParam(raw: string | null): FilterSlug {
  if (!raw) return "todos";
  const val = raw.toLowerCase().trim();
  if (val === "color" || val === "color de pelo") return "color";
  if (val === "alisados") return "alisados";
  if (val === "unas" || val === "uñas") return "unas";
  if (val === "pestanas" || val === "pestañas") return "pestanas";
  if (val === "boutique" || val === "productos boutique") return "boutique";
  return "todos";
}

function mapCategoryToSlug(category: string): Exclude<FilterSlug, "todos"> {
  if (category === "Color de pelo") return "color";
  if (category === "Alisados") return "alisados";
  if (category === "Uñas") return "unas";
  return "pestanas";
}

function Diseno2CatalogoContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addItem } = useCart();

  const activeFilter = normalizeCategoryParam(searchParams.get("categoria"));
  const [sortBy, setSortBy] = useState<SortMode>("recomendados");
  const [detailItem, setDetailItem] = useState<CatalogEntry | null>(null);

  const allEntries: CatalogEntry[] = useMemo(() => {
    const serviceEntries: CatalogEntry[] = TREATMENTS.map((t) => ({
      kind: "service",
      id: t.id,
      name: t.name,
      category: t.category,
      filterSlug: mapCategoryToSlug(t.category),
      durationOrSize: `${t.durationMinutes} MIN`,
      durationMinutes: t.durationMinutes,
      price: t.price,
      description: t.shortDescription,
      image: t.image,
      featured: t.featured,
    }));

    const productEntries: CatalogEntry[] = BOUTIQUE_PRODUCTS.map((p) => ({
      kind: "product",
      id: p.id,
      name: p.name,
      category: `Boutique • ${p.category}`,
      filterSlug: "boutique",
      durationOrSize: p.size.toUpperCase(),
      price: p.price,
      description: p.shortDescription,
      image: p.image,
      featured: p.bestseller,
    }));

    return [...serviceEntries, ...productEntries];
  }, []);

  const filteredEntries = useMemo(() => {
    const base =
      activeFilter === "todos"
        ? allEntries.filter((e) => e.kind === "service")
        : allEntries.filter((e) => e.filterSlug === activeFilter);

    const list = [...base];
    if (sortBy === "precio-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "precio-desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "duracion") {
      list.sort(
        (a, b) => (b.durationMinutes ?? 0) - (a.durationMinutes ?? 0)
      );
    }
    return list;
  }, [allEntries, activeFilter, sortBy]);

  const heroEntry = filteredEntries[0] ?? allEntries[0];
  const gridEntries = filteredEntries.slice(1);

  const activeLabel =
    activeFilter === "todos"
      ? "ESPECIALIDADES DESTACADAS"
      : FILTER_TABS.find((t) => t.slug === activeFilter)?.label.toUpperCase() ??
        "ESPECIALIDADES DESTACADAS";

  const handleSelectFilter = (slug: FilterSlug) => {
    if (slug === "todos") {
      router.push("/diseno-2/catalogo", { scroll: false });
    } else {
      router.push(`/diseno-2/catalogo?categoria=${slug}`, { scroll: false });
    }
  };

  const handleAddToCart = (entry: CatalogEntry) => {
    addItem({
      kind: entry.kind,
      id: entry.id,
      name: entry.name,
      category: entry.category,
      price: entry.price,
      durationMinutes: entry.durationMinutes,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F2] text-[#2C2A29]">
      <Diseno2Navbar />

      {/* A. Cabecera Editorial sobre Rosa Empolvado */}
      <section className="bg-[#F4E6DF] pt-28 pb-8">
        <div className="max-w-6xl mx-auto px-6 sm:px-10">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
            CARTA DE SERVICIOS • 2026
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2C2A29] mt-2">
            Nuestros Tratamientos
          </h1>
          <p className="text-sm text-[#5C5552] mt-2 max-w-xl leading-relaxed">
            Protocolos de autor en coloración, alisados orgánicos, manicura
            rusa, pestañas y fórmulas de cuidado para continuar el cuidado en
            casa.
          </p>

          {/* Barra de filtros enmarcada en dorado */}
          <div className="border-y border-[#C5A059]/45 py-3.5 mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-5 sm:gap-7 overflow-x-auto max-w-full pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.slug;
                return (
                  <button
                    key={tab.slug}
                    type="button"
                    onClick={() => handleSelectFilter(tab.slug)}
                    className={`text-xs sm:text-sm whitespace-nowrap pb-1 transition-colors cursor-pointer ${
                      isActive
                        ? "border-b-2 border-[#C5A059] text-[#2C2A29] font-medium"
                        : "text-[#5C5552] hover:text-[#2C2A29]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5 text-xs text-[#5C5552]">
              <label htmlFor="sort-select" className="uppercase tracking-wider">
                Ordenar:
              </label>
              <div className="relative inline-flex items-center">
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  className="appearance-none bg-transparent border-0 border-b border-[#C5A059] pb-0.5 pr-5 text-xs text-[#2C2A29] font-medium focus:outline-none cursor-pointer"
                >
                  <option value="recomendados">Recomendados</option>
                  <option value="precio-asc">Menor precio</option>
                  <option value="precio-desc">Mayor precio</option>
                  <option value="duracion">Mayor duración</option>
                </select>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 text-xs text-[#C5A059]"
                >
                  ▾
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Ritual Insignia Destacado */}
      {heroEntry && (
        <section className="bg-[#FAF6F2] py-12 border-b border-[#C5A059]/45">
          <div className="max-w-6xl mx-auto px-6 sm:px-10 flex flex-col md:flex-row items-center md:items-center gap-8 md:gap-12">
            <button
              type="button"
              onClick={() => setDetailItem(heroEntry)}
              className="w-[190px] shrink-0 aspect-[3/4] p-1.5 pb-0 border border-[#C5A059] rounded-t-full cursor-pointer group"
            >
              <div className="relative w-full h-full rounded-t-full overflow-hidden bg-[#EFE3DC]">
                <Image
                  src={heroEntry.image}
                  alt={heroEntry.name}
                  fill
                  priority
                  sizes="190px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </button>

            <div className="space-y-3 text-center md:text-left max-w-2xl">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#C5A059]">
                TRATAMIENTO INSIGNIA • {heroEntry.durationOrSize}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#2C2A29]">
                <button
                  type="button"
                  onClick={() => setDetailItem(heroEntry)}
                  className="hover:text-[#7D4E4A] transition-colors cursor-pointer text-left"
                >
                  {heroEntry.name}
                </button>
              </h2>
              <p className="text-sm text-[#5C5552] leading-relaxed">
                {heroEntry.description}
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-6">
                <span className="text-base font-medium tabular-nums text-[#2C2A29]">
                  {formatPrice(heroEntry.price)}
                </span>
                <div className="flex items-center gap-4 text-xs uppercase tracking-[0.16em]">
                  <button
                    type="button"
                    onClick={() => setDetailItem(heroEntry)}
                    className="text-[#2C2A29] underline underline-offset-4 hover:text-[#C5A059] transition-colors cursor-pointer"
                  >
                    Ver detalle
                  </button>
                  <span className="text-[#C5A059]">+</span>
                  {heroEntry.kind === "service" ? (
                    <Link
                      href={`/turnos?tema=diseno-2&servicio=${heroEntry.id}`}
                      className="text-[#2C2A29] underline underline-offset-4 hover:text-[#C5A059] transition-colors"
                    >
                      Reservar
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleAddToCart(heroEntry)}
                      className="text-[#2C2A29] underline underline-offset-4 hover:text-[#C5A059] transition-colors cursor-pointer"
                    >
                      Reservar
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* C. Grilla Editorial Abierta de 3 Columnas */}
      <main className="flex-1 bg-[#FAF6F2] py-14">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-12">
          <div className="flex items-center justify-between">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
              {activeLabel} ({filteredEntries.length})
            </p>
          </div>

          {gridEntries.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8 md:gap-x-12 md:gap-y-16 justify-items-center">
              {gridEntries.map((entry) => (
                <article
                  key={entry.id}
                  className="w-full max-w-[300px] h-full flex flex-col items-center text-center"
                >
                  <button
                    type="button"
                    onClick={() => setDetailItem(entry)}
                    className="w-full max-w-[165px] md:max-w-[280px] aspect-[3/4] rounded-t-full border border-[#C5A059] p-1 md:p-1.5 pb-0 cursor-pointer group shrink-0"
                  >
                    <div className="relative w-full h-full rounded-t-full overflow-hidden bg-[#EFE3DC]">
                      <Image
                        src={entry.image}
                        alt={entry.name}
                        fill
                        sizes="(max-width: 768px) 45vw, 280px"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>

                  <div className="pt-3.5 md:pt-6 flex-1 flex flex-col items-center w-full max-w-[300px]">
                    <p className="text-[9px] md:text-[11px] uppercase tracking-[0.12em] md:tracking-[0.18em] text-[#C5A059] truncate max-w-full tabular-nums">
                      {entry.category} • {entry.durationOrSize}
                    </p>
                    <h3 className="font-serif text-base md:text-2xl text-[#2C2A29] leading-snug line-clamp-2 mt-1">
                      <button
                        type="button"
                        onClick={() => setDetailItem(entry)}
                        className="hover:text-[#7D4E4A] transition-colors cursor-pointer"
                      >
                        {entry.name}
                      </button>
                    </h3>
                    <p className="hidden md:block text-xs text-[#5C5552] leading-relaxed line-clamp-2 mt-2">
                      {entry.description}
                    </p>

                    <div className="mt-auto pt-2.5 md:pt-3 w-full space-y-2">
                      <p className="text-xs md:text-sm font-medium tabular-nums text-[#2C2A29]">
                        {formatPrice(entry.price)}
                      </p>
                      <div className="flex items-center justify-center gap-3.5">
                        <button
                          type="button"
                          onClick={() => setDetailItem(entry)}
                          className="hidden md:inline text-xs tracking-wide text-[#2C2A29] border-b border-[#C5A059] pb-0.5 hover:text-[#7D4E4A] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Ver detalle
                        </button>
                        <span className="hidden md:inline text-[#C5A059] text-xs">
                          •
                        </span>
                        {entry.kind === "service" ? (
                          <Link
                            href={`/turnos?tema=diseno-2&servicio=${entry.id}`}
                            className="text-xs tracking-wide text-[#2C2A29] border-b border-[#C5A059] pb-0.5 hover:text-[#7D4E4A] transition-colors whitespace-nowrap"
                          >
                            Agendar ↗
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleAddToCart(entry)}
                            className="text-xs tracking-wide text-[#2C2A29] border-b border-[#C5A059] pb-0.5 hover:text-[#7D4E4A] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Agendar ↗
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* D. Footer del Diseño 2 */}
      <Diseno2Footer />
      <DesignSwitcher />

      {/* Modal de Detalle Editorial */}
      {detailItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#2C2A29]/40 backdrop-blur-[1px]"
            onClick={() => setDetailItem(null)}
          />
          <div className="relative z-10 w-full max-w-xl bg-[#FAF6F2] border border-[#C5A059]/60 p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-[#C5A059]/35 pb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C5A059]">
                  {detailItem.category} • {detailItem.durationOrSize}
                </p>
                <h2 className="font-serif text-3xl text-[#2C2A29] mt-1">
                  {detailItem.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDetailItem(null)}
                aria-label="Cerrar detalle"
                className="p-1.5 border border-[#C5A059]/45 text-[#2C2A29] hover:border-[#2C2A29] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 mx-auto w-[160px] sm:w-full aspect-[3/4] rounded-t-full border border-[#C5A059] p-1.5 pb-0">
                <div className="relative w-full h-full rounded-t-full overflow-hidden bg-[#EFE3DC]">
                  <Image
                    src={detailItem.image}
                    alt={detailItem.name}
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="sm:col-span-7 space-y-4">
                <p className="text-sm text-[#5C5552] leading-relaxed">
                  {detailItem.description}
                </p>
                <p className="text-xs text-[#6E6966]">
                  Atención individual en cabina privada con diagnóstico previo
                  incluido.
                </p>
                <div className="pt-2 flex items-center justify-between border-t border-[#C5A059]/35">
                  <span className="text-lg font-medium tabular-nums text-[#2C2A29]">
                    {formatPrice(detailItem.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      handleAddToCart(detailItem);
                      setDetailItem(null);
                    }}
                    className="px-5 py-2.5 text-xs uppercase tracking-[0.16em] bg-[#C5A059] text-[#2C2A29] font-medium hover:bg-[#7D4E4A] hover:text-[#FAF6F2] transition-colors cursor-pointer"
                  >
                    + Añadir a mi reserva
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Diseno2CatalogoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF6F2] flex items-center justify-center text-xs text-[#6E6966]">
          Cargando carta de rituales...
        </div>
      }
    >
      <Diseno2CatalogoContent />
    </Suspense>
  );
}
