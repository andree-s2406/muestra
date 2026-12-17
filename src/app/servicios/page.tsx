"use client";

import React, { Suspense, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Plus, ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DesignSwitcher } from "@/components/layout/DesignSwitcher";
import { BOUTIQUE_PRODUCTS, TREATMENTS, formatPrice } from "@/data/mock-data";
import { useCart } from "@/context/CartContext";

const FILTER_OPTIONS = [
  "Todos",
  "Color de pelo",
  "Alisados",
  "Uñas",
  "Pestañas",
  "Productos Boutique",
] as const;

type FilterOption = (typeof FILTER_OPTIONS)[number];

function CatalogContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("categoria");
  const validInitial = FILTER_OPTIONS.includes(initialCat as FilterOption)
    ? (initialCat as FilterOption)
    : "Todos";

  const [activeCategory, setActiveCategory] =
    useState<FilterOption>(validInitial);
  const { addItem } = useCart();

  const filteredTreatments = useMemo(() => {
    if (activeCategory === "Productos Boutique") return [];
    if (activeCategory === "Todos") return TREATMENTS;
    return TREATMENTS.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "Todos" || activeCategory === "Productos Boutique") {
      return BOUTIQUE_PRODUCTS;
    }
    return BOUTIQUE_PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-5 sm:px-10 py-12 sm:py-16 space-y-12">
      {/* Header */}
      <div className="space-y-6 border-b border-hairline pb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-charcoal-muted hover:text-charcoal transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Volver al Salón
        </Link>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold">
              Carta Completa · Temporada 2026
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
              Servicios &amp; Boutique
            </h1>
            <p className="text-sm text-charcoal-muted max-w-xl">
              Filtra por especialidad, compara duraciones y agrega tratamientos o
              productos a tu bolsa para agendar en un solo paso.
            </p>
          </div>

          {/* Filter Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
            {FILTER_OPTIONS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs whitespace-nowrap border transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? "bg-charcoal text-cream border-charcoal"
                    : "bg-surface text-charcoal-muted border-hairline hover:border-gold hover:text-charcoal"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Services Grid */}
      {filteredTreatments.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xs uppercase tracking-[0.2em] text-charcoal-muted">
              Tratamientos en Estudio ({filteredTreatments.length})
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {filteredTreatments.map((t) => (
              <article
                key={t.id}
                className="group bg-surface border border-hairline hover:border-gold transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-36 sm:h-48 w-full overflow-hidden border-b border-hairline bg-rose-soft/30">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    {t.tag && (
                      <span className="hidden sm:inline-block absolute top-3 left-3 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] bg-surface/95 border border-hairline text-charcoal">
                        {t.tag}
                      </span>
                    )}
                  </div>

                  <div className="p-3.5 sm:p-6 space-y-2">
                    <div className="flex items-center justify-between text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.15em]">
                      <span className="text-gold truncate">{t.category}</span>
                      <span className="text-charcoal-muted tabular-nums shrink-0 ml-1">
                        {t.durationMinutes} min
                      </span>
                    </div>
                    <h3 className="font-serif text-lg sm:text-2xl text-charcoal leading-snug">
                      {t.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-charcoal-muted leading-relaxed line-clamp-2">
                      {t.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-3.5 py-3 sm:px-6 sm:py-4 border-t border-hairline bg-cream/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-sm sm:text-base font-medium tabular-nums text-charcoal">
                    {formatPrice(t.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        kind: "service",
                        id: t.id,
                        name: t.name,
                        category: t.category,
                        price: t.price,
                        durationMinutes: t.durationMinutes,
                      })
                    }
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:px-4 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] bg-charcoal text-cream hover:bg-gold transition-colors cursor-pointer"
                  >
                    <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    Añadir
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Boutique Products Grid */}
      {filteredProducts.length > 0 && (
        <section className="space-y-6 pt-4">
          <div className="flex items-center justify-between border-t border-hairline pt-10">
            <h2 className="text-xs uppercase tracking-[0.2em] text-charcoal-muted">
              Productos Boutique para el Hogar ({filteredProducts.length})
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {filteredProducts.map((p) => (
              <article
                key={p.id}
                className="bg-surface border border-hairline p-3.5 sm:p-5 flex flex-col justify-between gap-4 sm:gap-5 hover:border-gold transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.15em]">
                    <span className="text-gold truncate">{p.category}</span>
                    <span className="text-charcoal-muted tabular-nums shrink-0 ml-1">
                      {p.size}
                    </span>
                  </div>
                  <h3 className="font-serif text-base sm:text-xl text-charcoal leading-snug">{p.name}</h3>
                  <p className="text-[11px] sm:text-xs text-charcoal-muted leading-relaxed line-clamp-2">
                    {p.shortDescription}
                  </p>
                </div>

                <div className="pt-3 sm:pt-4 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-sm font-medium tabular-nums text-charcoal">
                    {formatPrice(p.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        kind: "product",
                        id: p.id,
                        name: p.name,
                        category: p.category,
                        price: p.price,
                      })
                    }
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:px-3.5 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] border border-hairline-strong hover:border-charcoal hover:bg-charcoal hover:text-cream transition-colors cursor-pointer"
                  >
                    <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    Agregar
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default function ServiciosPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />
      <Suspense
        fallback={
          <div className="flex-1 max-w-7xl mx-auto px-10 py-16 text-xs text-charcoal-muted">
            Cargando carta de servicios...
          </div>
        }
      >
        <CatalogContent />
      </Suspense>
      <Footer />
      <DesignSwitcher />
    </div>
  );
}
