"use client";

import React, { useMemo, useState } from "react";
import { Phone, Plus, Search, X } from "lucide-react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import {
  AdminClient,
  ClientTag,
  INITIAL_CLIENTS,
} from "@/data/admin-mock-data";
import { formatPrice } from "@/data/mock-data";

const TAG_FILTERS: Array<"Todas" | ClientTag> = [
  "Todas",
  "Frecuente",
  "VIP",
  "Nueva",
];

const TAG_STYLES: Record<ClientTag, string> = {
  VIP: "bg-[#F6E3E3] text-[#9E5659] border-[#EED3D1]",
  Frecuente: "bg-[#EFF6F1] text-[#3B6E52] border-[#CBE3D3]",
  Nueva: "bg-[#FDF2EA] text-[#9A6B2F] border-[#F3D8C5]",
};

export default function AdminClientesPage() {
  const [clients, setClients] = useState<AdminClient[]>(INITIAL_CLIENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [tagFilter, setTagFilter] = useState<"Todas" | ClientTag>("Todas");
  const [selectedClient, setSelectedClient] = useState<AdminClient | null>(
    null
  );
  const [notesDraft, setNotesDraft] = useState("");
  const [notesSavedBanner, setNotesSavedBanner] = useState(false);

  const [newModalOpen, setNewModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newTag, setNewTag] = useState<ClientTag>("Nueva");
  const [newNotes, setNewNotes] = useState("");

  const filteredClients = useMemo(() => {
    return clients.filter((c) => {
      if (tagFilter !== "Todas" && c.tag !== tagFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          c.name.toLowerCase().includes(q) ||
          c.phone.toLowerCase().includes(q) ||
          c.topService.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [clients, tagFilter, searchQuery]);

  const openClientDrawer = (client: AdminClient) => {
    setSelectedClient(client);
    setNotesDraft(client.technicalNotes);
    setNotesSavedBanner(false);
  };

  const handleSaveNotes = () => {
    if (!selectedClient) return;
    setClients((prev) =>
      prev.map((c) =>
        c.id === selectedClient.id ? { ...c, technicalNotes: notesDraft } : c
      )
    );
    setSelectedClient((prev) =>
      prev ? { ...prev, technicalNotes: notesDraft } : null
    );
    setNotesSavedBanner(true);
  };

  const handleCreateClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const created: AdminClient = {
      id: `cl-${String(clients.length + 1).padStart(2, "0")}`,
      name: newName.trim(),
      phone: newPhone.trim() || "+54 9 11 ...",
      email: newEmail.trim() || "sin-email@aura.com",
      tag: newTag,
      lastVisit: "Sin visitas",
      topService: "Consulta inicial",
      totalSpent: 0,
      technicalNotes: newNotes.trim() || "Sin notas técnicas registradas.",
      history: [],
    };
    setClients((prev) => [created, ...prev]);
    setNewModalOpen(false);
    setNewName("");
    setNewPhone("");
    setNewEmail("");
    setNewNotes("");
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#FFFFFF] text-[#2F2223] flex flex-col lg:flex-row">
      <AdminSidebar activeSection="clientes" />

      <main className="flex-1 bg-[#FFFFFF] p-4 pb-24 sm:p-7 lg:overflow-y-auto lg:pb-16 space-y-5 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl text-[#2F2223] leading-tight">
              Clientes &amp; CRM
            </h1>
            <p className="text-xs text-[#8C7678] mt-0.5">
              Historial de visitas, fórmulas técnicas de color y preferencias
              personales
            </p>
          </div>

          <button
            type="button"
            onClick={() => setNewModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C48381] hover:bg-[#B06F6D] text-white text-xs font-medium transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-3.5 h-3.5" />
            Nuevo Cliente
          </button>
        </div>

        {/* Barra de búsqueda y filtro por etiquetas */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap pb-1 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {TAG_FILTERS.map((tag) => {
              const active = tagFilter === tag;
              const count =
                tag === "Todas"
                  ? clients.length
                  : clients.filter((c) => c.tag === tag).length;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setTagFilter(tag)}
                  className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#C48381] text-white border-[#C48381] font-medium"
                      : "bg-white text-[#5A4647] border-[#EED3D1] hover:border-[#C48381]"
                  }`}
                >
                  {tag} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-3.5 h-3.5 text-[#8C7678] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por nombre o WhatsApp..."
              className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
            />
          </div>
        </div>

        {/* Tarjetas limpias en móvil (< md) */}
        <div className="md:hidden space-y-2.5">
          {filteredClients.length === 0 ? (
            <div className="bg-white border border-[#EED3D1] rounded-xl p-6 text-center text-xs text-[#8C7678]">
              No se encontraron clientas con ese criterio.
            </div>
          ) : (
            filteredClients.map((client) => (
              <article
                key={`mob-${client.id}`}
                onClick={() => openClientDrawer(client)}
                className="bg-white border border-[#EED3D1] rounded-xl p-3.5 space-y-2 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-medium text-sm text-[#2F2223]">
                    {client.name}
                  </h2>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] border shrink-0 ${
                      TAG_STYLES[client.tag]
                    }`}
                  >
                    {client.tag}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 text-[11px] text-[#5A4647]">
                  <span className="tabular-nums truncate">
                    {client.phone} • Última: {client.lastVisit}
                  </span>
                  <a
                    href={`tel:${client.phone}`}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Contactar a ${client.name}`}
                    className="p-1.5 rounded-full border border-[#EED3D1] text-[#5A4647] hover:text-[#C48381] shrink-0"
                  >
                    <Phone className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Tabla limpia sobre blanco puro en escritorio (md+) */}
        <div className="hidden md:block bg-white border border-[#EED3D1] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EED3D1] bg-[#F9ECEB]/40 text-[11px] uppercase tracking-wider text-[#8C7678]">
                  <th className="py-3 px-4 font-medium">Cliente</th>
                  <th className="py-3 px-4 font-medium">Teléfono / WhatsApp</th>
                  <th className="py-3 px-4 font-medium">Última visita</th>
                  <th className="py-3 px-4 font-medium">
                    Servicio más realizado
                  </th>
                  <th className="py-3 px-4 font-medium text-right">
                    Total gastado
                  </th>
                  <th className="py-3 px-4 font-medium text-right">Ficha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3E2E1] text-xs">
                {filteredClients.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-10 text-center text-[#8C7678]"
                    >
                      No se encontraron clientas con ese criterio.
                    </td>
                  </tr>
                ) : (
                  filteredClients.map((client) => (
                    <tr
                      key={client.id}
                      className="hover:bg-[#F9ECEB]/25 transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2.5">
                          <span className="font-medium text-[#2F2223]">
                            {client.name}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] border ${
                              TAG_STYLES[client.tag]
                            }`}
                          >
                            {client.tag}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-[#5A4647] tabular-nums">
                        {client.phone}
                      </td>
                      <td className="py-3.5 px-4 text-[#5A4647]">
                        {client.lastVisit}
                      </td>
                      <td className="py-3.5 px-4 text-[#2F2223]">
                        {client.topService}
                      </td>
                      <td className="py-3.5 px-4 text-right font-medium text-[#2F2223] tabular-nums">
                        {formatPrice(client.totalSpent)}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => openClientDrawer(client)}
                          className="text-xs font-medium text-[#C48381] hover:text-[#2F2223] transition-colors cursor-pointer"
                        >
                          Ver ficha →
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Drawer lateral de Ficha de Cliente */}
      {selectedClient && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-[#2F2223]/30 backdrop-blur-xs"
            onClick={() => setSelectedClient(null)}
          />
          <aside className="relative z-10 w-full max-w-md bg-white border-l border-[#D4A3A0]/60 h-full overflow-y-auto flex flex-col justify-between shadow-xl">
            <div>
              <div className="px-6 py-5 bg-[#F9ECEB] border-b border-[#EED3D1] flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-serif text-2xl text-[#2F2223]">
                      {selectedClient.name}
                    </h2>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] border ${
                        TAG_STYLES[selectedClient.tag]
                      }`}
                    >
                      {selectedClient.tag}
                    </span>
                  </div>
                  <p className="text-xs text-[#5A4647] mt-1 tabular-nums">
                    {selectedClient.phone} • {selectedClient.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedClient(null)}
                  className="p-1 text-[#5A4647] hover:text-[#2F2223] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-3 pb-5 border-b border-[#F3E2E1]">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#8C7678]">
                      Total acumulado
                    </p>
                    <p className="font-serif text-2xl text-[#2F2223] mt-0.5 tabular-nums">
                      {formatPrice(selectedClient.totalSpent)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#8C7678]">
                      Última visita
                    </p>
                    <p className="text-sm font-medium text-[#2F2223] mt-1.5">
                      {selectedClient.lastVisit}
                    </p>
                  </div>
                </div>

                {/* Notas técnicas editables */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] uppercase tracking-wider text-[#8C7678] font-medium">
                      Notas técnicas y fórmulas
                    </label>
                    {notesSavedBanner && (
                      <span className="text-[11px] text-[#3B6E52]">
                        Guardado
                      </span>
                    )}
                  </div>
                  <textarea
                    rows={4}
                    value={notesDraft}
                    onChange={(e) => {
                      setNotesDraft(e.target.value);
                      setNotesSavedBanner(false);
                    }}
                    className="w-full px-3.5 py-2.5 text-xs text-[#2F2223] bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381] leading-relaxed"
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleSaveNotes}
                      className="px-3.5 py-1.5 text-xs font-medium bg-[#C48381] hover:bg-[#B06F6D] text-white rounded-lg transition-colors cursor-pointer"
                    >
                      Guardar notas técnicas
                    </button>
                  </div>
                </div>

                {/* Historial de turnos */}
                <div className="space-y-3 pt-2 border-t border-[#F3E2E1]">
                  <p className="text-[11px] uppercase tracking-wider text-[#8C7678] font-medium">
                    Historial de turnos ({selectedClient.history.length})
                  </p>
                  {selectedClient.history.length === 0 ? (
                    <p className="text-xs text-[#8C7678]">
                      Aún no registra turnos completados.
                    </p>
                  ) : (
                    <div className="divide-y divide-[#F3E2E1] border border-[#EED3D1] rounded-xl">
                      {selectedClient.history.map((visit) => (
                        <div
                          key={visit.id}
                          className="p-3.5 flex items-center justify-between gap-3 text-xs"
                        >
                          <div>
                            <p className="font-medium text-[#2F2223]">
                              {visit.service}
                            </p>
                            <p className="text-[11px] text-[#8C7678] mt-0.5">
                              {visit.date} • {visit.specialist}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="font-medium text-[#2F2223] tabular-nums">
                              {formatPrice(visit.amount)}
                            </p>
                            <p className="text-[10px] text-[#8C7678]">
                              {visit.status}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Modal Nuevo Cliente */}
      {newModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#2F2223]/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white border border-[#EED3D1] rounded-2xl shadow-xl overflow-hidden">
            <div className="px-6 py-4 bg-[#F9ECEB] border-b border-[#EED3D1] flex items-center justify-between">
              <h2 className="font-serif text-xl text-[#2F2223]">
                Nuevo Cliente
              </h2>
              <button
                type="button"
                onClick={() => setNewModalOpen(false)}
                className="p-1 text-[#5A4647] hover:text-[#2F2223] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateClient} className="p-6 space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                  Nombre completo
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Ej. Carolina Méndez"
                  className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    WhatsApp
                  </label>
                  <input
                    type="text"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+54 9 11 ..."
                    className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Etiqueta
                  </label>
                  <select
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value as ClientTag)}
                    className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  >
                    <option value="Nueva">Nueva</option>
                    <option value="Frecuente">Frecuente</option>
                    <option value="VIP">VIP</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="cliente@email.com"
                  className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                  Notas técnicas iniciales
                </label>
                <textarea
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="Fórmula, alergias o preferencias..."
                  className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setNewModalOpen(false)}
                  className="px-4 py-2 text-xs text-[#5A4647] border border-[#EED3D1] rounded-lg hover:bg-[#F9ECEB] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-medium bg-[#C48381] hover:bg-[#B06F6D] text-white rounded-lg cursor-pointer"
                >
                  Guardar cliente
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
