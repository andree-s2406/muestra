"use client";

import React, { useState } from "react";
import { Plus, X } from "lucide-react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminCoupon, INITIAL_COUPONS } from "@/data/admin-mock-data";
import { formatPrice } from "@/data/mock-data";

export default function AdminCuponesPage() {
  const [coupons, setCoupons] = useState<AdminCoupon[]>(INITIAL_COUPONS);
  const [modalOpen, setModalOpen] = useState(false);

  const [newCode, setNewCode] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newDiscountType, setNewDiscountType] = useState<
    "percentage" | "fixed"
  >("percentage");
  const [newValue, setNewValue] = useState(15);
  const [newExpiresAt, setNewExpiresAt] = useState("28 Feb 2027");
  const [newMaxUses, setNewMaxUses] = useState(30);

  const toggleCoupon = (id: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    );
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = newCode.trim().toUpperCase().replace(/\s+/g, "");
    if (!code) return;
    const created: AdminCoupon = {
      id: `cp-${String(coupons.length + 1).padStart(2, "0")}`,
      code,
      description:
        newDescription.trim() || "Beneficio promocional para reservas online",
      discountType: newDiscountType,
      value: newValue,
      expiresAt: newExpiresAt.trim() || "31 Mar 2027",
      usedCount: 0,
      maxUses: newMaxUses,
      active: true,
    };
    setCoupons((prev) => [created, ...prev]);
    setModalOpen(false);
    setNewCode("");
    setNewDescription("");
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#FFFFFF] text-[#2F2223] flex flex-col lg:flex-row">
      <AdminSidebar activeSection="cupones" />

      <main className="flex-1 bg-[#FFFFFF] p-4 pb-24 sm:p-7 lg:overflow-y-auto lg:pb-16 space-y-6 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl text-[#2F2223] leading-tight">
              Cupones &amp; Promos
            </h1>
            <p className="text-xs text-[#8C7678] mt-0.5">
              Códigos promocionales, vigencia, límite de usos y estado en
              checkout
            </p>
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C48381] hover:bg-[#B06F6D] text-white text-xs font-medium transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-3.5 h-3.5" />
            Crear Cupón
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {coupons.map((coupon) => {
            const discountLabel =
              coupon.discountType === "percentage"
                ? `${coupon.value}% OFF`
                : `${formatPrice(coupon.value)} OFF`;
            const usagePct = Math.min(
              100,
              Math.round((coupon.usedCount / coupon.maxUses) * 100)
            );

            return (
              <div
                key={coupon.id}
                className="bg-white border border-[#EED3D1] rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  {/* Cabecera móvil en 2 líneas limpias (< sm) */}
                  <div className="sm:hidden space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-semibold tracking-wider text-[#2F2223] px-2.5 py-1 bg-[#F9ECEB] border border-[#EED3D1] rounded-md">
                        {coupon.code}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleCoupon(coupon.id)}
                        className="inline-flex items-center gap-2 shrink-0 cursor-pointer"
                      >
                        <span
                          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                            coupon.active ? "bg-[#C48381]" : "bg-[#E5DADA]"
                          }`}
                        >
                          <span
                            className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                              coupon.active ? "translate-x-4.5" : "translate-x-1"
                            }`}
                          />
                        </span>
                        <span
                          className={`text-[11px] font-medium ${
                            coupon.active ? "text-[#3B6E52]" : "text-[#8C7678]"
                          }`}
                        >
                          {coupon.active ? "Activo" : "Pausado"}
                        </span>
                      </button>
                    </div>
                    <p className="font-serif text-2xl text-[#C48381] whitespace-nowrap">
                      {discountLabel}
                    </p>
                    <p className="text-xs text-[#5A4647]">
                      {coupon.description}
                    </p>
                  </div>

                  {/* Cabecera escritorio intacta (sm+) */}
                  <div className="hidden sm:flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-sm font-semibold tracking-wider text-[#2F2223] px-2.5 py-1 bg-[#F9ECEB] border border-[#EED3D1] rounded-md">
                          {coupon.code}
                        </span>
                        <span className="font-serif text-xl text-[#C48381] whitespace-nowrap">
                          {discountLabel}
                        </span>
                      </div>
                      <p className="text-xs text-[#5A4647] mt-2">
                        {coupon.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleCoupon(coupon.id)}
                      className="inline-flex items-center gap-2 shrink-0 cursor-pointer"
                    >
                      <span
                        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                          coupon.active ? "bg-[#C48381]" : "bg-[#E5DADA]"
                        }`}
                      >
                        <span
                          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                            coupon.active ? "translate-x-4.5" : "translate-x-1"
                          }`}
                        />
                      </span>
                      <span
                        className={`text-[11px] font-medium ${
                          coupon.active ? "text-[#3B6E52]" : "text-[#8C7678]"
                        }`}
                      >
                        {coupon.active ? "Activo" : "Pausado"}
                      </span>
                    </button>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-[#F3E2E1]">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#8C7678]">
                        Vence: {coupon.expiresAt}
                      </span>
                      <span className="text-[#2F2223] font-medium tabular-nums">
                        {coupon.usedCount} / {coupon.maxUses} usos
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#F9ECEB] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#C48381] transition-all"
                        style={{ width: `${usagePct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Modal Crear Cupón */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#2F2223]/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white border border-[#EED3D1] rounded-2xl shadow-xl overflow-hidden">
            <div className="px-6 py-4 bg-[#F9ECEB] border-b border-[#EED3D1] flex items-center justify-between">
              <h2 className="font-serif text-xl text-[#2F2223]">Crear Cupón</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-[#5A4647] hover:text-[#2F2223] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCoupon} className="p-6 space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                  Código del cupón
                </label>
                <input
                  type="text"
                  required
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value.toUpperCase())}
                  placeholder="Ej. AURA20"
                  className="w-full px-3 py-2 text-xs font-mono uppercase bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                  Descripción
                </label>
                <input
                  type="text"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Ej. 20% OFF en tratamientos seleccionados"
                  className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Tipo de descuento
                  </label>
                  <select
                    value={newDiscountType}
                    onChange={(e) =>
                      setNewDiscountType(
                        e.target.value as "percentage" | "fixed"
                      )
                    }
                    className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  >
                    <option value="percentage">Porcentaje (%)</option>
                    <option value="fixed">Monto fijo ($)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Valor
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={newValue}
                    onChange={(e) => setNewValue(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Fecha de vencimiento
                  </label>
                  <input
                    type="text"
                    value={newExpiresAt}
                    onChange={(e) => setNewExpiresAt(e.target.value)}
                    placeholder="28 Feb 2027"
                    className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Límite de usos
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={newMaxUses}
                    onChange={(e) => setNewMaxUses(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-xs text-[#5A4647] border border-[#EED3D1] rounded-lg hover:bg-[#F9ECEB] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-medium bg-[#C48381] hover:bg-[#B06F6D] text-white rounded-lg cursor-pointer"
                >
                  Crear cupón
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
