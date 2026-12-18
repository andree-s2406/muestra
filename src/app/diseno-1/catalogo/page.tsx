"use client";

import React, { Suspense, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, X } from "lucide-react";
import { Diseno1Navbar } from "@/components/diseno-1/Navbar";
import { Diseno1Footer } from "@/components/diseno-1/Footer";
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

interface CatalogItem {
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

const TABS: Array<{ slug: FilterSlug; label: string }> = [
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

function Diseno1CatalogoContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addItem } = useCart();

  const activeFilter = normalizeCat(searchParams.get("categoria"));
  const [detail, setDetail] = useState<CatalogItem | null>(null);

  const items: CatalogItem[] = useMemo(() => {
    const services: CatalogItem[] = TREATMENTS.map((t) => ({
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

    const products: CatalogItem[] = BOUTIQUE_PRODUCTS.map((p) => ({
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

    const all = [...services, ...products];
    if (activeFilter === "todos") return services;
    return all.filter((i) => i.filterSlug === activeFilter);
  }, [activeFilter]);

  const handleFilter = (slug: FilterSlug) => {
    if (slug === "todos") {
      router.push("/diseno-1/catalogo", { scroll: false });
    } else {
      router.push(`/diseno-1/catalogo?categoria=${slug}`, { scroll: false });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F2] text-[#2C2A29] overflow-x-clip">
      <Diseno1Navbar />

      <main className="flex-1 overflow-x-clip pt-16 sm:pt-20">
        {/* Cabecera cálida rosa empolvado */}
        <section className="bg-[#F4E6DF]/70 border-b border-[#C5A059]/45 py-6 md:py-10">
          <div className="max-w-7xl mx-auto px-4 md:px-10 space-y-4">
            <Link
              href="/diseno-1"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#5C5552] hover:text-[#2C2A29] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Volver al Estudio
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
                  AURA • ESTÉTICA
                </p>
                <h1 className="font-serif text-3xl sm:text-5xl text-[#2C2A29]">
                  Carta de Servicios &amp; Boutique
                </h1>
                <p className="text-xs sm:text-sm text-[#5C5552] max-w-xl">
                  Selecciona tu especialidad para ver duraciones, detalles y
                  reservar tu turno.
                </p>
              </div>

              <div className="flex gap-4 overflow-x-auto px-4 md:px-0 -mx-4 md:mx-0 py-3 md:py-1 text-xs md:text-sm whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {TABS.map((tab) => {
                  const active = activeFilter === tab.slug;
                  return (
                    <button
                      key={tab.slug}
                      type="button"
                      onClick={() => handleFilter(tab.slug)}
                      className={`shrink-0 pb-1 transition-colors cursor-pointer ${
                        active
                          ? "border-b-2 border-[#C5A059] text-[#2C2A29] font-medium"
                          : "text-[#5C5552] hover:text-[#2C2A29]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Grilla cálida editorial (2 cols móvil, 3 cols escritorio) */}
        <section className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6 px-4 md:px-10 py-6">
            {items.map((item) => (
              <article
                key={item.id}
                className="flex flex-col h-full rounded-xl md:rounded-2xl overflow-hidden bg-[#F6EFEA] border border-[#C5A059]/30"
              >
                <button
                  type="button"
                  onClick={() => setDetail(item)}
                  className="relative aspect-[4/3] w-full border-b border-[#C5A059]/30 bg-[#EFE3DC] block cursor-pointer group shrink-0"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-col flex-1 p-3 md:p-5">
                  <p className="text-[9px] md:text-[11px] tracking-[0.1em] uppercase text-[#C5A059] truncate tabular-nums">
                    {item.category} • {item.durationOrSize}
                  </p>
                  <h2 className="font-serif text-base md:text-2xl leading-snug line-clamp-2 mt-1 text-[#2C2A29]">
                    <button
                      type="button"
                      onClick={() => setDetail(item)}
                      className="hover:text-[#7D4E4A] transition-colors cursor-pointer text-left"
                    >
                      {item.name}
                    </button>
                  </h2>
                  <p className="hidden md:block text-sm text-[#2C2A29]/75 mt-2 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>

                  <div className="mt-auto pt-3 flex items-center justify-between gap-2 border-t border-[#C5A059]/20">
                    <span className="text-xs md:text-base font-medium tabular-nums text-[#2C2A29]">
                      {formatPrice(item.price)}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setDetail(item)}
                        className="hidden md:inline text-sm text-[#5C5552] underline decoration-[#C5A059]/60 underline-offset-4 hover:text-[#2C2A29] cursor-pointer"
                      >
                        Ver detalle
                      </button>
                      {item.kind === "service" ? (
                        <Link
                          href={`/turnos?tema=diseno-1&servicio=${item.id}`}
                          className="text-xs md:text-sm text-[#2C2A29] underline decoration-[#C5A059]/60 underline-offset-4 hover:decoration-[#C5A059] hover:text-[#7D4E4A] whitespace-nowrap"
                        >
                          Agendar ↗
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            addItem({
                              kind: item.kind,
                              id: item.id,
                              name: item.name,
                              category: item.category,
                              price: item.price,
                              durationMinutes: item.durationMinutes,
                            })
                          }
                          className="text-xs md:text-sm text-[#2C2A29] underline decoration-[#C5A059]/60 underline-offset-4 hover:decoration-[#C5A059] hover:text-[#7D4E4A] cursor-pointer whitespace-nowrap"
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
        </section>
      </main>

      <Diseno1Footer />
      <DesignSwitcher />

      {/* Modal de Detalle */}
      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#2C2A29]/40 backdrop-blur-[1px]"
            onClick={() => setDetail(null)}
          />
          <div className="relative z-10 w-full max-w-lg bg-[#FAF6F2] border border-[#C5A059]/60 rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex items-start justify-between border-b border-[#C5A059]/35 pb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A059]">
                  {detail.category} • {detail.durationOrSize}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#2C2A29] mt-1">
                  {detail.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDetail(null)}
                aria-label="Cerrar"
                className="p-1.5 border border-[#C5A059]/45 text-[#2C2A29] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#5C5552] leading-relaxed">
              {detail.description}
            </p>
            <div className="pt-4 border-t border-[#C5A059]/35 flex items-center justify-between">
              <span className="text-lg font-medium tabular-nums text-[#2C2A29]">
                {formatPrice(detail.price)}
              </span>
              <button
                type="button"
                onClick={() => {
                  addItem({
                    kind: detail.kind,
                    id: detail.id,
                    name: detail.name,
                    category: detail.category,
                    price: detail.price,
                    durationMinutes: detail.durationMinutes,
                  });
                  setDetail(null);
                }}
                className="px-5 py-2.5 text-xs uppercase tracking-[0.14em] bg-[#C29B52] text-[#2C2A29] font-medium rounded-lg hover:bg-[#2C2A29] hover:text-[#FAF6F2] transition-colors cursor-pointer"
              >
                + Añadir a mi reserva
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Diseno1CatalogoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF6F2] flex items-center justify-center text-xs text-[#5C5552]">
          Cargando catálogo...
        </div>
      }
    >
      <Diseno1CatalogoContent />
    </Suspense>
  );
}
