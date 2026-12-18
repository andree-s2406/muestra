"use client";

import React, { useState } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { formatPrice } from "@/data/mock-data";

type PeriodKey = "Esta semana" | "Este mes" | "Trimestre";

interface PeriodData {
  totalRevenue: number;
  completedTurns: number;
  occupancyRate: number;
  recurrenceRate: number;
  dailyRevenue: Array<{ label: string; amount: number }>;
  topServices: Array<{
    name: string;
    category: string;
    bookings: number;
    revenue: number;
  }>;
  specialistOccupancy: Array<{
    name: string;
    specialty: string;
    pct: number;
    turns: number;
    tone: "rose" | "sage" | "blush";
  }>;
}

const METRICS_BY_PERIOD: Record<PeriodKey, PeriodData> = {
  "Esta semana": {
    totalRevenue: 1184000,
    completedTurns: 24,
    occupancyRate: 78,
    recurrenceRate: 68,
    dailyRevenue: [
      { label: "Mar", amount: 186000 },
      { label: "Mié", amount: 234000 },
      { label: "Jue", amount: 212000 },
      { label: "Vie", amount: 268000 },
      { label: "Sáb", amount: 284000 },
    ],
    topServices: [
      {
        name: "Balayage Couture & Gloss",
        category: "Color de pelo",
        bookings: 8,
        revenue: 760000,
      },
      {
        name: "Manicura Rusa & Kapping Nude",
        category: "Uñas",
        bookings: 7,
        revenue: 224000,
      },
      {
        name: "Alisado Orgánico de Seda",
        category: "Alisados",
        bookings: 5,
        revenue: 390000,
      },
      {
        name: "Lifting de Pestañas & Laminado",
        category: "Pestañas",
        bookings: 4,
        revenue: 116000,
      },
    ],
    specialistOccupancy: [
      {
        name: "Camila Vega",
        specialty: "Color & Alisados",
        pct: 84,
        turns: 10,
        tone: "rose",
      },
      {
        name: "Sofía Morales",
        specialty: "Uñas & Manicura",
        pct: 76,
        turns: 9,
        tone: "sage",
      },
      {
        name: "Valentina Ruiz",
        specialty: "Pestañas & Mirada",
        pct: 64,
        turns: 5,
        tone: "blush",
      },
    ],
  },
  "Este mes": {
    totalRevenue: 4690000,
    completedTurns: 96,
    occupancyRate: 81,
    recurrenceRate: 72,
    dailyRevenue: [
      { label: "Sem 1", amount: 1040000 },
      { label: "Sem 2", amount: 1180000 },
      { label: "Sem 3", amount: 1290000 },
      { label: "Sem 4", amount: 1180000 },
    ],
    topServices: [
      {
        name: "Balayage Couture & Gloss",
        category: "Color de pelo",
        bookings: 29,
        revenue: 2755000,
      },
      {
        name: "Manicura Rusa & Kapping Nude",
        category: "Uñas",
        bookings: 28,
        revenue: 896000,
      },
      {
        name: "Alisado Orgánico de Seda",
        category: "Alisados",
        bookings: 21,
        revenue: 1638000,
      },
      {
        name: "Lifting de Pestañas & Laminado",
        category: "Pestañas",
        bookings: 18,
        revenue: 522000,
      },
    ],
    specialistOccupancy: [
      {
        name: "Camila Vega",
        specialty: "Color & Alisados",
        pct: 87,
        turns: 41,
        tone: "rose",
      },
      {
        name: "Sofía Morales",
        specialty: "Uñas & Manicura",
        pct: 82,
        turns: 34,
        tone: "sage",
      },
      {
        name: "Valentina Ruiz",
        specialty: "Pestañas & Mirada",
        pct: 71,
        turns: 21,
        tone: "blush",
      },
    ],
  },
  Trimestre: {
    totalRevenue: 13840000,
    completedTurns: 284,
    occupancyRate: 79,
    recurrenceRate: 74,
    dailyRevenue: [
      { label: "Oct", amount: 4210000 },
      { label: "Nov", amount: 4940000 },
      { label: "Dic", amount: 4690000 },
    ],
    topServices: [
      {
        name: "Balayage Couture & Gloss",
        category: "Color de pelo",
        bookings: 86,
        revenue: 8170000,
      },
      {
        name: "Manicura Rusa & Kapping Nude",
        category: "Uñas",
        bookings: 84,
        revenue: 2688000,
      },
      {
        name: "Alisado Orgánico de Seda",
        category: "Alisados",
        bookings: 62,
        revenue: 4836000,
      },
      {
        name: "Lifting de Pestañas & Laminado",
        category: "Pestañas",
        bookings: 52,
        revenue: 1508000,
      },
    ],
    specialistOccupancy: [
      {
        name: "Camila Vega",
        specialty: "Color & Alisados",
        pct: 85,
        turns: 118,
        tone: "rose",
      },
      {
        name: "Sofía Morales",
        specialty: "Uñas & Manicura",
        pct: 79,
        turns: 102,
        tone: "sage",
      },
      {
        name: "Valentina Ruiz",
        specialty: "Pestañas & Mirada",
        pct: 72,
        turns: 64,
        tone: "blush",
      },
    ],
  },
};

const PERIODS: PeriodKey[] = ["Esta semana", "Este mes", "Trimestre"];

export default function AdminMetricasPage() {
  const [period, setPeriod] = useState<PeriodKey>("Esta semana");
  const data = METRICS_BY_PERIOD[period];

  const maxDaily = Math.max(...data.dailyRevenue.map((d) => d.amount));
  const maxBookings = Math.max(...data.topServices.map((s) => s.bookings));

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#FFFFFF] text-[#2F2223] flex flex-col lg:flex-row">
      <AdminSidebar activeSection="metricas" />

      <main className="flex-1 bg-[#FFFFFF] p-4 pb-24 sm:p-7 lg:overflow-y-auto lg:pb-16 space-y-5 sm:space-y-6 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl text-[#2F2223] leading-tight">
              Métricas &amp; Reportes
            </h1>
            <p className="text-xs text-[#8C7678] mt-0.5">
              Rendimiento del estudio, demanda por especialidad y ocupación de
              gabinetes
            </p>
          </div>

          {/* Selector de período */}
          <div className="inline-flex rounded-lg border border-[#EED3D1] bg-[#F9ECEB]/50 p-0.5 self-start sm:self-auto">
            {PERIODS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`px-3.5 py-1.5 text-xs rounded-md transition-colors cursor-pointer ${
                  period === p
                    ? "bg-[#C48381] text-white font-medium"
                    : "text-[#5A4647] hover:text-[#2F2223]"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* KPIs resumen (2x2 en móvil) */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white border border-[#EED3D1] rounded-xl p-3.5 sm:p-5">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#8C7678]">
              Ingresos totales
            </p>
            <p className="font-serif text-2xl sm:text-3xl text-[#2F2223] mt-1 sm:mt-1.5 tabular-nums">
              {formatPrice(data.totalRevenue)}
            </p>
          </div>
          <div className="bg-white border border-[#EED3D1] rounded-xl p-3.5 sm:p-5">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#8C7678]">
              Turnos completados
            </p>
            <p className="font-serif text-2xl sm:text-3xl text-[#2F2223] mt-1 sm:mt-1.5 tabular-nums">
              {data.completedTurns}
            </p>
          </div>
          <div className="bg-white border border-[#EED3D1] rounded-xl p-3.5 sm:p-5">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#8C7678]">
              Tasa de ocupación
            </p>
            <p className="font-serif text-2xl sm:text-3xl text-[#3B6E52] mt-1 sm:mt-1.5 tabular-nums">
              {data.occupancyRate}%
            </p>
          </div>
          <div className="bg-white border border-[#EED3D1] rounded-xl p-3.5 sm:p-5">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#8C7678]">
              Recurrencia de clientas
            </p>
            <p className="font-serif text-2xl sm:text-3xl text-[#C48381] mt-1 sm:mt-1.5 tabular-nums">
              {data.recurrenceRate}%
            </p>
          </div>
        </div>

        {/* Gráficos minimalistas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Ingresos por día */}
          <section className="lg:col-span-6 bg-white border border-[#EED3D1] rounded-xl p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
            <div>
              <h2 className="font-serif text-xl text-[#2F2223]">
                Ingresos por día
              </h2>
              <p className="text-xs text-[#8C7678] mt-0.5">
                Evolución de facturación en {period.toLowerCase()}
              </p>
            </div>

            <div className="mt-6 sm:mt-8 h-48 sm:h-52 flex items-end justify-between gap-2 sm:gap-4 px-1 border-b border-[#F3E2E1] pb-3">
              {data.dailyRevenue.map((item, idx) => {
                const heightPct = Math.max(
                  14,
                  Math.round((item.amount / maxDaily) * 100)
                );
                const barColor =
                  idx === data.dailyRevenue.length - 1
                    ? "bg-[#C48381]"
                    : idx % 2 === 0
                    ? "bg-[#EED3D1]"
                    : "bg-[#CBE3D3]";
                return (
                  <div
                    key={item.label}
                    className="flex-1 min-w-0 flex flex-col items-center justify-end h-full gap-1.5 sm:gap-2"
                  >
                    <span className="text-[9px] sm:text-[10px] text-[#5A4647] tabular-nums whitespace-nowrap">
                      {formatPrice(item.amount)}
                    </span>
                    <div
                      className={`w-full max-w-[30px] sm:max-w-[44px] rounded-t-lg transition-all ${barColor}`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                );
              })}
            </div>
            <div className="flex justify-between gap-2 sm:gap-4 px-1 pt-2.5">
              {data.dailyRevenue.map((item) => (
                <div
                  key={item.label}
                  className="flex-1 text-center text-xs text-[#5A4647]"
                >
                  {item.label}
                </div>
              ))}
            </div>
          </section>

          {/* Ocupación por especialista */}
          <section className="lg:col-span-6 bg-white border border-[#EED3D1] rounded-xl p-4 sm:p-6 space-y-6">
            <div>
              <h2 className="font-serif text-xl text-[#2F2223]">
                Ocupación por especialista
              </h2>
              <p className="text-xs text-[#8C7678] mt-0.5">
                Porcentaje de horas reservadas sobre agenda disponible
              </p>
            </div>

            <div className="space-y-5">
              {data.specialistOccupancy.map((sp) => {
                const fillClass =
                  sp.tone === "rose"
                    ? "bg-[#C48381]"
                    : sp.tone === "sage"
                    ? "bg-[#8FB89D]"
                    : "bg-[#E2B5B3]";
                return (
                  <div key={sp.name} className="space-y-2">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <div className="min-w-0">
                        <span className="font-medium text-[#2F2223] block sm:inline">
                          {sp.name}
                        </span>
                        <span className="text-[11px] sm:text-xs text-[#8C7678] block sm:inline sm:ml-2">
                          {sp.specialty}
                        </span>
                      </div>
                      <span className="font-medium text-[#2F2223] tabular-nums whitespace-nowrap shrink-0">
                        {sp.pct}% • {sp.turns} turnos
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#F9ECEB] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${fillClass}`}
                        style={{ width: `${sp.pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Servicios más reservados (ranking horizontal) */}
        <section className="bg-white border border-[#EED3D1] rounded-xl p-6 space-y-5">
          <div>
            <h2 className="font-serif text-xl text-[#2F2223]">
              Servicios más reservados
            </h2>
            <p className="text-xs text-[#8C7678] mt-0.5">
              Ranking horizontal por volumen de reservas e ingresos generados
            </p>
          </div>

          <div className="divide-y divide-[#F3E2E1]">
            {data.topServices.map((service, index) => {
              const widthPct = Math.round(
                (service.bookings / maxBookings) * 100
              );
              return (
                <div
                  key={service.name}
                  className="py-4 first:pt-1 last:pb-1 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
                >
                  <div className="md:col-span-4 flex items-center gap-3">
                    <span className="font-serif text-lg text-[#C48381] w-5 tabular-nums">
                      0{index + 1}
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[#2F2223]">
                        {service.name}
                      </p>
                      <p className="text-[11px] text-[#8C7678]">
                        {service.category}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <div className="h-2.5 w-full rounded-full bg-[#F9ECEB] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          index === 0
                            ? "bg-[#C48381]"
                            : index === 1
                            ? "bg-[#8FB89D]"
                            : "bg-[#EED3D1]"
                        }`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="md:col-span-3 flex md:justify-end items-center gap-4 text-xs tabular-nums">
                    <span className="text-[#5A4647]">
                      {service.bookings} reservas
                    </span>
                    <span className="font-medium text-[#2F2223]">
                      {formatPrice(service.revenue)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
