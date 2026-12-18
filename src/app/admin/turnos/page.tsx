"use client";

import React, { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Phone,
  Plus,
  Search,
  X,
} from "lucide-react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import {
  INITIAL_APPOINTMENTS,
  SPECIALISTS,
  TREATMENTS,
  formatPrice,
} from "@/data/mock-data";
import {
  Appointment,
  AppointmentStatus,
  ServiceCategory,
  UserRole,
} from "@/types";

type CalendarMode = "Día" | "Semana" | "Especialistas";

const MONTHS_ES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

const WEEKDAYS_FULL_ES = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
];

const WEEKDAYS_SHORT_ES = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

function formatDateDisplay(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  const dayNameShort = WEEKDAYS_SHORT_ES[dt.getDay()];
  const dayNameFull = WEEKDAYS_FULL_ES[dt.getDay()];
  const monthName = MONTHS_ES[dt.getMonth()];
  const monthShort = monthName.slice(0, 3);
  const isToday = iso === "2026-12-16";
  return {
    short: `${isToday ? "Hoy • " : ""}${dayNameShort} ${d} ${monthShort}`,
    full: `${dayNameFull}, ${d} de ${monthName} de ${y}`,
  };
}

function addDaysISO(iso: string, delta: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, (m || 1) - 1, (d || 1) + delta);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, "0");
  const dd = String(dt.getDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

const CATEGORY_OPTIONS: Array<"Todas" | ServiceCategory> = [
  "Todas",
  "Color de pelo",
  "Alisados",
  "Uñas",
  "Pestañas",
];

const WEEK_DAYS = [
  {
    date: "2026-12-15",
    short: "Mar 15 Dic",
    full: "Martes, 15 de Diciembre de 2026",
  },
  {
    date: "2026-12-16",
    short: "Hoy • Mié 16 Dic",
    full: "Miércoles, 16 de Diciembre de 2026",
  },
  {
    date: "2026-12-17",
    short: "Jue 17 Dic",
    full: "Jueves, 17 de Diciembre de 2026",
  },
  {
    date: "2026-12-18",
    short: "Vie 18 Dic",
    full: "Viernes, 18 de Diciembre de 2026",
  },
  {
    date: "2026-12-19",
    short: "Sáb 19 Dic",
    full: "Sábado, 19 de Diciembre de 2026",
  },
];

const STATUS_FILTERS: Array<"Todos" | AppointmentStatus> = [
  "Todos",
  "Confirmada",
  "Pendiente",
  "Completada",
  "Cancelada",
];

const START_HOUR = 8;
const END_HOUR = 20;
const HOUR_HEIGHT = 76; // 38px per 30-min slot
const HALF_HOUR_SLOTS = Array.from(
  { length: (END_HOUR - START_HOUR) * 2 },
  (_, i) => {
    const totalMinutes = START_HOUR * 60 + i * 30;
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;
    return {
      label: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`,
      isHour: m === 0,
    };
  }
);

function parseTimeToMinutes(timeStr: string): number {
  const [h, m] = timeStr.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

function formatEndTime(startTime: string, durationMinutes: number): string {
  const total = parseTimeToMinutes(startTime) + durationMinutes;
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

const SPECIALIST_META: Record<
  string,
  {
    occupancy: number;
    statusLabel: "En servicio" | "Ocupado" | "Disponible";
    statusClass: string;
  }
> = {
  "sp-1": {
    occupancy: 80,
    statusLabel: "En servicio",
    statusClass: "bg-[#FCE8D8] text-[#9A6B2F] border-[#F3D8C5]",
  },
  "sp-2": {
    occupancy: 65,
    statusLabel: "Disponible",
    statusClass: "bg-[#ECF5EF] text-[#3B6E52] border-[#CBE3D3]",
  },
  "sp-3": {
    occupancy: 40,
    statusLabel: "Disponible",
    statusClass: "bg-[#ECF5EF] text-[#3B6E52] border-[#CBE3D3]",
  },
};

const APPOINTMENT_BLOCK_STYLES: Record<AppointmentStatus, string> = {
  Completada:
    "bg-[#EFF6F1] border-[#CBE3D3] border-l-[#5D9B76] text-[#2F4F3E]",
  Confirmada:
    "bg-[#FAF0F0] border-[#EED3D1] border-l-[#C48381] text-[#5A3A3B]",
  Pendiente:
    "bg-[#FDF2EA] border-[#F3D8C5] border-l-[#D99B66] text-[#6E4730]",
  Cancelada:
    "bg-[#F7F3F3] border-[#E5DADA] border-l-[#B5A5A5] text-[#7A6A6A]",
};

const APPOINTMENT_BADGE_STYLES: Record<AppointmentStatus, string> = {
  Completada: "bg-[#E2EFE6] text-[#3B6E52] border-[#CBE3D3]",
  Confirmada: "bg-[#F6E3E3] text-[#9E5659] border-[#EED3D1]",
  Pendiente: "bg-[#FCE8D8] text-[#9A6B2F] border-[#F3D8C5]",
  Cancelada: "bg-[#EFEAEA] text-[#7A6A6A] border-[#DFD6D6]",
};

export default function AdminTurnosPage() {
  const [role, setRole] = useState<UserRole>("ADMIN");
  const [calendarMode, setCalendarMode] = useState<CalendarMode>("Día");
  const [selectedDate, setSelectedDate] = useState("2026-12-16");
  const [statusFilter, setStatusFilter] = useState<"Todos" | AppointmentStatus>(
    "Todos"
  );
  const [categoryFilter, setCategoryFilter] = useState<
    "Todas" | ServiceCategory
  >("Todas");
  const [calendarPopoverOpen, setCalendarPopoverOpen] = useState(false);
  const [popoverMonth, setPopoverMonth] = useState({ year: 2026, month: 11 });
  const [searchQuery, setSearchQuery] = useState("");
  const [appointments, setAppointments] =
    useState<Appointment[]>(INITIAL_APPOINTMENTS);

  const [editingAppointment, setEditingAppointment] =
    useState<Appointment | null>(null);
  const [newModalOpen, setNewModalOpen] = useState(false);

  const [newClientName, setNewClientName] = useState("");
  const [newClientPhone, setNewClientPhone] = useState("");
  const [newTreatmentId, setNewTreatmentId] = useState(TREATMENTS[0].id);
  const [newSpecialistId, setNewSpecialistId] = useState(SPECIALISTS[0].id);
  const [newDate, setNewDate] = useState("2026-12-16");
  const [newTime, setNewTime] = useState("14:00");
  const [newNotes, setNewNotes] = useState("");

  const visibleSpecialists = useMemo(() => {
    if (role === "SPECIALIST") {
      return SPECIALISTS.filter((s) => s.id === "sp-1");
    }
    return SPECIALISTS;
  }, [role]);

  const activeDayDisplay = formatDateDisplay(selectedDate);

  const handleStepDay = (delta: number) => {
    setSelectedDate((prev) => addDaysISO(prev, delta));
  };

  const popoverGrid = useMemo(() => {
    const { year, month } = popoverMonth;
    const firstOffset = (new Date(year, month, 1).getDay() + 6) % 7;
    const totalDays = new Date(year, month + 1, 0).getDate();
    return {
      label: `${MONTHS_ES[month]} ${year}`,
      blanks: Array.from({ length: firstOffset }, (_, i) => i),
      days: Array.from({ length: totalDays }, (_, i) => {
        const dayNum = i + 1;
        const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(
          dayNum
        ).padStart(2, "0")}`;
        return { dayNum, iso };
      }),
    };
  }, [popoverMonth]);

  const handleStepPopoverMonth = (delta: number) => {
    setPopoverMonth((prev) => {
      const dt = new Date(prev.year, prev.month + delta, 1);
      return { year: dt.getFullYear(), month: dt.getMonth() };
    });
  };

  const dayBaseAppointments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return appointments.filter((apt) => {
      const roleMatch = role === "ADMIN" || apt.specialistId === "sp-1";
      const dateMatch = apt.date === selectedDate;
      const catMatch =
        categoryFilter === "Todas" || apt.category === categoryFilter;
      const queryMatch =
        !q ||
        apt.clientName.toLowerCase().includes(q) ||
        apt.treatmentName.toLowerCase().includes(q) ||
        apt.specialistName.toLowerCase().includes(q);
      return roleMatch && dateMatch && catMatch && queryMatch;
    });
  }, [appointments, role, selectedDate, categoryFilter, searchQuery]);

  const dayAppointments = useMemo(() => {
    return dayBaseAppointments
      .filter((a) => statusFilter === "Todos" || a.status === statusFilter)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  }, [dayBaseAppointments, statusFilter]);

  const statusCounts = useMemo(() => {
    return {
      Todos: dayBaseAppointments.length,
      Confirmada: dayBaseAppointments.filter((a) => a.status === "Confirmada")
        .length,
      Pendiente: dayBaseAppointments.filter((a) => a.status === "Pendiente")
        .length,
      Completada: dayBaseAppointments.filter((a) => a.status === "Completada")
        .length,
      Cancelada: dayBaseAppointments.filter((a) => a.status === "Cancelada")
        .length,
    };
  }, [dayBaseAppointments]);

  const kpis = useMemo(() => {
    const activeApts = dayBaseAppointments.filter(
      (a) => a.status !== "Cancelada"
    );
    const revenue = activeApts.reduce((sum, a) => sum + a.price, 0);
    const totalMinutes = activeApts.reduce(
      (sum, a) => sum + a.durationMinutes,
      0
    );
    const capacityMinutes = visibleSpecialists.length * 8 * 60;
    const occupancy = Math.min(
      100,
      Math.round((totalMinutes / capacityMinutes) * 100)
    );
    return {
      count: dayBaseAppointments.length,
      occupancy,
      revenue,
    };
  }, [dayBaseAppointments, visibleSpecialists.length]);

  const openNewModalAtSlot = (specialistId: string, time: string) => {
    setNewSpecialistId(specialistId);
    setNewDate(selectedDate);
    setNewTime(time);
    setNewModalOpen(true);
  };

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    const tr =
      TREATMENTS.find((t) => t.id === newTreatmentId) ?? TREATMENTS[0];
    const sp =
      SPECIALISTS.find((s) => s.id === newSpecialistId) ?? SPECIALISTS[0];

    const created: Appointment = {
      id: `APT-${Math.floor(211 + Math.random() * 700)}`,
      clientName: newClientName.trim(),
      clientPhone: newClientPhone.trim() || "+54 9 11 ...",
      treatmentId: tr.id,
      treatmentName: tr.name,
      category: tr.category,
      specialistId: sp.id,
      specialistName: sp.name,
      date: newDate,
      startTime: newTime,
      durationMinutes: tr.durationMinutes,
      price: tr.price,
      status: "Confirmada",
      notes: newNotes.trim() || undefined,
    };

    setAppointments((prev) => [...prev, created]);
    setSelectedDate(newDate);
    setNewModalOpen(false);
    setNewClientName("");
    setNewClientPhone("");
    setNewNotes("");
  };

  const handleUpdateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAppointment) return;
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === editingAppointment.id ? editingAppointment : a
      )
    );
    setEditingAppointment(null);
  };

  // Current time indicator at 11:45 when viewing today (2026-12-16)
  // Weekly strip for mobile (Monday to Sunday containing selectedDate)
  const mobileWeekDays = useMemo(() => {
    const [y, m, d] = selectedDate.split("-").map(Number);
    const current = new Date(y, (m || 1) - 1, d || 1);
    const mondayOffset = (current.getDay() + 6) % 7;
    const mondayISO = addDaysISO(selectedDate, -mondayOffset);
    const LETTERS = ["L", "M", "M", "J", "V", "S", "D"];
    return LETTERS.map((letter, i) => {
      const iso = addDaysISO(mondayISO, i);
      const dayNum = Number(iso.split("-")[2]);
      const hasApts = appointments.some((a) => a.date === iso);
      return { letter, dayNum, iso, hasApts };
    });
  }, [selectedDate, appointments]);

  const showNowLine = selectedDate === "2026-12-16";
  const nowMinutesFromStart = 11 * 60 + 45 - START_HOUR * 60;
  const nowTopPx = (nowMinutesFromStart / 60) * HOUR_HEIGHT;

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#FFFFFF] text-[#2F2223] flex flex-col lg:flex-row">
      <AdminSidebar
        activeSection="turnos"
        appointmentsCount={dayBaseAppointments.length}
        role={role}
        onToggleRole={() =>
          setRole((r) => (r === "ADMIN" ? "SPECIALIST" : "ADMIN"))
        }
      />

      {/* Lienzo Principal */}
      <main className="flex-1 bg-[#FFFFFF] p-4 sm:p-7 lg:p-6 lg:flex lg:flex-col lg:min-h-0 lg:overflow-hidden space-y-5 lg:space-y-0 min-w-0">
        {/* VISTA MÓVIL ÁGIL (< lg) */}
        <div className="lg:hidden space-y-4 pb-24">
          {/* Mes desplegable + Tira semanal horizontal */}
          <div className="space-y-3">
            <div className="relative inline-block">
              <button
                type="button"
                onClick={() => setCalendarPopoverOpen((v) => !v)}
                className="font-serif text-xl text-[#2F2223] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{popoverGrid.label}</span>
                <span className="text-xs text-[#C48381]">▾</span>
              </button>

              {calendarPopoverOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setCalendarPopoverOpen(false)}
                  />
                  <div className="absolute left-0 top-full mt-2 z-40 w-64 bg-white border border-[#EED3D1] rounded-xl p-4 shadow-md text-xs text-[#2F2223]">
                    <div className="flex items-center justify-between pb-2.5 border-b border-[#F3E2E1]">
                      <button
                        type="button"
                        onClick={() => handleStepPopoverMonth(-1)}
                        aria-label="Mes anterior"
                        className="p-1 text-[#5A4647] hover:text-[#2F2223] cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-medium">{popoverGrid.label}</span>
                      <button
                        type="button"
                        onClick={() => handleStepPopoverMonth(1)}
                        aria-label="Mes siguiente"
                        className="p-1 text-[#5A4647] hover:text-[#2F2223] cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-[#8C7678] py-2">
                      <span>L</span>
                      <span>M</span>
                      <span>M</span>
                      <span>J</span>
                      <span>V</span>
                      <span>S</span>
                      <span>D</span>
                    </div>

                    <div className="grid grid-cols-7 gap-1 text-center tabular-nums">
                      {popoverGrid.blanks.map((b) => (
                        <span key={`mb-${b}`} />
                      ))}
                      {popoverGrid.days.map(({ dayNum, iso }) => {
                        const isSelected = iso === selectedDate;
                        const hasApts = appointments.some(
                          (a) => a.date === iso
                        );
                        return (
                          <button
                            key={`m-${iso}`}
                            type="button"
                            onClick={() => {
                              setSelectedDate(iso);
                              setCalendarPopoverOpen(false);
                            }}
                            className={`relative h-7 w-7 mx-auto rounded-md flex items-center justify-center text-[11px] transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-[#C48381] text-white font-medium"
                                : "hover:bg-[#F9ECEB] text-[#2F2223]"
                            }`}
                          >
                            {dayNum}
                            {hasApts && !isSelected && (
                              <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-[#C48381]" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {mobileWeekDays.map((d) => {
                const isSelected = d.iso === selectedDate;
                return (
                  <button
                    key={d.iso}
                    type="button"
                    onClick={() => setSelectedDate(d.iso)}
                    className={`py-2 rounded-xl flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#C48381] text-white font-medium"
                        : "bg-[#F9ECEB]/60 text-[#2F2223]"
                    }`}
                  >
                    <span className="text-[10px] opacity-75">{d.letter}</span>
                    <span className="text-xs tabular-nums">{d.dayNum}</span>
                    <span
                      className={`w-1 h-1 rounded-full ${
                        d.hasApts
                          ? isSelected
                            ? "bg-white"
                            : "bg-[#C48381]"
                          : "bg-transparent"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Resumen y acción en una fila */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <p className="text-sm font-medium text-[#2F2223] tabular-nums">
              {activeDayDisplay.short.replace("Hoy • ", "")} •{" "}
              {dayAppointments.length}{" "}
              {dayAppointments.length === 1 ? "turno" : "turnos"}
            </p>

            <button
              type="button"
              onClick={() => {
                setNewDate(selectedDate);
                setNewModalOpen(true);
              }}
              className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-medium bg-[#C48381] hover:bg-[#B06F6D] text-white rounded-lg cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Nuevo Turno
            </button>
          </div>

          {/* Filtros móviles en una fila limpia (2 selectores) */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="relative">
              <select
                aria-label="Filtrar por estado"
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as "Todos" | AppointmentStatus)
                }
                className="w-full appearance-none bg-white border border-[#EED3D1] rounded-lg pl-3 pr-7 py-2 text-xs text-[#2F2223] focus:outline-none focus:border-[#C48381]"
              >
                {STATUS_FILTERS.map((st) => {
                  const label =
                    st === "Todos"
                      ? "Todos"
                      : st === "Confirmada"
                        ? "Confirmados"
                        : st === "Pendiente"
                          ? "Pendientes"
                          : st === "Completada"
                            ? "Completados"
                            : "Cancelados";
                  return (
                    <option key={`mst-${st}`} value={st}>
                      Estado: {label}
                    </option>
                  );
                })}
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
                aria-label="Filtrar por especialidad"
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(
                    e.target.value as "Todas" | ServiceCategory
                  )
                }
                className="w-full appearance-none bg-white border border-[#EED3D1] rounded-lg pl-3 pr-7 py-2 text-xs text-[#2F2223] focus:outline-none focus:border-[#C48381]"
              >
                {CATEGORY_OPTIONS.map((cat) => (
                  <option key={`mcat-${cat}`} value={cat}>
                    {cat === "Todas" ? "Especialidad: Todas" : cat}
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

          {/* Tarjetas limpias de turnos del día */}
          <div className="space-y-3">
            {dayAppointments.length === 0 ? (
              <div className="bg-white border border-[#EED3D1] rounded-xl p-6 text-center text-xs text-[#8C7678]">
                No hay turnos agendados para este día con los filtros actuales.
              </div>
            ) : (
              dayAppointments.map((apt) => (
                <article
                  key={`mob-${apt.id}`}
                  onClick={() => setEditingAppointment(apt)}
                  className={`bg-white border border-[#EED3D1] border-l-4 rounded-xl p-4 space-y-2.5 cursor-pointer ${
                    APPOINTMENT_BLOCK_STYLES[apt.status]
                  }`}
                >
                  {/* Línea superior: rango horario + estado */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium tabular-nums">
                      {apt.startTime} –{" "}
                      {formatEndTime(apt.startTime, apt.durationMinutes)}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] border ${
                        APPOINTMENT_BADGE_STYLES[apt.status]
                      }`}
                    >
                      {apt.status}
                    </span>
                  </div>

                  {/* Línea central: clienta y servicio completos */}
                  <div className="space-y-0.5">
                    <p className="font-semibold text-sm text-[#2F2223]">
                      {apt.clientName}
                    </p>
                    <p className="text-xs text-[#5A4647] leading-snug">
                      {apt.treatmentName}
                    </p>
                  </div>

                  {/* Línea inferior: especialista, precio y contacto */}
                  <div className="pt-2 border-t border-[#F3E2E1] flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#8C7678]">{apt.specialistName}</span>
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-[#2F2223] tabular-nums">
                        {formatPrice(apt.price)}
                      </span>
                      <a
                        href={`tel:${apt.clientPhone}`}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Llamar a ${apt.clientName}`}
                        className="p-1.5 rounded-full border border-[#EED3D1] text-[#5A4647] hover:text-[#C48381]"
                      >
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>

        {/* VISTA ESCRITORIO CON SCROLL INTERNO (lg+) */}
        <div className="hidden lg:flex lg:flex-col lg:flex-1 lg:min-h-0 lg:gap-4">
        <div className="shrink-0 space-y-4">
        {/* Fila 1: Título + Controles */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl text-[#2F2223] leading-tight">
              Agenda de Turnos
            </h1>
            <p className="text-xs text-[#8C7678] mt-0.5">
              {activeDayDisplay.full}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Navegador de fecha + Popover mensual */}
            <div className="relative">
              <div className="inline-flex items-center bg-white border border-[#EED3D1] rounded-lg px-2 py-1.5 text-xs text-[#2F2223] gap-2">
                <button
                  type="button"
                  onClick={() => handleStepDay(-1)}
                  aria-label="Día anterior"
                  className="p-0.5 text-[#5A4647] hover:text-[#2F2223] cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setCalendarPopoverOpen((v) => !v)}
                  className="font-medium whitespace-nowrap hover:text-[#C48381] transition-colors cursor-pointer"
                >
                  {activeDayDisplay.short}
                </button>
                <button
                  type="button"
                  onClick={() => handleStepDay(1)}
                  aria-label="Día siguiente"
                  className="p-0.5 text-[#5A4647] hover:text-[#2F2223] cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {calendarPopoverOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setCalendarPopoverOpen(false)}
                  />
                  <div className="absolute right-0 top-full mt-2 z-40 w-64 bg-white border border-[#EED3D1] rounded-xl p-4 shadow-md text-xs text-[#2F2223]">
                    <div className="flex items-center justify-between pb-2.5 border-b border-[#F3E2E1]">
                      <button
                        type="button"
                        onClick={() => handleStepPopoverMonth(-1)}
                        aria-label="Mes anterior"
                        className="p-1 text-[#5A4647] hover:text-[#2F2223] cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-medium">{popoverGrid.label}</span>
                      <button
                        type="button"
                        onClick={() => handleStepPopoverMonth(1)}
                        aria-label="Mes siguiente"
                        className="p-1 text-[#5A4647] hover:text-[#2F2223] cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-[#8C7678] py-2">
                      <span>L</span>
                      <span>M</span>
                      <span>M</span>
                      <span>J</span>
                      <span>V</span>
                      <span>S</span>
                      <span>D</span>
                    </div>

                    <div className="grid grid-cols-7 gap-1 text-center tabular-nums">
                      {popoverGrid.blanks.map((b) => (
                        <span key={`b-${b}`} />
                      ))}
                      {popoverGrid.days.map(({ dayNum, iso }) => {
                        const isSelected = iso === selectedDate;
                        const hasApts = appointments.some(
                          (a) => a.date === iso
                        );
                        return (
                          <button
                            key={iso}
                            type="button"
                            onClick={() => {
                              setSelectedDate(iso);
                              setCalendarPopoverOpen(false);
                            }}
                            className={`relative h-7 w-7 mx-auto rounded-md flex items-center justify-center text-[11px] transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-[#C48381] text-white font-medium"
                                : "hover:bg-[#F9ECEB] text-[#2F2223]"
                            }`}
                          >
                            {dayNum}
                            {hasApts && !isSelected && (
                              <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-[#C48381]" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Selector de vista */}
            <div className="inline-flex rounded-lg border border-[#EED3D1] bg-[#F9ECEB]/50 p-0.5">
              {(["Día", "Semana", "Especialistas"] as CalendarMode[]).map(
                (mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setCalendarMode(mode)}
                    className={`px-3 py-1.5 text-xs rounded-md transition-colors cursor-pointer ${
                      calendarMode === mode
                        ? "bg-[#C48381] text-white font-medium"
                        : "text-[#5A4647] hover:text-[#2F2223]"
                    }`}
                  >
                    {mode}
                  </button>
                )
              )}
            </div>

            {/* Buscador */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#8C7678] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar clienta o servicio..."
                className="pl-8 pr-3 py-1.5 text-xs bg-white border border-[#EED3D1] rounded-lg w-48 sm:w-56 focus:outline-none focus:border-[#C48381]"
              />
            </div>

            {/* Botón Nuevo Turno */}
            <button
              type="button"
              onClick={() => {
                setNewDate(selectedDate);
                setNewModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#C48381] hover:bg-[#B06F6D] text-white rounded-lg transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Nuevo Turno
            </button>
          </div>
        </div>

        {/* Fila 2: Píldoras de Estado + Filtro por Especialidad + KPIs compactos */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#F3E2E1]">
          <div className="flex flex-wrap items-center gap-2 max-w-full">
            {STATUS_FILTERS.map((st) => {
              const active = statusFilter === st;
              const count = statusCounts[st];
              const label =
                st === "Todos"
                  ? `Todos (${count})`
                  : st === "Confirmada"
                    ? `Confirmados (${count})`
                    : st === "Pendiente"
                      ? `Pendientes (${count})`
                      : st === "Completada"
                        ? `Completados (${count})`
                        : `Cancelados (${count})`;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3.5 py-1.5 text-xs rounded-full border whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? "bg-[#C48381] border-[#C48381] text-white font-medium"
                      : "bg-white border-[#EED3D1] text-[#5A4647] hover:border-[#C48381]"
                  }`}
                >
                  {label}
                </button>
              );
            })}

            {/* Selector por Especialidad */}
            <div className="relative inline-flex items-center">
              <select
                aria-label="Filtrar por especialidad"
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(
                    e.target.value as "Todas" | ServiceCategory
                  )
                }
                className="appearance-none bg-white border border-[#EED3D1] rounded-full pl-3.5 pr-7 py-1.5 text-xs text-[#5A4647] focus:outline-none focus:border-[#C48381] cursor-pointer"
              >
                {CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === "Todas" ? "Especialidad: Todas" : cat}
                  </option>
                ))}
              </select>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 text-[10px] text-[#8C7678]"
              >
                ▾
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-[#5A4647] tabular-nums">
            <span>
              Turnos: <strong className="text-[#2F2223]">{kpis.count}</strong>
            </span>
            <span className="text-[#D4A3A0]">•</span>
            <span>
              Ocupación:{" "}
              <strong className="text-[#2F2223]">{kpis.occupancy}%</strong>
            </span>
            {role === "ADMIN" && (
              <>
                <span className="text-[#D4A3A0]">•</span>
                <span>
                  Ingresos est.:{" "}
                  <strong className="text-[#2F2223]">
                    {formatPrice(kpis.revenue)}
                  </strong>
                </span>
              </>
            )}
          </div>
        </div>
        </div>

        {/* VISTA DÍA: Grilla de Calendario con scroll vertical propio */}
        {calendarMode === "Día" && (
          <section className="flex-1 min-h-0 border border-[#EED3D1] rounded-xl overflow-auto bg-white pb-16">
            <div className="min-w-[820px]">
              {/* Cabecera fija unificada de especialistas (sticky al scrollear horas) */}
              <div className="sticky top-0 z-20 flex border-b border-[#EED3D1] bg-[#FDF8F8]">
                <div className="w-16 shrink-0 border-r border-[#F3E2E1]" />
                <div
                  className={`flex-1 grid ${
                    visibleSpecialists.length > 1
                      ? "grid-cols-3"
                      : "grid-cols-1"
                  } divide-x divide-[#F3E2E1]`}
                >
                  {visibleSpecialists.map((sp) => {
                    const spCount = dayAppointments.filter(
                      (a) => a.specialistId === sp.id
                    ).length;
                    const meta = SPECIALIST_META[sp.id] ?? {
                      occupancy: 50,
                      statusLabel: "Disponible",
                      statusClass:
                        "bg-[#ECF5EF] text-[#3B6E52] border-[#CBE3D3]",
                    };

                    return (
                      <div
                        key={sp.id}
                        className="px-4 py-3.5 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-full bg-[#F9ECEB] border border-[#EED3D1] flex items-center justify-center font-serif text-sm text-[#2F2223] shrink-0">
                            {sp.initials}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#2F2223] truncate">
                              {sp.name}
                            </p>
                            <p className="text-[11px] text-[#8C7678] truncate">
                              {sp.specialty}
                            </p>
                            <p className="text-[10px] text-[#8C7678] tabular-nums">
                              {spCount} turnos • {meta.occupancy}% ocupado
                            </p>
                          </div>
                        </div>

                        <span
                          className={`px-2.5 py-0.5 text-[10px] rounded-full border whitespace-nowrap ${meta.statusClass}`}
                        >
                          {meta.statusLabel}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Cuerpo horario 08:00 a 20:00 (incrementos de 30 min) */}
              <div className="flex relative">
                {/* Columna fija izquierda de horas */}
                <div className="w-16 shrink-0 border-r border-[#F3E2E1] bg-white">
                  {HALF_HOUR_SLOTS.map((slot) => (
                    <div
                      key={slot.label}
                      style={{ height: `${HOUR_HEIGHT / 2}px` }}
                      className={`pr-2 pt-1 text-right text-[11px] tabular-nums ${
                        slot.isHour
                          ? "border-b border-dashed border-[#F3E2E1] text-[#8C7678]"
                          : "border-b border-[#F3E2E1] text-[#8C7678]/65"
                      }`}
                    >
                      {slot.label}
                    </div>
                  ))}
                </div>

                {/* Columnas de especialistas */}
                <div
                  className={`flex-1 grid relative ${
                    visibleSpecialists.length > 1
                      ? "grid-cols-3"
                      : "grid-cols-1"
                  } divide-x divide-[#F3E2E1]`}
                >
                  {/* Línea de hora actual (11:45) detrás de las tarjetas */}
                  {showNowLine && (
                    <div
                      aria-hidden="true"
                      style={{ top: `${nowTopPx}px` }}
                      className="pointer-events-none absolute inset-x-0 z-0 flex items-center"
                    >
                      <span className="w-2 h-2 -ml-1 rounded-full bg-[#C48381]" />
                      <div className="flex-1 h-px bg-[#C48381]/80" />
                    </div>
                  )}

                  {visibleSpecialists.map((sp) => {
                    const spAppointments = dayAppointments.filter(
                      (a) => a.specialistId === sp.id
                    );

                    return (
                      <div
                        key={sp.id}
                        style={{
                          height: `${
                            HALF_HOUR_SLOTS.length * (HOUR_HEIGHT / 2)
                          }px`,
                        }}
                        className="relative bg-white"
                      >
                        {/* Celdas de 30 min interactivas */}
                        {HALF_HOUR_SLOTS.map((slot) => (
                          <button
                            key={slot.label}
                            type="button"
                            onClick={() => openNewModalAtSlot(sp.id, slot.label)}
                            style={{ height: `${HOUR_HEIGHT / 2}px` }}
                            className={`group w-full flex items-center justify-center hover:bg-[#F9ECEB]/35 transition-colors cursor-pointer ${
                              slot.isHour
                                ? "border-b border-dashed border-[#F3E2E1]"
                                : "border-b border-[#F3E2E1]"
                            }`}
                          >
                            <span className="opacity-0 group-hover:opacity-100 text-[10px] text-[#8C7678] transition-opacity">
                              + Reservar ({slot.label})
                            </span>
                          </button>
                        ))}

                        {/* Bloques de turnos proporcionales */}
                        {spAppointments.map((apt) => {
                          const startMin = parseTimeToMinutes(apt.startTime);
                          const offsetMin = startMin - START_HOUR * 60;
                          const topPx = Math.max(
                            2,
                            (offsetMin / 60) * HOUR_HEIGHT + 2
                          );
                          const heightPx = Math.max(
                            62,
                            (apt.durationMinutes / 60) * HOUR_HEIGHT - 4
                          );
                          const isShort = apt.durationMinutes <= 60;
                          const endStr = formatEndTime(
                            apt.startTime,
                            apt.durationMinutes
                          );

                          return (
                            <button
                              key={apt.id}
                              type="button"
                              onClick={() => setEditingAppointment(apt)}
                              style={{
                                top: `${topPx}px`,
                                height: `${heightPx}px`,
                              }}
                              className={`absolute left-1.5 right-1.5 z-10 rounded-lg border border-l-4 text-left overflow-hidden flex flex-col justify-start gap-1 shadow-xs hover:brightness-[0.98] transition-all cursor-pointer ${
                                isShort
                                  ? "py-1.5 px-3 text-xs leading-tight"
                                  : "py-2.5 px-3"
                              } ${APPOINTMENT_BLOCK_STYLES[apt.status]}`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-medium tabular-nums truncate">
                                  {apt.startTime} – {endStr}
                                </span>
                                <span
                                  className={`px-2 py-0.5 text-[10px] rounded-full border shrink-0 ${
                                    APPOINTMENT_BADGE_STYLES[apt.status]
                                  }`}
                                >
                                  {apt.status}
                                </span>
                              </div>

                              <div className="min-w-0">
                                <p className="text-xs font-semibold truncate leading-tight">
                                  {apt.clientName}
                                </p>
                                <p className="text-[11px] opacity-85 truncate">
                                  {apt.treatmentName} • {formatPrice(apt.price)}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* VISTA ESPECIALISTAS */}
        {calendarMode === "Especialistas" && (
          <section
            className={`flex-1 min-h-0 overflow-y-auto pb-16 items-start grid grid-cols-1 ${
              visibleSpecialists.length > 1
                ? "md:grid-cols-3"
                : "md:grid-cols-1 max-w-xl"
            } gap-5`}
          >
            {visibleSpecialists.map((sp) => {
              const items = dayAppointments.filter(
                (a) => a.specialistId === sp.id
              );
              return (
                <div
                  key={sp.id}
                  className="bg-white border border-[#EED3D1] rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="px-4 py-3.5 bg-[#F9ECEB]/65 border-b border-[#F3E2E1] flex items-center justify-between">
                    <span className="font-serif text-lg text-[#2F2223]">
                      {sp.name}
                    </span>
                    <span className="text-xs text-[#5A4647] tabular-nums">
                      {items.length} turnos
                    </span>
                  </div>
                  <div className="p-3.5 space-y-3 flex-1">
                    {items.length === 0 ? (
                      <p className="text-xs text-[#5A4647] py-8 text-center">
                        Sin turnos para este filtro.
                      </p>
                    ) : (
                      items.map((apt) => (
                        <button
                          key={apt.id}
                          type="button"
                          onClick={() => setEditingAppointment(apt)}
                          className={`w-full text-left p-3.5 rounded-lg border border-l-4 space-y-1.5 cursor-pointer ${
                            APPOINTMENT_BLOCK_STYLES[apt.status]
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs tabular-nums">
                            <span className="font-medium">
                              {apt.startTime} –{" "}
                              {formatEndTime(apt.startTime, apt.durationMinutes)}
                            </span>
                            <span
                              className={`px-2 py-0.5 text-[10px] rounded-full border ${
                                APPOINTMENT_BADGE_STYLES[apt.status]
                              }`}
                            >
                              {apt.status}
                            </span>
                          </div>
                          <p className="font-semibold text-sm">
                            {apt.clientName}
                          </p>
                          <p className="text-xs opacity-80">
                            {apt.treatmentName} • {formatPrice(apt.price)}
                          </p>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {/* VISTA SEMANA */}
        {calendarMode === "Semana" && (
          <section className="flex-1 min-h-0 overflow-y-auto pb-16 grid grid-cols-1 md:grid-cols-5 gap-4 items-start">
            {WEEK_DAYS.map((day) => {
              const items = appointments
                .filter((a) => {
                  const roleMatch =
                    role === "ADMIN" || a.specialistId === "sp-1";
                  const statusMatch =
                    statusFilter === "Todos" || a.status === statusFilter;
                  return a.date === day.date && roleMatch && statusMatch;
                })
                .sort((a, b) => a.startTime.localeCompare(b.startTime));

              return (
                <div
                  key={day.date}
                  className="bg-white border border-[#EED3D1] rounded-xl overflow-hidden flex flex-col"
                >
                  <div
                    className={`px-4 py-3 border-b border-[#F3E2E1] flex items-center justify-between ${
                      day.date === selectedDate
                        ? "bg-[#F9ECEB]"
                        : "bg-[#FDF8F8]"
                    }`}
                  >
                    <span className="font-serif text-lg text-[#2F2223]">
                      {day.short.replace("Hoy • ", "")}
                    </span>
                    <span className="text-xs text-[#5A4647] tabular-nums">
                      {items.length}
                    </span>
                  </div>
                  <div className="p-3 space-y-2.5 flex-1">
                    {items.length === 0 ? (
                      <p className="text-xs text-[#5A4647] py-6 text-center">
                        Sin turnos
                      </p>
                    ) : (
                      items.map((apt) => (
                        <button
                          key={apt.id}
                          type="button"
                          onClick={() => setEditingAppointment(apt)}
                          className={`w-full text-left p-3 rounded-lg border border-l-4 space-y-1 cursor-pointer ${
                            APPOINTMENT_BLOCK_STYLES[apt.status]
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px] tabular-nums">
                            <span className="font-medium">{apt.startTime}</span>
                            <span>{apt.category}</span>
                          </div>
                          <p className="font-semibold text-xs truncate">
                            {apt.clientName}
                          </p>
                          <p className="text-[11px] opacity-80 truncate">
                            {apt.specialistName}
                          </p>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </section>
        )}
        </div>
      </main>

      {/* Modal: Editar / Reprogramar Turno */}
      {editingAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#2F2223]/30 backdrop-blur-[1px]"
            onClick={() => setEditingAppointment(null)}
          />
          <div className="relative z-10 w-full max-w-lg bg-[#FFFFFF] border border-[#EED3D1] rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between border-b border-[#F3E2E1] pb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C48381]">
                  {editingAppointment.id} · {editingAppointment.category}
                </p>
                <h2 className="font-serif text-2xl text-[#2F2223]">
                  {editingAppointment.clientName}
                </h2>
                <p className="text-xs text-[#5A4647] mt-1">
                  {editingAppointment.clientPhone} ·{" "}
                  {formatPrice(editingAppointment.price)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingAppointment(null)}
                aria-label="Cerrar"
                className="p-1.5 border border-[#EED3D1] rounded-lg text-[#5A4647] hover:text-[#2F2223] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleUpdateAppointment} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs text-[#5A4647] block">
                  Estado de la cita
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(
                    [
                      "Confirmada",
                      "Pendiente",
                      "Completada",
                      "Cancelada",
                    ] as AppointmentStatus[]
                  ).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() =>
                        setEditingAppointment({
                          ...editingAppointment,
                          status: st,
                        })
                      }
                      className={`py-2 px-2 text-xs rounded-lg border transition-colors cursor-pointer ${
                        editingAppointment.status === st
                          ? "bg-[#C48381] border-[#C48381] text-white font-medium"
                          : "bg-white border-[#EED3D1] text-[#5A4647]"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#5A4647] block">Fecha</label>
                  <input
                    type="date"
                    value={editingAppointment.date}
                    onChange={(e) =>
                      setEditingAppointment({
                        ...editingAppointment,
                        date: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-xs bg-[#FDF8F8] border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-[#5A4647] block">Hora</label>
                  <input
                    type="time"
                    value={editingAppointment.startTime}
                    onChange={(e) =>
                      setEditingAppointment({
                        ...editingAppointment,
                        startTime: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-xs bg-[#FDF8F8] border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-[#5A4647] block">
                  Notas técnicas de sesión
                </label>
                <textarea
                  rows={3}
                  value={editingAppointment.notes ?? ""}
                  onChange={(e) =>
                    setEditingAppointment({
                      ...editingAppointment,
                      notes: e.target.value,
                    })
                  }
                  placeholder="Fórmula, tono o preferencias de la clienta..."
                  className="w-full px-3 py-2 text-xs bg-[#FDF8F8] border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingAppointment(null)}
                  className="px-4 py-2 text-xs border border-[#EED3D1] rounded-lg text-[#5A4647] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-medium bg-[#C48381] hover:bg-[#B06F6D] text-white rounded-lg transition-colors cursor-pointer"
                >
                  Guardar Cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Nuevo Turno */}
      {newModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#2F2223]/30 backdrop-blur-[1px]"
            onClick={() => setNewModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-lg bg-[#FFFFFF] border border-[#EED3D1] rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between border-b border-[#F3E2E1] pb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C48381]">
                  Carga Manual
                </p>
                <h2 className="font-serif text-2xl text-[#2F2223]">
                  Nuevo Turno
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setNewModalOpen(false)}
                aria-label="Cerrar"
                className="p-1.5 border border-[#EED3D1] rounded-lg text-[#5A4647] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateAppointment} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#5A4647] block">
                    Nombre de la clienta
                  </label>
                  <input
                    required
                    type="text"
                    value={newClientName}
                    onChange={(e) => setNewClientName(e.target.value)}
                    placeholder="Ej. Julieta Paz"
                    className="w-full px-3 py-2 text-xs bg-[#FDF8F8] border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-[#5A4647] block">
                    WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={newClientPhone}
                    onChange={(e) => setNewClientPhone(e.target.value)}
                    placeholder="+54 9 11 ..."
                    className="w-full px-3 py-2 text-xs bg-[#FDF8F8] border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#5A4647] block">
                    Servicio
                  </label>
                  <select
                    value={newTreatmentId}
                    onChange={(e) => setNewTreatmentId(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#FDF8F8] border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  >
                    {TREATMENTS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.category} — {t.name} ({t.durationMinutes}m)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-[#5A4647] block">
                    Especialista
                  </label>
                  <select
                    value={newSpecialistId}
                    onChange={(e) => setNewSpecialistId(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#FDF8F8] border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  >
                    {visibleSpecialists.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.specialty})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#5A4647] block">Fecha</label>
                  <input
                    required
                    type="date"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#FDF8F8] border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-[#5A4647] block">
                    Hora de inicio
                  </label>
                  <input
                    required
                    type="time"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#FDF8F8] border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-[#5A4647] block">
                  Notas internas (opcional)
                </label>
                <textarea
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="Observaciones previas..."
                  className="w-full px-3 py-2 text-xs bg-[#FDF8F8] border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setNewModalOpen(false)}
                  className="px-4 py-2 text-xs border border-[#EED3D1] rounded-lg text-[#5A4647] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-medium bg-[#C48381] hover:bg-[#B06F6D] text-white rounded-lg transition-colors cursor-pointer"
                >
                  Agendar Turno
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
