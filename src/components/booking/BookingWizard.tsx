"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Diseno1Navbar } from "@/components/diseno-1/Navbar";
import { Diseno1Footer } from "@/components/diseno-1/Footer";
import { Diseno2Navbar } from "@/components/diseno-2/Navbar";
import { Diseno2Footer } from "@/components/diseno-2/Footer";
import { Diseno3Navbar } from "@/components/diseno-3/Navbar";
import { Diseno3Footer } from "@/components/diseno-3/Footer";
import { DesignSwitcher } from "@/components/layout/DesignSwitcher";
import { SPECIALISTS, TREATMENTS, formatPrice } from "@/data/mock-data";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { ServiceCategory } from "@/types";

export type WizardTheme = "diseno-1" | "diseno-2" | "diseno-3";

const CATEGORIES: Array<"Todos" | ServiceCategory> = [
  "Todos",
  "Color de pelo",
  "Alisados",
  "Uñas",
  "Pestañas",
];

// 4 fechas pares para evitar filas sueltas en móvil (2x2) y PC (4 cols)
const AVAILABLE_DATES = [
  { iso: "2026-12-16", label: "Hoy • Mié 16", short: "Mié 16 Dic" },
  { iso: "2026-12-17", label: "Jue 17 Dic", short: "Jue 17 Dic" },
  { iso: "2026-12-18", label: "Vie 18 Dic", short: "Vie 18 Dic" },
  { iso: "2026-12-19", label: "Sáb 19 Dic", short: "Sáb 19 Dic" },
];

const TIME_SLOTS = ["09:30", "11:00", "14:00", "15:30", "17:00", "18:30"];

function formatReadableDate(iso: string): string {
  const found = AVAILABLE_DATES.find((d) => d.iso === iso);
  return found ? found.short : iso;
}

function getSpecialistsForCategory(category: ServiceCategory) {
  if (category === "Color de pelo" || category === "Alisados") {
    return SPECIALISTS.filter((s) => s.id === "sp-1");
  }
  if (category === "Uñas") {
    return SPECIALISTS.filter((s) => s.id === "sp-2");
  }
  if (category === "Pestañas") {
    return SPECIALISTS.filter((s) => s.id === "sp-3");
  }
  return SPECIALISTS;
}

interface ScheduledDraft {
  treatmentId: string;
  treatmentName: string;
  price: number;
  specialistId: string;
  specialistName: string;
  date: string;
  time: string;
}

const STEP_LABELS = [
  { num: 1, label: "Tratamiento" },
  { num: 2, label: "Especialista" },
  { num: 3, label: "Fecha y hora" },
  { num: 4, label: "Confirmar" },
];

export function BookingWizard({
  theme,
  initialTreatmentId,
}: {
  theme: WizardTheme;
  initialTreatmentId?: string | null;
}) {
  const { user, bookAppointment } = useAuth();
  const { items, clearCart } = useCart();

  const isD1 = theme === "diseno-1";
  const isD2 = theme === "diseno-2";

  const validInitialTreatment = initialTreatmentId
    ? TREATMENTS.find((t) => t.id === initialTreatmentId)
    : undefined;

  const cartServices = useMemo(
    () => items.filter((i) => i.kind === "service"),
    [items]
  );

  const hasCartServices = cartServices.length > 0;
  const [cartIndex, setCartIndex] = useState(0);
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3 | 4>(() =>
    hasCartServices || validInitialTreatment ? 2 : 1
  );
  const [scheduledDrafts, setScheduledDrafts] = useState<ScheduledDraft[]>([]);

  const currentCartService = hasCartServices
    ? cartServices[cartIndex] ?? cartServices[0]
    : null;

  const [categoryFilter, setCategoryFilter] = useState<
    "Todos" | ServiceCategory
  >("Todos");
  const [manualTreatmentId, setManualTreatmentId] = useState(
    validInitialTreatment?.id ?? TREATMENTS[0].id
  );

  const effectiveTreatmentId = hasCartServices
    ? currentCartService?.id ?? manualTreatmentId
    : manualTreatmentId;

  const selectedTreatment =
    TREATMENTS.find((t) => t.id === effectiveTreatmentId) ?? TREATMENTS[0];

  const availableSpecialists = useMemo(
    () => getSpecialistsForCategory(selectedTreatment.category),
    [selectedTreatment.category]
  );

  const [selectedSpecialistId, setSelectedSpecialistId] = useState(
    availableSpecialists[0]?.id ?? SPECIALISTS[0].id
  );
  const effectiveSpecialist =
    availableSpecialists.find((s) => s.id === selectedSpecialistId) ??
    availableSpecialists[0] ??
    SPECIALISTS[0];

  const [selectedDate, setSelectedDate] = useState(AVAILABLE_DATES[1].iso);
  const [selectedTime, setSelectedTime] = useState("15:30");

  const [clientName, setClientName] = useState(user?.name ?? "");
  const [clientPhone, setClientPhone] = useState(user?.phone ?? "");
  const [confirmedReservations, setConfirmedReservations] = useState<
    Array<{ id: string } & ScheduledDraft>
  >([]);

  const filteredTreatments =
    categoryFilter === "Todos"
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === categoryFilter);

  const currentDraft: ScheduledDraft = {
    treatmentId: selectedTreatment.id,
    treatmentName: selectedTreatment.name,
    price: selectedTreatment.price,
    specialistId: effectiveSpecialist.id,
    specialistName: effectiveSpecialist.name,
    date: selectedDate,
    time: selectedTime,
  };

  const allDraftsToConfirm = hasCartServices
    ? [...scheduledDrafts, currentDraft]
    : [currentDraft];

  const totalPrice = allDraftsToConfirm.reduce((acc, d) => acc + d.price, 0);
  const hasMoreCartServices =
    hasCartServices && cartIndex < cartServices.length - 1;

  const handleNextCartService = () => {
    setScheduledDrafts((prev) => [...prev, currentDraft]);
    setCartIndex((i) => i + 1);
    setWizardStep(2);
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const createdList = allDraftsToConfirm.map((draft) => {
      const created = bookAppointment({
        date: draft.date,
        startTime: draft.time,
        service: draft.treatmentName,
        specialist: draft.specialistName,
        price: draft.price,
      });
      return { id: created.id, ...draft };
    });
    if (hasCartServices) {
      clearCart();
    }
    setConfirmedReservations(createdList);
  };

  // Tokens de color según diseño activo (Diseño 1, Diseño 2 o Diseño 3)
  const palette = isD1
    ? {
        pageBg: "bg-[#FAF6F2] text-[#2C2A29]",
        mainPad: "pt-24 sm:pt-28 pb-28 md:pb-16",
        eyebrow: "text-[#C5A059]",
        muted: "text-[#5C5552]",
        border: "border-[#C5A059]/40",
        progressTrack: "bg-[#EEDFD0]",
        progressFill: "bg-[#C5A059]",
        activeCard: "bg-[#F6EFEA] border-[#C5A059]",
        idleCard: "bg-white border-[#C5A059]/35 hover:border-[#C5A059]",
        primaryBtn:
          "bg-[#C5A059] text-[#2C2A29] hover:bg-[#b59049] rounded-full",
        activePill: "bg-[#2C2A29] text-[#FAF6F2] border-[#2C2A29]",
        idlePill:
          "bg-white text-[#5C5552] border-[#C5A059]/40 hover:border-[#C5A059]",
        inputBg: "bg-[#FAF6F2]/70 border-[#C5A059]/45 focus:border-[#C5A059]",
        avatarBg: "bg-[#FAF6F2] border-[#C5A059]/50 text-[#2C2A29]",
        linkUnderline: "border-[#C5A059]",
      }
    : isD2
      ? {
          pageBg: "bg-[#FAF6F2] text-[#2C2A29]",
          mainPad: "pt-24 sm:pt-28 pb-28 md:pb-16",
          eyebrow: "text-[#C5A059]",
          muted: "text-[#5C5552]",
          border: "border-[#C5A059]/45",
          progressTrack: "bg-[#F4E6DF]",
          progressFill: "bg-[#7D4E4A]",
          activeCard: "bg-[#F4E6DF]/70 border-[#C5A059]",
          idleCard: "bg-white border-[#C5A059]/35 hover:border-[#C5A059]",
          primaryBtn:
            "bg-[#7D4E4A] text-[#FAF6F2] hover:bg-[#663E3B] rounded",
          activePill: "bg-[#7D4E4A] text-[#FAF6F2] border-[#7D4E4A]",
          idlePill:
            "bg-white text-[#5C5552] border-[#C5A059]/40 hover:border-[#C5A059]",
          inputBg: "bg-[#FAF6F2]/70 border-[#C5A059]/45 focus:border-[#7D4E4A]",
          avatarBg: "bg-[#F4E6DF] border-[#C5A059]/50 text-[#2C2A29]",
          linkUnderline: "border-[#C5A059]",
        }
      : {
          pageBg: "bg-[#FFFFFF] text-[#2F2223]",
          mainPad: "pt-8 sm:pt-12 pb-28 md:pb-16",
          eyebrow: "text-[#C48381]",
          muted: "text-[#2F2223]/70",
          border: "border-[#D4A3A0]/50",
          progressTrack: "bg-[#F7E7E6]",
          progressFill: "bg-[#C48381]",
          activeCard: "bg-[#F7E7E6]/60 border-[#C48381]",
          idleCard: "bg-white border-[#D4A3A0]/40 hover:border-[#C48381]",
          primaryBtn:
            "bg-[#C48381] text-[#FFFFFF] hover:bg-[#B06F6D] rounded-full",
          activePill: "bg-[#C48381] text-[#FFFFFF] border-[#C48381]",
          idlePill:
            "bg-white text-[#2F2223]/75 border-[#D4A3A0]/45 hover:border-[#C48381]",
          inputBg: "bg-[#FAF6F2]/60 border-[#D4A3A0]/50 focus:border-[#C48381]",
          avatarBg: "bg-[#F7E7E6] border-[#D4A3A0]/60 text-[#2F2223]",
          linkUnderline: "border-[#D4A3A0]",
        };

  const progressPct = (wizardStep / 4) * 100;

  return (
    <div className={`min-h-screen flex flex-col overflow-x-clip ${palette.pageBg}`}>
      {isD1 ? <Diseno1Navbar /> : isD2 ? <Diseno2Navbar /> : <Diseno3Navbar />}

      <main
        className={`flex-1 max-w-4xl w-full mx-auto px-5 sm:px-8 ${palette.mainPad} space-y-7`}
      >
        {/* Cabecera */}
        <div className={`space-y-2 border-b ${palette.border} pb-5`}>
          <Link
            href={`/${theme}`}
            className={`inline-block text-xs ${palette.muted} hover:text-current transition-colors pb-1`}
          >
            ← Volver al inicio
          </Link>
          <p className={`text-[11px] uppercase tracking-[0.22em] ${palette.eyebrow}`}>
            RESERVA ONLINE • SEDE RECOLETA
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal leading-tight">
            Agenda tu turno
          </h1>
          {(hasCartServices || validInitialTreatment) &&
            confirmedReservations.length === 0 && (
              <p className={`text-xs sm:text-sm ${palette.muted}`}>
                {hasCartServices
                  ? `Servicio ${cartIndex + 1} de ${cartServices.length}: `
                  : "Tratamiento seleccionado: "}
                <span className="font-medium text-current">
                  {selectedTreatment.name}
                </span>{" "}
                ({selectedTreatment.durationMinutes} min •{" "}
                {formatPrice(selectedTreatment.price)})
              </p>
            )}
        </div>

        {/* Barra de progreso limpia */}
        {confirmedReservations.length === 0 && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {STEP_LABELS.map((s) => {
                const isCurrent = wizardStep === s.num;
                const isDone = wizardStep > s.num;
                return (
                  <div
                    key={s.num}
                    className={`flex items-center gap-1.5 whitespace-nowrap ${
                      isCurrent
                        ? "font-medium"
                        : isDone
                          ? palette.eyebrow
                          : `${palette.muted} opacity-60`
                    }`}
                  >
                    <span className="tabular-nums">{s.num}</span>
                    <span>{s.label}</span>
                  </div>
                );
              })}
            </div>
            <div className={`h-0.5 w-full rounded-full ${palette.progressTrack}`}>
              <div
                className={`h-full rounded-full transition-all duration-300 ${palette.progressFill}`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Pantalla de confirmación final */}
        {confirmedReservations.length > 0 ? (
          <section
            className={`bg-white border ${palette.border} rounded-2xl p-6 sm:p-10 space-y-5`}
          >
            <p className={`text-[11px] uppercase tracking-[0.2em] ${palette.eyebrow}`}>
              RESERVA CONFIRMADA • {confirmedReservations[0].id}
            </p>
            <h2 className="font-serif text-3xl font-normal">
              {confirmedReservations.length > 1
                ? "Tus turnos quedaron reservados"
                : "Tu turno quedó reservado"}
            </h2>

            <div className={`divide-y ${palette.border} border-y ${palette.border}`}>
              {confirmedReservations.map((res) => (
                <div
                  key={res.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                >
                  <div>
                    <p className="font-medium">{res.treatmentName}</p>
                    <p className={`text-xs ${palette.muted}`}>
                      {res.specialistName} • {formatReadableDate(res.date)} •{" "}
                      {res.time} hs
                    </p>
                  </div>
                  <span className="font-medium tabular-nums">
                    {formatPrice(res.price)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href={user ? "/cuenta" : "/cuenta/ingresar"}
                className={`px-6 py-3 text-xs uppercase tracking-[0.15em] font-medium transition-colors ${palette.primaryBtn}`}
              >
                {user ? "Ver en Mi Cuenta →" : "Ingresar a Mi Cuenta →"}
              </Link>
              <button
                type="button"
                onClick={() => {
                  setConfirmedReservations([]);
                  setScheduledDrafts([]);
                  setCartIndex(0);
                  setWizardStep(1);
                }}
                className={`text-xs uppercase tracking-[0.14em] border-b ${palette.linkUnderline} pb-0.5 cursor-pointer`}
              >
                Agendar otro turno
              </button>
            </div>
          </section>
        ) : (
          <div className="space-y-6">
            {/* PASO 1 — Elige el tratamiento (solo si el carrito está vacío) */}
            {wizardStep === 1 && !hasCartServices && (
              <section className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h2 className="font-serif text-2xl font-normal">
                    Elige el tratamiento
                  </h2>

                  {/* Dropdown compacto en móvil */}
                  <div className="md:hidden">
                    <div className="relative">
                      <select
                        aria-label="Filtrar categoría de servicio"
                        value={categoryFilter}
                        onChange={(e) =>
                          setCategoryFilter(
                            e.target.value as "Todos" | ServiceCategory
                          )
                        }
                        className={`w-full appearance-none bg-white border ${palette.border} rounded-lg pl-3.5 pr-8 py-2.5 text-xs focus:outline-none`}
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={`mcat-${cat}`} value={cat}>
                            Categoría: {cat}
                          </option>
                        ))}
                      </select>
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs ${palette.eyebrow}`}
                      >
                        ▾
                      </span>
                    </div>
                  </div>

                  {/* Pastillas en escritorio */}
                  <div className="hidden md:flex flex-wrap gap-1.5">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategoryFilter(cat)}
                        className={`px-3 py-1 rounded-full text-xs border transition-colors cursor-pointer ${
                          categoryFilter === cat
                            ? palette.activePill
                            : palette.idlePill
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {filteredTreatments.map((t) => {
                    const active = effectiveTreatmentId === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setManualTreatmentId(t.id)}
                        className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                          active ? palette.activeCard : palette.idleCard
                        }`}
                      >
                        <p
                          className={`text-[10px] uppercase tracking-[0.16em] ${palette.eyebrow}`}
                        >
                          {t.category} • {t.durationMinutes} min
                        </p>
                        <p className="font-serif text-lg mt-0.5">{t.name}</p>
                        <p className="text-xs font-medium mt-1.5 tabular-nums">
                          {formatPrice(t.price)}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setWizardStep(2)}
                    className={`px-7 py-3 text-xs uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer ${palette.primaryBtn}`}
                  >
                    Continuar →
                  </button>
                </div>
              </section>
            )}

            {/* PASO 2 — Elige la especialista */}
            {wizardStep === 2 && (
              <section className="space-y-5">
                <h2 className="font-serif text-2xl font-normal">
                  Elige especialista
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {availableSpecialists.map((sp) => {
                    const active = effectiveSpecialist.id === sp.id;
                    return (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => {
                          setSelectedSpecialistId(sp.id);
                          setWizardStep(3);
                        }}
                        className={`text-left p-4 rounded-xl border transition-colors cursor-pointer flex items-center gap-3 ${
                          active ? palette.activeCard : palette.idleCard
                        }`}
                      >
                        <span
                          className={`w-10 h-10 rounded-full border font-serif text-sm flex items-center justify-center shrink-0 ${palette.avatarBg}`}
                        >
                          {sp.initials}
                        </span>
                        <div>
                          <p className="text-sm font-medium">{sp.name}</p>
                          <p className={`text-[11px] ${palette.muted}`}>
                            {sp.specialty}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-2">
                  {!hasCartServices ? (
                    <button
                      type="button"
                      onClick={() => setWizardStep(1)}
                      className={`text-xs uppercase tracking-[0.14em] border-b ${palette.linkUnderline} pb-0.5 cursor-pointer`}
                    >
                      ← Volver
                    </button>
                  ) : (
                    <span />
                  )}
                  <button
                    type="button"
                    onClick={() => setWizardStep(3)}
                    className={`px-7 py-3 text-xs uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer ${palette.primaryBtn}`}
                  >
                    Continuar →
                  </button>
                </div>
              </section>
            )}

            {/* PASO 3 — Fecha y horario */}
            {wizardStep === 3 && (
              <section className="space-y-6">
                <h2 className="font-serif text-2xl font-normal">
                  Fecha y horario
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {AVAILABLE_DATES.map((d) => {
                    const active = selectedDate === d.iso;
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        onClick={() => setSelectedDate(d.iso)}
                        className={`px-3 py-3 rounded-xl text-xs border transition-colors cursor-pointer text-center ${
                          active ? palette.activePill : palette.idlePill
                        }`}
                      >
                        {d.label}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                  {TIME_SLOTS.map((slot) => {
                    const active = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`py-3 rounded-xl text-xs font-medium border tabular-nums transition-colors cursor-pointer ${
                          active ? palette.activeCard : palette.idleCard
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setWizardStep(2)}
                    className={`text-xs uppercase tracking-[0.14em] border-b ${palette.linkUnderline} pb-0.5 cursor-pointer`}
                  >
                    ← Volver
                  </button>

                  {hasMoreCartServices ? (
                    <button
                      type="button"
                      onClick={handleNextCartService}
                      className={`px-7 py-3 text-xs uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer ${palette.primaryBtn}`}
                    >
                      Siguiente servicio →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setWizardStep(4)}
                      className={`px-7 py-3 text-xs uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer ${palette.primaryBtn}`}
                    >
                      Continuar →
                    </button>
                  )}
                </div>
              </section>
            )}

            {/* PASO 4 — Resumen y confirmación */}
            {wizardStep === 4 && (
              <form
                onSubmit={handleConfirm}
                className={`bg-white border ${palette.border} rounded-2xl p-6 sm:p-8 space-y-6`}
              >
                <div className={`border-b ${palette.border} pb-4 space-y-3`}>
                  <p
                    className={`text-[11px] uppercase tracking-[0.18em] ${palette.eyebrow}`}
                  >
                    TU RESERVA
                  </p>

                  <div className={`divide-y ${palette.border}`}>
                    {allDraftsToConfirm.map((draft, idx) => (
                      <div
                        key={`${draft.treatmentId}-${idx}`}
                        className="py-2.5 first:pt-0 last:pb-0 space-y-0.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-lg leading-snug">
                            {draft.treatmentName}
                          </h3>
                          <span className="text-xs font-medium tabular-nums shrink-0 pt-0.5">
                            {formatPrice(draft.price)}
                          </span>
                        </div>
                        <p className={`text-xs ${palette.muted}`}>
                          {draft.specialistName} •{" "}
                          {formatReadableDate(draft.date)} • {draft.time} hs
                        </p>
                      </div>
                    ))}
                  </div>

                  <div
                    className={`pt-2.5 border-t ${palette.border} flex items-center justify-between`}
                  >
                    <span className={`text-xs ${palette.muted}`}>Total</span>
                    <span className="text-lg font-medium tabular-nums">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className={`block text-[11px] uppercase tracking-wider ${palette.muted} mb-1`}
                    >
                      Nombre y apellido
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName || user?.name || ""}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Ej. Valeria Mendoza"
                      className={`w-full px-3 py-2.5 text-xs border rounded-lg focus:outline-none ${palette.inputBg}`}
                    />
                  </div>
                  <div>
                    <label
                      className={`block text-[11px] uppercase tracking-wider ${palette.muted} mb-1`}
                    >
                      Teléfono / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={clientPhone || user?.phone || ""}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+54 9 11 ..."
                      className={`w-full px-3 py-2.5 text-xs border rounded-lg focus:outline-none ${palette.inputBg}`}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setWizardStep(3)}
                    className={`text-xs uppercase tracking-[0.14em] border-b ${palette.linkUnderline} pb-0.5 cursor-pointer`}
                  >
                    ← Volver
                  </button>

                  <button
                    type="submit"
                    className={`px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer ${palette.primaryBtn}`}
                  >
                    Confirmar reserva →
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </main>

      {isD1 ? <Diseno1Footer /> : isD2 ? <Diseno2Footer /> : <Diseno3Footer />}
      <DesignSwitcher />
    </div>
  );
}
