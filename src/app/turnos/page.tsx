"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Diseno1Navbar } from "@/components/diseno-1/Navbar";
import { Diseno1Footer } from "@/components/diseno-1/Footer";
import { DesignSwitcher } from "@/components/layout/DesignSwitcher";
import { SPECIALISTS, TREATMENTS, formatPrice } from "@/data/mock-data";
import { useAuth } from "@/context/AuthContext";
import { ServiceCategory } from "@/types";

const CATEGORIES: Array<"Todos" | ServiceCategory> = [
  "Todos",
  "Color de pelo",
  "Alisados",
  "Uñas",
  "Pestañas",
];

const AVAILABLE_DATES = [
  { iso: "2026-12-16", label: "Hoy • Mié 16 Dic" },
  { iso: "2026-12-17", label: "Jue 17 Dic" },
  { iso: "2026-12-18", label: "Vie 18 Dic" },
  { iso: "2026-12-19", label: "Sáb 19 Dic" },
  { iso: "2026-12-22", label: "Mar 22 Dic" },
];

const TIME_SLOTS = ["09:30", "11:00", "14:00", "15:30", "17:00", "18:30"];

export default function PublicTurnosPage() {
  const { user, bookAppointment } = useAuth();
  const [categoryFilter, setCategoryFilter] = useState<
    "Todos" | ServiceCategory
  >("Todos");
  const [selectedTreatmentId, setSelectedTreatmentId] = useState(
    TREATMENTS[0].id
  );
  const [selectedSpecialistId, setSelectedSpecialistId] = useState(
    SPECIALISTS[0].id
  );
  const [selectedDate, setSelectedDate] = useState(AVAILABLE_DATES[1].iso);
  const [selectedTime, setSelectedTime] = useState("15:30");

  const [clientName, setClientName] = useState(user?.name ?? "");
  const [clientPhone, setClientPhone] = useState(user?.phone ?? "");
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const filteredTreatments =
    categoryFilter === "Todos"
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === categoryFilter);

  const selectedTreatment =
    TREATMENTS.find((t) => t.id === selectedTreatmentId) ?? TREATMENTS[0];
  const selectedSpecialist =
    SPECIALISTS.find((s) => s.id === selectedSpecialistId) ?? SPECIALISTS[0];

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const created = bookAppointment({
      date: selectedDate,
      startTime: selectedTime,
      service: selectedTreatment.name,
      specialist: selectedSpecialist.name,
      price: selectedTreatment.price,
    });
    setConfirmedId(created.id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F2] text-[#2C2A29] overflow-x-clip">
      <Diseno1Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 lg:px-14 pt-24 sm:pt-28 pb-10 sm:pb-14 space-y-10">
        <div className="space-y-2 border-b border-[#C5A059]/40 pb-6">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
            RESERVA ONLINE • SEDE RECOLETA
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2C2A29] leading-tight">
            Agenda tu turno
          </h1>
          <p className="text-sm text-[#5C5552] max-w-xl">
            Elige el tratamiento, la especialista y el horario disponible en el
            estudio.
          </p>
        </div>

        {confirmedId ? (
          <section className="bg-white border border-[#C5A059]/50 rounded-2xl p-7 sm:p-10 max-w-2xl space-y-5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C5A059]">
              SOLICITUD CONFIRMADA • {confirmedId}
            </p>
            <h2 className="font-serif text-3xl text-[#2C2A29]">
              Tu turno quedó reservado
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#C5A059]/30 text-sm">
              <div>
                <p className="text-xs text-[#5C5552]">Tratamiento</p>
                <p className="font-medium text-[#2C2A29] mt-0.5">
                  {selectedTreatment.name}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5C5552]">Especialista</p>
                <p className="font-medium text-[#2C2A29] mt-0.5">
                  {selectedSpecialist.name}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5C5552]">Fecha y hora</p>
                <p className="font-medium text-[#2C2A29] mt-0.5 tabular-nums">
                  {selectedDate} • {selectedTime} hs
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5C5552]">Valor estimado</p>
                <p className="font-medium text-[#2C2A29] mt-0.5 tabular-nums">
                  {formatPrice(selectedTreatment.price)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href={user ? "/cuenta" : "/cuenta/ingresar"}
                className="px-6 py-3 rounded-full bg-[#2C2A29] text-[#FAF6F2] text-xs uppercase tracking-[0.15em] font-medium hover:bg-[#3d3a39] transition-colors"
              >
                {user ? "Ver en Mi Cuenta →" : "Ingresar a Mi Cuenta →"}
              </Link>
              <button
                type="button"
                onClick={() => setConfirmedId(null)}
                className="text-xs uppercase tracking-[0.14em] text-[#2C2A29] border-b border-[#C5A059] pb-0.5 cursor-pointer"
              >
                Agendar otro turno
              </button>
            </div>
          </section>
        ) : (
          <form
            onSubmit={handleConfirm}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Columna izquierda: selección de servicio, especialista y horario */}
            <div className="lg:col-span-8 space-y-8">
              {/* 1. Servicio */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h2 className="font-serif text-2xl text-[#2C2A29]">
                    1. Elige el tratamiento
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategoryFilter(cat)}
                        className={`px-3 py-1 rounded-full text-xs border transition-colors cursor-pointer ${
                          categoryFilter === cat
                            ? "bg-[#2C2A29] text-[#FAF6F2] border-[#2C2A29]"
                            : "bg-white text-[#5C5552] border-[#C5A059]/40 hover:border-[#C5A059]"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {filteredTreatments.map((t) => {
                    const active = selectedTreatmentId === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setSelectedTreatmentId(t.id)}
                        className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                          active
                            ? "bg-[#F6EFEA] border-[#C5A059]"
                            : "bg-white border-[#C5A059]/30 hover:border-[#C5A059]"
                        }`}
                      >
                        <p className="text-[10px] uppercase tracking-[0.16em] text-[#C5A059]">
                          {t.category} • {t.durationMinutes} min
                        </p>
                        <p className="font-serif text-lg text-[#2C2A29] mt-0.5">
                          {t.name}
                        </p>
                        <p className="text-xs font-medium text-[#2C2A29] mt-1.5 tabular-nums">
                          {formatPrice(t.price)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Especialista */}
              <div className="space-y-4">
                <h2 className="font-serif text-2xl text-[#2C2A29]">
                  2. Elige especialista
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {SPECIALISTS.map((sp) => {
                    const active = selectedSpecialistId === sp.id;
                    return (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => setSelectedSpecialistId(sp.id)}
                        className={`text-left p-4 rounded-xl border transition-colors cursor-pointer flex items-center gap-3 ${
                          active
                            ? "bg-[#F6EFEA] border-[#C5A059]"
                            : "bg-white border-[#C5A059]/30 hover:border-[#C5A059]"
                        }`}
                      >
                        <span className="w-10 h-10 rounded-full bg-[#FAF6F2] border border-[#C5A059]/50 font-serif text-sm flex items-center justify-center shrink-0">
                          {sp.initials}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-[#2C2A29]">
                            {sp.name}
                          </p>
                          <p className="text-[11px] text-[#5C5552]">
                            {sp.specialty}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Fecha y hora */}
              <div className="space-y-4">
                <h2 className="font-serif text-2xl text-[#2C2A29]">
                  3. Fecha y horario
                </h2>
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_DATES.map((d) => {
                    const active = selectedDate === d.iso;
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        onClick={() => setSelectedDate(d.iso)}
                        className={`px-3.5 py-2 rounded-xl text-xs border transition-colors cursor-pointer ${
                          active
                            ? "bg-[#2C2A29] text-[#FAF6F2] border-[#2C2A29]"
                            : "bg-white text-[#2C2A29] border-[#C5A059]/40 hover:border-[#C5A059]"
                        }`}
                      >
                        {d.label}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-1">
                  {TIME_SLOTS.map((slot) => {
                    const active = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`py-2.5 rounded-xl text-xs font-medium border tabular-nums transition-colors cursor-pointer ${
                          active
                            ? "bg-[#C5A059] text-[#2C2A29] border-[#C5A059]"
                            : "bg-white text-[#2C2A29] border-[#C5A059]/35 hover:border-[#C5A059]"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Columna derecha: resumen y datos del cliente */}
            <aside className="lg:col-span-4 bg-white border border-[#C5A059]/45 rounded-2xl p-6 space-y-5 lg:sticky lg:top-24">
              <div className="border-b border-[#C5A059]/30 pb-4">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A059]">
                  TU RESERVA
                </p>
                <h3 className="font-serif text-2xl text-[#2C2A29] mt-1">
                  {selectedTreatment.name}
                </h3>
                <p className="text-xs text-[#5C5552] mt-1">
                  {selectedSpecialist.name} • {selectedDate} • {selectedTime} hs
                </p>
                <p className="text-lg font-medium text-[#2C2A29] mt-3 tabular-nums">
                  {formatPrice(selectedTreatment.price)}
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#5C5552] mb-1">
                    Nombre y apellido
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName || user?.name || ""}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Ej. Valeria Mendoza"
                    className="w-full px-3 py-2.5 text-xs bg-[#FAF6F2]/60 border border-[#C5A059]/40 rounded-lg focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#5C5552] mb-1">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    value={clientPhone || user?.phone || ""}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="+54 9 11 ..."
                    className="w-full px-3 py-2.5 text-xs bg-[#FAF6F2]/60 border border-[#C5A059]/40 rounded-lg focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#2C2A29] text-[#FAF6F2] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#3d3a39] transition-colors cursor-pointer"
              >
                Confirmar turno →
              </button>
            </aside>
          </form>
        )}
      </main>

      <Diseno1Footer />
      <DesignSwitcher />
    </div>
  );
}
