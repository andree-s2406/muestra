"use client";

import React, { useState } from "react";
import { Plus, X } from "lucide-react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import {
  AdminSpecialist,
  INITIAL_ADMIN_SPECIALISTS,
} from "@/data/admin-mock-data";

const ALL_DAYS = ["Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

const STATUS_BADGE: Record<AdminSpecialist["status"], string> = {
  "En servicio": "bg-[#FCE8D8] text-[#9A6B2F] border-[#F3D8C5]",
  Disponible: "bg-[#ECF5EF] text-[#3B6E52] border-[#CBE3D3]",
  Ocupado: "bg-[#F6E3E3] text-[#9E5659] border-[#EED3D1]",
};

export default function AdminEquipoPage() {
  const [specialists, setSpecialists] = useState<AdminSpecialist[]>(
    INITIAL_ADMIN_SPECIALISTS
  );
  const [editingSpecialist, setEditingSpecialist] =
    useState<AdminSpecialist | null>(null);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);

  const [newName, setNewName] = useState("");
  const [newSpecialty, setNewSpecialty] = useState("Color & Alisados");
  const [newStartTime, setNewStartTime] = useState("09:30");
  const [newEndTime, setNewEndTime] = useState("18:30");
  const [newBreakTime, setNewBreakTime] = useState("13:30 - 14:15");
  const [newCommission, setNewCommission] = useState(40);
  const [newWorkDays, setNewWorkDays] = useState<string[]>([
    "Mar",
    "Mié",
    "Jue",
    "Vie",
    "Sáb",
  ]);

  const toggleDayInList = (days: string[], day: string) =>
    days.includes(day) ? days.filter((d) => d !== day) : [...days, day];

  const handleCreateSpecialist = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    const parts = trimmed.split(/\s+/);
    const initials =
      parts.length >= 2
        ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
        : trimmed.slice(0, 2).toUpperCase();

    const created: AdminSpecialist = {
      id: `sp-${specialists.length + 1}`,
      name: trimmed,
      specialty: newSpecialty.trim() || "Estética Integral",
      initials,
      status: "Disponible",
      workDays: newWorkDays.length ? newWorkDays : ["Mar", "Mié", "Jue", "Vie"],
      startTime: newStartTime,
      endTime: newEndTime,
      breakTime: newBreakTime,
      occupancy: 0,
      todayAppointments: 0,
      commissionPct: newCommission,
    };

    setSpecialists((prev) => [...prev, created]);
    setIsNewModalOpen(false);
    setNewName("");
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSpecialist) return;
    setSpecialists((prev) =>
      prev.map((sp) =>
        sp.id === editingSpecialist.id ? editingSpecialist : sp
      )
    );
    setEditingSpecialist(null);
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#FFFFFF] text-[#2F2223] flex flex-col lg:flex-row">
      <AdminSidebar activeSection="equipo" />

      <main className="flex-1 bg-[#FFFFFF] p-5 pb-24 sm:p-7 lg:overflow-y-auto lg:pb-16 space-y-6 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl text-[#2F2223] leading-tight">
              Equipo
            </h1>
            <p className="text-xs text-[#8C7678] mt-0.5">
              Especialistas activas, horarios laborales, descansos y esquema de
              comisiones
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsNewModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C48381] hover:bg-[#B06F6D] text-white text-xs font-medium transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-3.5 h-3.5" />
            Agregar especialista
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {specialists.map((sp) => (
            <div
              key={sp.id}
              className="bg-white border border-[#EED3D1] rounded-xl p-5 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-11 h-11 rounded-full bg-[#F9ECEB] border border-[#EED3D1] text-[#2F2223] font-serif text-base flex items-center justify-center shrink-0">
                      {sp.initials}
                    </span>
                    <div>
                      <h2 className="text-sm font-semibold text-[#2F2223]">
                        {sp.name}
                      </h2>
                      <p className="text-xs text-[#8C7678]">{sp.specialty}</p>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] border font-medium shrink-0 ${
                      STATUS_BADGE[sp.status]
                    }`}
                  >
                    {sp.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#F3E2E1] text-xs">
                  <div>
                    <p className="text-[11px] text-[#8C7678]">Horario laboral</p>
                    <p className="text-[#2F2223] font-medium mt-0.5 tabular-nums">
                      {sp.startTime} – {sp.endTime}
                    </p>
                    <p className="text-[11px] text-[#5A4647] mt-0.5">
                      {sp.workDays.join(" • ")}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#8C7678]">Descanso diario</p>
                    <p className="text-[#2F2223] font-medium mt-0.5 tabular-nums">
                      {sp.breakTime}
                    </p>
                    <p className="text-[11px] text-[#5A4647] mt-0.5">
                      Comisión: {sp.commissionPct}%
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#8C7678]">Ocupación del día</span>
                    <span className="text-[#2F2223] font-medium tabular-nums">
                      {sp.occupancy}% • {sp.todayAppointments}{" "}
                      {sp.todayAppointments === 1 ? "turno" : "turnos"}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#F9ECEB] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#C48381] transition-all"
                      style={{ width: `${sp.occupancy}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#F3E2E1] flex items-center justify-between">
                <span className="text-[11px] text-[#8C7678]">
                  Sede Recoleta
                </span>
                <button
                  type="button"
                  onClick={() => setEditingSpecialist({ ...sp })}
                  className="text-xs font-medium text-[#C48381] hover:text-[#2F2223] transition-colors cursor-pointer"
                >
                  Editar horarios / comisión →
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Modal Agregar Especialista */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#2F2223]/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white border border-[#EED3D1] rounded-2xl shadow-xl overflow-hidden">
            <div className="px-6 py-4 bg-[#F9ECEB] border-b border-[#EED3D1] flex items-center justify-between">
              <h2 className="font-serif text-xl text-[#2F2223]">
                Agregar Especialista
              </h2>
              <button
                type="button"
                onClick={() => setIsNewModalOpen(false)}
                className="p-1 text-[#5A4647] hover:text-[#2F2223] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSpecialist} className="p-6 space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                  Nombre y apellido
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Ej. Martina López"
                  className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                  Especialidad principal
                </label>
                <input
                  type="text"
                  value={newSpecialty}
                  onChange={(e) => setNewSpecialty(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1.5">
                  Días laborales
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_DAYS.map((day) => {
                    const active = newWorkDays.includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() =>
                          setNewWorkDays((prev) => toggleDayInList(prev, day))
                        }
                        className={`px-2.5 py-1 rounded-md text-xs border transition-colors cursor-pointer ${
                          active
                            ? "bg-[#C48381] text-white border-[#C48381]"
                            : "bg-white text-[#5A4647] border-[#EED3D1]"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Ingreso
                  </label>
                  <input
                    type="time"
                    value={newStartTime}
                    onChange={(e) => setNewStartTime(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Egreso
                  </label>
                  <input
                    type="time"
                    value={newEndTime}
                    onChange={(e) => setNewEndTime(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Descanso
                  </label>
                  <input
                    type="text"
                    value={newBreakTime}
                    onChange={(e) => setNewBreakTime(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Comisión (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={newCommission}
                    onChange={(e) => setNewCommission(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNewModalOpen(false)}
                  className="px-4 py-2 text-xs text-[#5A4647] border border-[#EED3D1] rounded-lg hover:bg-[#F9ECEB] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-medium bg-[#C48381] hover:bg-[#B06F6D] text-white rounded-lg cursor-pointer"
                >
                  Guardar especialista
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Editar Horarios / Descanso / Comisión */}
      {editingSpecialist && (
        <div className="fixed inset-0 z-50 bg-[#2F2223]/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white border border-[#EED3D1] rounded-2xl shadow-xl overflow-hidden">
            <div className="px-6 py-4 bg-[#F9ECEB] border-b border-[#EED3D1] flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl text-[#2F2223]">
                  {editingSpecialist.name}
                </h2>
                <p className="text-[11px] text-[#8C7678]">
                  Horarios, descanso y comisión
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingSpecialist(null)}
                className="p-1 text-[#5A4647] hover:text-[#2F2223] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-6 space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                  Estado actual
                </label>
                <select
                  value={editingSpecialist.status}
                  onChange={(e) =>
                    setEditingSpecialist({
                      ...editingSpecialist,
                      status: e.target.value as AdminSpecialist["status"],
                    })
                  }
                  className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                >
                  <option value="Disponible">Disponible</option>
                  <option value="En servicio">En servicio</option>
                  <option value="Ocupado">Ocupado</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1.5">
                  Días laborales
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_DAYS.map((day) => {
                    const active = editingSpecialist.workDays.includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() =>
                          setEditingSpecialist({
                            ...editingSpecialist,
                            workDays: toggleDayInList(
                              editingSpecialist.workDays,
                              day
                            ),
                          })
                        }
                        className={`px-2.5 py-1 rounded-md text-xs border transition-colors cursor-pointer ${
                          active
                            ? "bg-[#C48381] text-white border-[#C48381]"
                            : "bg-white text-[#5A4647] border-[#EED3D1]"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Ingreso
                  </label>
                  <input
                    type="time"
                    value={editingSpecialist.startTime}
                    onChange={(e) =>
                      setEditingSpecialist({
                        ...editingSpecialist,
                        startTime: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Egreso
                  </label>
                  <input
                    type="time"
                    value={editingSpecialist.endTime}
                    onChange={(e) =>
                      setEditingSpecialist({
                        ...editingSpecialist,
                        endTime: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Descanso
                  </label>
                  <input
                    type="text"
                    value={editingSpecialist.breakTime}
                    onChange={(e) =>
                      setEditingSpecialist({
                        ...editingSpecialist,
                        breakTime: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Comisión (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={editingSpecialist.commissionPct}
                    onChange={(e) =>
                      setEditingSpecialist({
                        ...editingSpecialist,
                        commissionPct: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingSpecialist(null)}
                  className="px-4 py-2 text-xs text-[#5A4647] border border-[#EED3D1] rounded-lg hover:bg-[#F9ECEB] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-medium bg-[#C48381] hover:bg-[#B06F6D] text-white rounded-lg cursor-pointer"
                >
                  Guardar cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
