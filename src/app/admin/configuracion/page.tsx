"use client";

import React, { useState } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

type ConfigTab = "Datos del Estudio" | "Reglas de Reserva" | "Notificaciones";

const TABS: ConfigTab[] = [
  "Datos del Estudio",
  "Reglas de Reserva",
  "Notificaciones",
];

export default function AdminConfiguracionPage() {
  const [activeTab, setActiveTab] = useState<ConfigTab>("Datos del Estudio");
  const [savedNotice, setSavedNotice] = useState(false);

  // Datos del Estudio
  const [studioName, setStudioName] = useState("AURA • Alta Estética & Cuidado");
  const [address, setAddress] = useState(
    "Av. Alvear 1420, Piso 2 • Recoleta, Buenos Aires"
  );
  const [reference, setReference] = useState("Timbre 2B");
  const [hours, setHours] = useState(
    "Martes a Viernes 09:30–19:30 hs • Sábados 09:30–18:00 hs"
  );
  const [whatsapp, setWhatsapp] = useState("+54 9 11 4892 1020");
  const [email, setEmail] = useState("turnos@auraestetica.com.ar");

  // Reglas de Reserva
  const [requireDeposit, setRequireDeposit] = useState(true);
  const [depositPct, setDepositPct] = useState(30);
  const [cancellationHours, setCancellationHours] = useState(24);
  const [minAdvanceHours, setMinAdvanceHours] = useState(4);

  // Notificaciones
  const [whatsappReminder, setWhatsappReminder] = useState(true);
  const [emailConfirmation, setEmailConfirmation] = useState(true);
  const [specialistAlert, setSpecialistAlert] = useState(true);
  const [reminderMessage, setReminderMessage] = useState(
    "Hola {nombre}, te recordamos tu turno en AURA para mañana a las {hora} con {especialista}. Av. Alvear 1420, Piso 2."
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice(true);
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#FFFFFF] text-[#2F2223] flex flex-col lg:flex-row">
      <AdminSidebar activeSection="configuracion" />

      <main className="flex-1 bg-[#FFFFFF] p-4 pb-24 sm:p-7 lg:overflow-y-auto lg:pb-16 space-y-6 min-w-0">
        <div>
          <h1 className="font-serif text-3xl text-[#2F2223] leading-tight">
            Configuración
          </h1>
          <p className="text-xs text-[#8C7678] mt-0.5">
            Datos generales del estudio, políticas de reserva y avisos
            automáticos
          </p>
        </div>

        {/* Pestañas limpias sobre blanco puro */}
        <div className="border-b border-[#EED3D1] flex flex-wrap gap-6">
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveTab(tab);
                  setSavedNotice(false);
                }}
                className={`pb-3 text-xs transition-colors border-b-2 -mb-px cursor-pointer ${
                  active
                    ? "border-[#C48381] text-[#2F2223] font-medium"
                    : "border-transparent text-[#8C7678] hover:text-[#2F2223]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <form
          onSubmit={handleSave}
          className="max-w-3xl bg-white border border-[#EED3D1] rounded-xl p-6 space-y-6"
        >
          {activeTab === "Datos del Estudio" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Nombre del estudio
                  </label>
                  <input
                    type="text"
                    value={studioName}
                    onChange={(e) => {
                      setStudioName(e.target.value);
                      setSavedNotice(false);
                    }}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    WhatsApp oficial
                  </label>
                  <input
                    type="text"
                    value={whatsapp}
                    onChange={(e) => {
                      setWhatsapp(e.target.value);
                      setSavedNotice(false);
                    }}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Dirección completa
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      setSavedNotice(false);
                    }}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Referencia
                  </label>
                  <input
                    type="text"
                    value={reference}
                    onChange={(e) => {
                      setReference(e.target.value);
                      setSavedNotice(false);
                    }}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Horarios de atención
                  </label>
                  <input
                    type="text"
                    value={hours}
                    onChange={(e) => {
                      setHours(e.target.value);
                      setSavedNotice(false);
                    }}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Email de contacto
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSavedNotice(false);
                    }}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "Reglas de Reserva" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between py-2 border-b border-[#F3E2E1]">
                <div>
                  <p className="text-xs font-medium text-[#2F2223]">
                    Seña obligatoria para confirmar turno
                  </p>
                  <p className="text-[11px] text-[#8C7678] mt-0.5">
                    Solicita un anticipo online al momento de agendar desde el
                    sitio público
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setRequireDeposit((v) => !v);
                    setSavedNotice(false);
                  }}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer ${
                    requireDeposit ? "bg-[#C48381]" : "bg-[#E5DADA]"
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                      requireDeposit ? "translate-x-4.5" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Porcentaje de seña (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    disabled={!requireDeposit}
                    value={depositPct}
                    onChange={(e) => {
                      setDepositPct(Number(e.target.value));
                      setSavedNotice(false);
                    }}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381] disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Tolerancia de cancelación (hs)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={72}
                    value={cancellationHours}
                    onChange={(e) => {
                      setCancellationHours(Number(e.target.value));
                      setSavedNotice(false);
                    }}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Anticipación mínima (hs)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={48}
                    value={minAdvanceHours}
                    onChange={(e) => {
                      setMinAdvanceHours(Number(e.target.value));
                      setSavedNotice(false);
                    }}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "Notificaciones" && (
            <div className="space-y-4">
              <div className="divide-y divide-[#F3E2E1]">
                <div className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#2F2223]">
                      Recordatorio automático por WhatsApp
                    </p>
                    <p className="text-[11px] text-[#8C7678]">
                      Envía mensaje 24 horas antes del turno confirmado
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setWhatsappReminder((v) => !v);
                      setSavedNotice(false);
                    }}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer ${
                      whatsappReminder ? "bg-[#C48381]" : "bg-[#E5DADA]"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                        whatsappReminder ? "translate-x-4.5" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                <div className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#2F2223]">
                      Confirmación automática por Email
                    </p>
                    <p className="text-[11px] text-[#8C7678]">
                      Comprobante con fecha, horario y resumen de seña
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setEmailConfirmation((v) => !v);
                      setSavedNotice(false);
                    }}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer ${
                      emailConfirmation ? "bg-[#C48381]" : "bg-[#E5DADA]"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                        emailConfirmation ? "translate-x-4.5" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                <div className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#2F2223]">
                      Aviso inmediato a la especialista
                    </p>
                    <p className="text-[11px] text-[#8C7678]">
                      Notifica altas y reprogramaciones en tiempo real
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSpecialistAlert((v) => !v);
                      setSavedNotice(false);
                    }}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer ${
                      specialistAlert ? "bg-[#C48381]" : "bg-[#E5DADA]"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                        specialistAlert ? "translate-x-4.5" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                  Plantilla de recordatorio
                </label>
                <textarea
                  rows={3}
                  value={reminderMessage}
                  onChange={(e) => {
                    setReminderMessage(e.target.value);
                    setSavedNotice(false);
                  }}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381] leading-relaxed"
                />
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-[#F3E2E1] flex items-center justify-between gap-4">
            <span className="text-xs text-[#3B6E52]">
              {savedNotice ? "Cambios guardados correctamente." : ""}
            </span>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-medium bg-[#C48381] hover:bg-[#B06F6D] text-white rounded-lg transition-colors cursor-pointer"
            >
              Guardar cambios
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
