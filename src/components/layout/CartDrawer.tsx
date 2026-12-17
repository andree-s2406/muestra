"use client";

import React, { useState } from "react";
import { X, Plus, Minus, Trash2, CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/mock-data";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
  } = useCart();

  const [step, setStep] = useState<"bag" | "checkout" | "confirmed">("bag");
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("2026-12-17");
  const [preferredTime, setPreferredTime] = useState("11:00");
  const [paymentMethod, setPaymentMethod] = useState<
    "Transferencia" | "Tarjeta" | "En sucursal"
  >("En sucursal");

  if (!isOpen) return null;

  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal - discount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === "AURA10") {
      setCouponApplied(true);
    }
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("confirmed");
    clearCart();
  };

  const resetAndClose = () => {
    setStep("bag");
    closeDrawer();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-charcoal/30 backdrop-blur-[1px]"
        onClick={resetAndClose}
      />

      {/* Panel */}
      <aside className="relative w-full max-w-md bg-cream border-l border-hairline flex flex-col h-full z-10">
        <div className="px-6 py-5 bg-surface border-b border-hairline flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
              Maison Aura
            </p>
            <h2 className="font-serif text-2xl text-charcoal">
              {step === "bag" && "Mi Reserva & Bolsa"}
              {step === "checkout" && "Confirmar Cita"}
              {step === "confirmed" && "Reserva Confirmada"}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Cerrar bolsa"
            className="p-2 border border-hairline hover:border-charcoal text-charcoal cursor-pointer"
          >
            <X className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {step === "confirmed" ? (
            <div className="bg-surface border border-hairline p-8 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 mx-auto text-[#3D6B58] stroke-[1.25]" />
              <div className="space-y-1.5">
                <p className="text-xs uppercase tracking-[0.18em] text-gold">
                  Turno Agendado
                </p>
                <h3 className="font-serif text-2xl text-charcoal">
                  ¡Te esperamos{clientName ? `, ${clientName}` : ""}!
                </h3>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  Registramos tu solicitud para el{" "}
                  <strong className="text-charcoal">{preferredDate}</strong> a las{" "}
                  <strong className="text-charcoal">{preferredTime} hs</strong> ·
                  Modalidad: {paymentMethod}.
                </p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-3 text-xs uppercase tracking-[0.16em] bg-charcoal text-cream hover:bg-gold transition-colors cursor-pointer"
              >
                Volver al estudio
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="bg-surface border border-hairline p-8 text-center space-y-3">
              <p className="font-serif text-xl text-charcoal">
                Tu bolsa está vacía
              </p>
              <p className="text-xs text-charcoal-muted leading-relaxed">
                Explora nuestros tratamientos de color, alisados, uñas, pestañas
                o productos boutique para armar tu reserva.
              </p>
            </div>
          ) : step === "bag" ? (
            <>
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-surface border border-hairline p-4 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <span className="text-[11px] uppercase tracking-[0.14em] text-gold">
                        {item.kind === "product" ? "Boutique" : item.category}
                      </span>
                      <p className="font-serif text-lg text-charcoal leading-snug">
                        {item.name}
                      </p>
                      <p className="text-xs text-charcoal-muted tabular-nums">
                        {item.durationMinutes
                          ? `${item.durationMinutes} min · `
                          : ""}
                        {formatPrice(item.price)}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Eliminar ${item.name}`}
                        className="text-charcoal-muted hover:text-[#9E5855] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" />
                      </button>
                      <div className="inline-flex items-center border border-hairline">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-1.5 hover:bg-rose-soft/50 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-1.5 hover:bg-rose-soft/50 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coupon Input */}
              <form
                onSubmit={handleApplyCoupon}
                className="bg-surface border border-hairline p-4 space-y-2"
              >
                <label className="block text-xs text-charcoal-muted">
                  Cupón de bienvenida (prueba{" "}
                  <code className="text-charcoal font-medium">AURA10</code>)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Código"
                    className="flex-1 px-3 py-2 text-xs bg-cream border border-hairline focus:outline-none focus:border-gold"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-[11px] uppercase tracking-[0.14em] border border-charcoal text-charcoal hover:bg-charcoal hover:text-cream transition-colors cursor-pointer"
                  >
                    Aplicar
                  </button>
                </div>
                {couponApplied && (
                  <p className="text-xs text-[#3D6B58]">
                    10% de descuento aplicado sobre el subtotal.
                  </p>
                )}
              </form>
            </>
          ) : (
            <form
              id="checkout-form"
              onSubmit={handleConfirmBooking}
              className="space-y-4 bg-surface border border-hairline p-5"
            >
              <div className="space-y-1.5">
                <label className="text-xs text-charcoal-muted block">
                  Nombre y Apellido
                </label>
                <input
                  required
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Ej. Sofía Martínez"
                  className="w-full px-3 py-2.5 text-xs bg-cream border border-hairline focus:outline-none focus:border-gold"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-charcoal-muted block">
                  WhatsApp / Teléfono
                </label>
                <input
                  required
                  type="tel"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="+54 9 11 ..."
                  className="w-full px-3 py-2.5 text-xs bg-cream border border-hairline focus:outline-none focus:border-gold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs text-charcoal-muted block">
                    Fecha
                  </label>
                  <input
                    required
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-cream border border-hairline focus:outline-none focus:border-gold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-charcoal-muted block">
                    Horario
                  </label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-cream border border-hairline focus:outline-none focus:border-gold"
                  >
                    <option value="09:30">09:30 hs</option>
                    <option value="11:00">11:00 hs</option>
                    <option value="14:00">14:00 hs</option>
                    <option value="16:30">16:30 hs</option>
                    <option value="17:30">17:30 hs</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-charcoal-muted block">
                  Método de pago
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["En sucursal", "Transferencia", "Tarjeta"] as const).map(
                    (method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`py-2 px-2 text-xs border transition-colors cursor-pointer ${
                          paymentMethod === method
                            ? "bg-rose-soft border-gold text-charcoal font-medium"
                            : "bg-cream border-hairline text-charcoal-muted"
                        }`}
                      >
                        {method}
                      </button>
                    )
                  )}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && step !== "confirmed" && (
          <div className="p-6 bg-surface border-t border-hairline space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-charcoal-muted">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              {couponApplied && (
                <div className="flex justify-between text-[#3D6B58]">
                  <span>Cupón AURA10 (10%)</span>
                  <span className="tabular-nums">-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="pt-2 border-t border-hairline flex justify-between text-sm font-medium text-charcoal">
                <span>Total estimado</span>
                <span className="tabular-nums">{formatPrice(total)}</span>
              </div>
            </div>

            {step === "bag" ? (
              <button
                type="button"
                onClick={() => setStep("checkout")}
                className="w-full py-3.5 text-xs uppercase tracking-[0.16em] bg-gold text-surface hover:bg-charcoal transition-colors cursor-pointer"
              >
                Continuar a Fecha y Pago →
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep("bag")}
                  className="px-4 py-3 text-xs uppercase tracking-[0.14em] border border-hairline text-charcoal cursor-pointer"
                >
                  Volver
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-3 text-xs uppercase tracking-[0.16em] bg-charcoal text-cream hover:bg-gold transition-colors cursor-pointer"
                >
                  Confirmar Reserva
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
