"use client";

import React, { useMemo, useState } from "react";
import { Plus, X } from "lucide-react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import {
  CashMovement,
  INITIAL_MOVEMENTS,
  PaymentMethod,
  PaymentStatus,
} from "@/data/admin-mock-data";
import { formatPrice } from "@/data/mock-data";

const PAYMENT_METHODS: Array<"Todos" | PaymentMethod> = [
  "Todos",
  "Efectivo",
  "Transferencia",
  "Tarjeta",
  "Mercado Pago",
];

const PAYMENT_STATUSES: Array<"Todos" | PaymentStatus> = [
  "Todos",
  "Pagado",
  "Seña",
  "Pendiente",
];

const STATUS_BADGE: Record<PaymentStatus, string> = {
  Pagado: "bg-[#EFF6F1] text-[#3B6E52] border-[#CBE3D3]",
  Seña: "bg-[#FAF0F0] text-[#9E5659] border-[#EED3D1]",
  Pendiente: "bg-[#FDF2EA] text-[#9A6B2F] border-[#F3D8C5]",
};

export default function AdminVentasPage() {
  const [movements, setMovements] =
    useState<CashMovement[]>(INITIAL_MOVEMENTS);
  const [methodFilter, setMethodFilter] = useState<"Todos" | PaymentMethod>(
    "Todos"
  );
  const [statusFilter, setStatusFilter] = useState<"Todos" | PaymentStatus>(
    "Todos"
  );
  const [modalOpen, setModalOpen] = useState(false);

  const [newType, setNewType] = useState<"Ingreso" | "Gasto">("Ingreso");
  const [newConcept, setNewConcept] = useState("");
  const [newClientOrProvider, setNewClientOrProvider] = useState("");
  const [newMethod, setNewMethod] = useState<PaymentMethod>("Transferencia");
  const [newStatus, setNewStatus] = useState<PaymentStatus>("Pagado");
  const [newAmount, setNewAmount] = useState(32000);

  const kpis = useMemo(() => {
    const ingresos = movements.filter((m) => m.type === "Ingreso");
    const dayIncome = ingresos
      .filter((m) => m.status === "Pagado" || m.status === "Seña")
      .reduce((acc, m) => acc + m.amount, 0);
    const deposits = ingresos
      .filter((m) => m.status === "Seña")
      .reduce((acc, m) => acc + m.amount, 0);
    const pending = ingresos
      .filter((m) => m.status === "Pendiente")
      .reduce((acc, m) => acc + m.amount, 0);
    const avgTicket =
      ingresos.length > 0
        ? Math.round(
            ingresos.reduce((acc, m) => acc + m.amount, 0) / ingresos.length
          )
        : 0;
    return { dayIncome, deposits, pending, avgTicket };
  }, [movements]);

  const filteredMovements = useMemo(() => {
    return movements.filter((m) => {
      if (methodFilter !== "Todos" && m.method !== methodFilter) return false;
      if (statusFilter !== "Todos" && m.status !== statusFilter) return false;
      return true;
    });
  }, [movements, methodFilter, statusFilter]);

  const markAsPaid = (id: string) => {
    setMovements((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: "Pagado" } : m))
    );
  };

  const handleCreateMovement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newConcept.trim() || newAmount <= 0) return;
    const created: CashMovement = {
      id: `MOV-${401 + movements.length}`,
      time: "15:10",
      concept: newConcept.trim(),
      clientOrProvider: newClientOrProvider.trim() || "Caja general",
      type: newType,
      method: newMethod,
      status: newType === "Gasto" ? "Pagado" : newStatus,
      amount: newAmount,
    };
    setMovements((prev) => [created, ...prev]);
    setModalOpen(false);
    setNewConcept("");
    setNewClientOrProvider("");
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#FFFFFF] text-[#2F2223] flex flex-col lg:flex-row">
      <AdminSidebar activeSection="ventas" />

      <main className="flex-1 bg-[#FFFFFF] p-4 pb-24 sm:p-7 lg:overflow-y-auto lg:pb-16 space-y-5 sm:space-y-6 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="font-serif text-3xl text-[#2F2223] leading-tight">
              Ventas &amp; Caja
            </h1>
            <p className="text-xs text-[#8C7678] mt-0.5">
              Movimientos diarios, señas cobradas, saldos pendientes y egresos
              del estudio
            </p>
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-lg bg-[#C48381] hover:bg-[#B06F6D] text-white text-[11px] sm:text-xs font-medium transition-colors cursor-pointer self-start sm:self-auto shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Registrar Movimiento / Gasto
          </button>
        </div>

        {/* 4 tarjetas KPI superiores (2x2 en móvil) */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white border border-[#EED3D1] rounded-xl p-3.5 sm:p-5">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#8C7678]">
              Ingresos del día
            </p>
            <p className="font-serif text-2xl sm:text-3xl text-[#2F2223] mt-1 sm:mt-1.5 tabular-nums">
              {formatPrice(kpis.dayIncome)}
            </p>
            <p className="text-[10px] sm:text-[11px] text-[#3B6E52] mt-0.5 sm:mt-1">
              Cobros y señas
            </p>
          </div>

          <div className="bg-white border border-[#EED3D1] rounded-xl p-3.5 sm:p-5">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#8C7678]">
              Señas cobradas
            </p>
            <p className="font-serif text-2xl sm:text-3xl text-[#2F2223] mt-1 sm:mt-1.5 tabular-nums">
              {formatPrice(kpis.deposits)}
            </p>
            <p className="text-[10px] sm:text-[11px] text-[#8C7678] mt-0.5 sm:mt-1">
              Reservas aseguradas
            </p>
          </div>

          <div className="bg-white border border-[#EED3D1] rounded-xl p-3.5 sm:p-5">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#8C7678]">
              Pendiente de cobro
            </p>
            <p className="font-serif text-2xl sm:text-3xl text-[#9A6B2F] mt-1 sm:mt-1.5 tabular-nums">
              {formatPrice(kpis.pending)}
            </p>
            <p className="text-[10px] sm:text-[11px] text-[#8C7678] mt-0.5 sm:mt-1">
              Saldos de sesión
            </p>
          </div>

          <div className="bg-white border border-[#EED3D1] rounded-xl p-3.5 sm:p-5">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#8C7678]">
              Ticket promedio
            </p>
            <p className="font-serif text-2xl sm:text-3xl text-[#2F2223] mt-1 sm:mt-1.5 tabular-nums">
              {formatPrice(kpis.avgTicket)}
            </p>
            <p className="text-[10px] sm:text-[11px] text-[#8C7678] mt-0.5 sm:mt-1">
              Por atención
            </p>
          </div>
        </div>

        {/* Filtros móviles compactos en 1 fila (2 selectores) */}
        <div className="lg:hidden grid grid-cols-2 gap-2.5">
          <div className="relative">
            <select
              aria-label="Filtrar por medio de pago"
              value={methodFilter}
              onChange={(e) =>
                setMethodFilter(e.target.value as "Todos" | PaymentMethod)
              }
              className="w-full appearance-none bg-white border border-[#EED3D1] rounded-lg pl-3 pr-7 py-2 text-xs text-[#2F2223] focus:outline-none focus:border-[#C48381]"
            >
              {PAYMENT_METHODS.map((m) => (
                <option key={`m-${m}`} value={m}>
                  Medio: {m}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-[#8C7678]"
            >
              ▾
            </span>
          </div>

          <div className="relative">
            <select
              aria-label="Filtrar por estado"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "Todos" | PaymentStatus)
              }
              className="w-full appearance-none bg-white border border-[#EED3D1] rounded-lg pl-3 pr-7 py-2 text-xs text-[#2F2223] focus:outline-none focus:border-[#C48381]"
            >
              {PAYMENT_STATUSES.map((st) => (
                <option key={`s-${st}`} value={st}>
                  Estado: {st}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-[#8C7678]"
            >
              ▾
            </span>
          </div>
        </div>

        {/* Filtros escritorio intactos (lg+) */}
        <div className="hidden lg:flex lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] uppercase tracking-wider text-[#8C7678] mr-1">
              Medio:
            </span>
            {PAYMENT_METHODS.map((method) => {
              const active = methodFilter === method;
              return (
                <button
                  key={method}
                  type="button"
                  onClick={() => setMethodFilter(method)}
                  className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#C48381] text-white border-[#C48381] font-medium"
                      : "bg-white text-[#5A4647] border-[#EED3D1] hover:border-[#C48381]"
                  }`}
                >
                  {method}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] uppercase tracking-wider text-[#8C7678] mr-1">
              Estado:
            </span>
            {PAYMENT_STATUSES.map((st) => {
              const active = statusFilter === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#C48381] text-white border-[#C48381] font-medium"
                      : "bg-white text-[#5A4647] border-[#EED3D1] hover:border-[#C48381]"
                  }`}
                >
                  {st}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tarjetas de movimientos en móvil (< lg) */}
        <div className="lg:hidden space-y-2.5">
          {filteredMovements.length === 0 ? (
            <div className="bg-white border border-[#EED3D1] rounded-xl p-6 text-center text-xs text-[#8C7678]">
              No hay movimientos con los filtros seleccionados.
            </div>
          ) : (
            filteredMovements.map((mov) => (
              <article
                key={`mob-${mov.id}`}
                className="bg-white border border-[#EED3D1] rounded-xl p-3.5 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium text-sm text-[#2F2223] leading-snug">
                    {mov.concept}
                  </p>
                  <span
                    className={`text-sm font-medium tabular-nums shrink-0 ${
                      mov.type === "Gasto"
                        ? "text-[#9E5659]"
                        : "text-[#3B6E52]"
                    }`}
                  >
                    {mov.type === "Gasto" ? "− " : "+ "}
                    {formatPrice(mov.amount)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 text-[11px] text-[#8C7678]">
                  <span className="truncate">
                    {mov.time} • {mov.clientOrProvider} • {mov.method}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    {mov.status === "Pendiente" && (
                      <button
                        type="button"
                        onClick={() => markAsPaid(mov.id)}
                        className="text-[11px] font-medium text-[#C48381] underline underline-offset-2 cursor-pointer"
                      >
                        Cobrar
                      </button>
                    )}
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] border ${
                        STATUS_BADGE[mov.status]
                      }`}
                    >
                      {mov.status}
                    </span>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Tabla de movimientos escritorio intacta (lg+) */}
        <div className="hidden lg:block bg-white border border-[#EED3D1] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EED3D1] bg-[#F9ECEB]/40 text-[11px] uppercase tracking-wider text-[#8C7678]">
                  <th className="py-3 px-4 font-medium">Hora</th>
                  <th className="py-3 px-4 font-medium">Concepto</th>
                  <th className="py-3 px-4 font-medium">Cliente / Proveedor</th>
                  <th className="py-3 px-4 font-medium">Medio de pago</th>
                  <th className="py-3 px-4 font-medium">Estado</th>
                  <th className="py-3 px-4 font-medium text-right">Monto</th>
                  <th className="py-3 px-4 font-medium text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3E2E1] text-xs">
                {filteredMovements.map((mov) => (
                  <tr
                    key={mov.id}
                    className="hover:bg-[#F9ECEB]/20 transition-colors"
                  >
                    <td className="py-3.5 px-4 text-[#8C7678] tabular-nums">
                      {mov.time}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-medium text-[#2F2223]">
                        {mov.concept}
                      </span>
                      {mov.type === "Gasto" && (
                        <span className="ml-2 text-[10px] uppercase tracking-wider text-[#9E5659]">
                          Gasto
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-[#5A4647]">
                      {mov.clientOrProvider}
                    </td>
                    <td className="py-3.5 px-4 text-[#5A4647]">{mov.method}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] border ${
                          STATUS_BADGE[mov.status]
                        }`}
                      >
                        {mov.status}
                      </span>
                    </td>
                    <td
                      className={`py-3.5 px-4 text-right font-medium tabular-nums ${
                        mov.type === "Gasto"
                          ? "text-[#9E5659]"
                          : "text-[#2F2223]"
                      }`}
                    >
                      {mov.type === "Gasto" ? "− " : ""}
                      {formatPrice(mov.amount)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {mov.status === "Pendiente" ? (
                        <button
                          type="button"
                          onClick={() => markAsPaid(mov.id)}
                          className="text-xs font-medium text-[#C48381] hover:text-[#2F2223] cursor-pointer"
                        >
                          Marcar pagado
                        </button>
                      ) : (
                        <span className="text-[11px] text-[#8C7678]">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Modal Registrar Movimiento / Gasto */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#2F2223]/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white border border-[#EED3D1] rounded-2xl shadow-xl overflow-hidden">
            <div className="px-6 py-4 bg-[#F9ECEB] border-b border-[#EED3D1] flex items-center justify-between">
              <h2 className="font-serif text-xl text-[#2F2223]">
                Registrar Movimiento
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-[#5A4647] hover:text-[#2F2223] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateMovement} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {(["Ingreso", "Gasto"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setNewType(t)}
                    className={`py-2 text-xs rounded-lg border transition-colors cursor-pointer ${
                      newType === t
                        ? "bg-[#C48381] text-white border-[#C48381] font-medium"
                        : "bg-white text-[#5A4647] border-[#EED3D1]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                  Concepto
                </label>
                <input
                  type="text"
                  required
                  value={newConcept}
                  onChange={(e) => setNewConcept(e.target.value)}
                  placeholder={
                    newType === "Ingreso"
                      ? "Ej. Sérum Capilar Brillo de Seda"
                      : "Ej. Insumos desechables"
                  }
                  className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                  {newType === "Ingreso" ? "Cliente" : "Proveedor"}
                </label>
                <input
                  type="text"
                  value={newClientOrProvider}
                  onChange={(e) => setNewClientOrProvider(e.target.value)}
                  placeholder="Nombre o razón social"
                  className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Medio
                  </label>
                  <select
                    value={newMethod}
                    onChange={(e) =>
                      setNewMethod(e.target.value as PaymentMethod)
                    }
                    className="w-full px-2 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  >
                    <option value="Efectivo">Efectivo</option>
                    <option value="Transferencia">Transferencia</option>
                    <option value="Tarjeta">Tarjeta</option>
                    <option value="Mercado Pago">Mercado Pago</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Estado
                  </label>
                  <select
                    value={newType === "Gasto" ? "Pagado" : newStatus}
                    disabled={newType === "Gasto"}
                    onChange={(e) =>
                      setNewStatus(e.target.value as PaymentStatus)
                    }
                    className="w-full px-2 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  >
                    <option value="Pagado">Pagado</option>
                    <option value="Seña">Seña</option>
                    <option value="Pendiente">Pendiente</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Monto ($)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={newAmount}
                    onChange={(e) => setNewAmount(Number(e.target.value))}
                    className="w-full px-2.5 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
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
                  Registrar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
