"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { Diseno1Navbar } from "@/components/diseno-1/Navbar";
import { Diseno1Footer } from "@/components/diseno-1/Footer";
import { DesignSwitcher } from "@/components/layout/DesignSwitcher";
import { ClientAppointment, useAuth } from "@/context/AuthContext";
import { formatPrice } from "@/data/mock-data";

const STATUS_BADGE: Record<ClientAppointment["status"], string> = {
  Confirmado: "bg-[#EFF6F1] text-[#3B6E52] border-[#CBE3D3]",
  Pendiente: "bg-[#FDF2EA] text-[#9A6B2F] border-[#F3D8C5]",
  Completado: "bg-[#F6EFEA] text-[#5C5552] border-[#C5A059]/40",
  Cancelado: "bg-[#F7F3F3] text-[#7A6A6A] border-[#E5DADA]",
};

export default function CuentaPage() {
  const router = useRouter();
  const {
    user,
    hydrated,
    upcomingAppointments,
    pastAppointments,
    logout,
    updateProfile,
    rescheduleAppointment,
    cancelAppointment,
  } = useAuth();

  const [nameDraft, setNameDraft] = useState("");
  const [phoneDraft, setPhoneDraft] = useState("");
  const [emailDraft, setEmailDraft] = useState("");
  const [savedProfileMsg, setSavedProfileMsg] = useState(false);

  const [rescheduleTarget, setRescheduleTarget] =
    useState<ClientAppointment | null>(null);
  const [newDate, setNewDate] = useState("2026-12-19");
  const [newTime, setNewTime] = useState("15:30");

  useEffect(() => {
    if (!hydrated) return;
    if (!user) {
      router.replace("/cuenta/ingresar");
      return;
    }
    const rafId = requestAnimationFrame(() => {
      setNameDraft(user.name);
      setPhoneDraft(user.phone);
      setEmailDraft(user.email);
    });
    return () => cancelAnimationFrame(rafId);
  }, [hydrated, user, router]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: nameDraft.trim() || "Clienta AURA",
      phone: phoneDraft.trim(),
      email: emailDraft.trim(),
    });
    setSavedProfileMsg(true);
  };

  const handleLogout = () => {
    logout();
    router.push("/diseno-1");
  };

  const handleConfirmReschedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rescheduleTarget) return;
    rescheduleAppointment(rescheduleTarget.id, newDate, newTime);
    setRescheduleTarget(null);
  };

  if (!hydrated || !user) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAF6F2] text-[#2C2A29]">
        <Diseno1Navbar />
        <main className="flex-1 flex items-center justify-center text-xs text-[#5C5552]">
          Cargando perfil...
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F2] text-[#2C2A29] overflow-x-clip">
      <Diseno1Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 lg:px-14 pt-24 sm:pt-28 pb-10 sm:pb-14 space-y-12">
        {/* Cabecera */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#C5A059]/40 pb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
              MI CUENTA
            </p>
            <h1 className="font-serif text-4xl text-[#2C2A29] mt-1">
              Hola, {user.name.split(" ")[0]}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/turnos"
              className="px-5 py-2.5 rounded-full bg-[#2C2A29] text-[#FAF6F2] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#3d3a39] transition-colors"
            >
              Nuevo turno →
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="text-xs text-[#5C5552] border-b border-[#C5A059]/50 pb-0.5 hover:text-[#2C2A29] cursor-pointer"
            >
              Cerrar sesión
            </button>
          </div>
        </div>

        {/* Mis próximos turnos */}
        <section className="space-y-5">
          <h2 className="font-serif text-2xl text-[#2C2A29]">
            Mis próximos turnos
          </h2>

          {upcomingAppointments.length === 0 ? (
            <div className="bg-white border border-[#C5A059]/35 rounded-2xl p-6 text-sm text-[#5C5552] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p>No tienes turnos próximos programados.</p>
              <Link
                href="/turnos"
                className="text-xs uppercase tracking-[0.14em] text-[#2C2A29] border-b border-[#C5A059] pb-0.5 self-start sm:self-auto"
              >
                Reservar turno →
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upcomingAppointments.map((apt) => (
                <article
                  key={apt.id}
                  className="bg-white border border-[#C5A059]/40 rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#2C2A29] tabular-nums">
                        {apt.date} • {apt.startTime} hs
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] border ${
                          STATUS_BADGE[apt.status]
                        }`}
                      >
                        {apt.status}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl text-[#2C2A29]">
                      {apt.service}
                    </h3>
                    <p className="text-xs text-[#5C5552]">
                      Especialista: {apt.specialist}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#C5A059]/25 flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-[#2C2A29] tabular-nums">
                      {formatPrice(apt.price)}
                    </span>
                    <div className="flex items-center gap-3 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          setRescheduleTarget(apt);
                          setNewDate(apt.date);
                          setNewTime(apt.startTime);
                        }}
                        className="text-[#2C2A29] border-b border-[#C5A059] pb-0.5 hover:text-[#7D4E4A] cursor-pointer"
                      >
                        Reprogramar
                      </button>
                      <button
                        type="button"
                        onClick={() => cancelAppointment(apt.id)}
                        className="text-[#8C7678] hover:text-[#9E5659] cursor-pointer"
                      >
                        Cancelar turno
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Historial de servicios */}
          <section className="lg:col-span-7 space-y-4">
            <h2 className="font-serif text-2xl text-[#2C2A29]">
              Historial de servicios
            </h2>
            <div className="bg-white border border-[#C5A059]/35 rounded-2xl divide-y divide-[#C5A059]/20">
              {pastAppointments.map((visit) => (
                <div
                  key={visit.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-medium text-[#2C2A29]">
                      {visit.service}
                    </p>
                    <p className="text-xs text-[#5C5552] mt-0.5">
                      {visit.date} • {visit.specialist} •{" "}
                      {formatPrice(visit.price)}
                    </p>
                  </div>
                  <Link
                    href="/turnos"
                    className="text-xs text-[#2C2A29] border-b border-[#C5A059] pb-0.5 hover:text-[#7D4E4A] self-start sm:self-auto shrink-0"
                  >
                    Volver a reservar
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Mis datos */}
          <section className="lg:col-span-5 space-y-4">
            <h2 className="font-serif text-2xl text-[#2C2A29]">Mis datos</h2>
            <form
              onSubmit={handleSaveProfile}
              className="bg-white border border-[#C5A059]/35 rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#5C5552] mb-1">
                  Nombre y apellido
                </label>
                <input
                  type="text"
                  required
                  value={nameDraft}
                  onChange={(e) => {
                    setNameDraft(e.target.value);
                    setSavedProfileMsg(false);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#FAF6F2]/60 border border-[#C5A059]/40 rounded-lg focus:outline-none focus:border-[#C5A059]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#5C5552] mb-1">
                  Teléfono / WhatsApp
                </label>
                <input
                  type="tel"
                  value={phoneDraft}
                  onChange={(e) => {
                    setPhoneDraft(e.target.value);
                    setSavedProfileMsg(false);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#FAF6F2]/60 border border-[#C5A059]/40 rounded-lg focus:outline-none focus:border-[#C5A059]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#5C5552] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={emailDraft}
                  onChange={(e) => {
                    setEmailDraft(e.target.value);
                    setSavedProfileMsg(false);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#FAF6F2]/60 border border-[#C5A059]/40 rounded-lg focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div className="pt-1 flex items-center justify-between gap-3">
                <span className="text-xs text-[#3B6E52]">
                  {savedProfileMsg ? "Datos actualizados." : ""}
                </span>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-[#C5A059] text-[#2C2A29] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#b59049] transition-colors cursor-pointer"
                >
                  Guardar cambios
                </button>
              </div>
            </form>
          </section>
        </div>
      </main>

      {/* Modal Reprogramar Turno */}
      {rescheduleTarget && (
        <div className="fixed inset-0 z-50 bg-[#2C2A29]/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white border border-[#C5A059]/50 rounded-2xl overflow-hidden shadow-xl">
            <div className="px-5 py-4 bg-[#F6EFEA] border-b border-[#C5A059]/30 flex items-center justify-between">
              <h3 className="font-serif text-xl text-[#2C2A29]">
                Reprogramar turno
              </h3>
              <button
                type="button"
                onClick={() => setRescheduleTarget(null)}
                className="p-1 text-[#5C5552] hover:text-[#2C2A29] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleConfirmReschedule} className="p-5 space-y-4">
              <p className="text-xs text-[#5C5552]">
                {rescheduleTarget.service} • {rescheduleTarget.specialist}
              </p>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#5C5552] mb-1">
                  Nueva fecha
                </label>
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#FAF6F2]/60 border border-[#C5A059]/40 rounded-lg focus:outline-none focus:border-[#C5A059]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#5C5552] mb-1">
                  Nuevo horario
                </label>
                <select
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#FAF6F2]/60 border border-[#C5A059]/40 rounded-lg focus:outline-none focus:border-[#C5A059]"
                >
                  <option value="09:30">09:30 hs</option>
                  <option value="11:00">11:00 hs</option>
                  <option value="14:00">14:00 hs</option>
                  <option value="15:30">15:30 hs</option>
                  <option value="17:00">17:00 hs</option>
                  <option value="18:30">18:30 hs</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setRescheduleTarget(null)}
                  className="px-4 py-2 text-xs text-[#5C5552] border border-[#C5A059]/40 rounded-full cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-medium bg-[#2C2A29] text-[#FAF6F2] rounded-full cursor-pointer"
                >
                  Confirmar cambio
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Diseno1Footer />
      <DesignSwitcher />
    </div>
  );
}
