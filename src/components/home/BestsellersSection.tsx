"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, ArrowRight } from "lucide-react";
import { BOUTIQUE_PRODUCTS, TREATMENTS, formatPrice } from "@/data/mock-data";
import { useCart } from "@/context/CartContext";

export function BestsellersSection() {
  const { addItem } = useCart();

  const topServices = TREATMENTS.filter((t) => t.bestseller).slice(0, 3);
  const topProducts = BOUTIQUE_PRODUCTS.filter((p) => p.bestseller).slice(0, 3);

  return (
    <section id="mas-vendidos" className="border-t border-hairline bg-surface">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 py-16 sm:py-24 space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-hairline pb-6">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold">
              Curaduría del Estudio
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Los más elegidos &amp; Boutique
            </h2>
            <p className="text-sm text-charcoal-muted max-w-xl">
              Una selección de nuestros turnos insignia y fórmulas de cuidado en
              casa. Para ver la carta completa, visita el catálogo.
            </p>
          </div>
          <Link
            href="/servicios"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-charcoal border-b border-gold pb-1 hover:text-gold transition-colors self-start md:self-auto"
          >
            Ver todos los servicios y productos
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Row 1: Top Services */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xs uppercase tracking-[0.2em] text-charcoal-muted">
              01 · Turnos Más Solicitados
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topServices.map((service) => (
              <article
                key={service.id}
                className="group bg-cream border border-hairline hover:border-gold transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 w-full overflow-hidden border-b border-hairline bg-rose-soft/30">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    {service.tag && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] bg-surface/95 border border-hairline text-charcoal">
                        {service.tag}
                      </span>
                    )}
                  </div>
                  <div className="p-6 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-gold">
                      <span>{service.category}</span>
                      <span className="text-charcoal-muted tabular-nums">
                        {service.durationMinutes} min
                      </span>
                    </div>
                    <h4 className="font-serif text-2xl text-charcoal">
                      {service.name}
                    </h4>
                    <p className="text-xs text-charcoal-muted leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-hairline flex items-center justify-between bg-surface">
                  <span className="text-sm font-medium tabular-nums text-charcoal">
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
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-[11px] uppercase tracking-[0.14em] border border-hairline-strong hover:border-charcoal hover:bg-charcoal hover:text-cream transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Reservar
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Row 2: Boutique Bestsellers */}
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs uppercase tracking-[0.2em] text-charcoal-muted">
              02 · Productos Boutique Más Vendidos
            </h3>
            <Link
              href="/servicios?categoria=Productos+Boutique"
              className="text-xs text-gold hover:underline underline-offset-4"
            >
              Ver boutique →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topProducts.map((product) => (
              <article
                key={product.id}
                className="bg-cream/60 border border-hairline p-6 flex flex-col justify-between gap-5 hover:border-gold transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em]">
                    <span className="text-gold">{product.category}</span>
                    <span className="text-charcoal-muted tabular-nums">
                      {product.size}
                    </span>
                  </div>
                  <h4 className="font-serif text-xl text-charcoal">
                    {product.name}
                  </h4>
                  <p className="text-xs text-charcoal-muted leading-relaxed">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-hairline flex items-center justify-between">
                  <span className="text-sm font-medium tabular-nums text-charcoal">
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
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-[11px] uppercase tracking-[0.14em] bg-rose-soft/60 border border-rose-dust text-charcoal hover:bg-charcoal hover:text-cream hover:border-charcoal transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Añadir
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
