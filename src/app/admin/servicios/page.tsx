"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Plus, X } from "lucide-react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminServiceItem } from "@/data/admin-mock-data";
import { TREATMENTS, formatPrice } from "@/data/mock-data";
import { ServiceCategory } from "@/types";

const SLUG_TO_CATEGORY: Record<string, "Todas" | ServiceCategory> = {
  color: "Color de pelo",
  alisados: "Alisados",
  unas: "Uñas",
  pestanas: "Pestañas",
};

const CATEGORY_TO_SLUG: Record<ServiceCategory, string> = {
  "Color de pelo": "color",
  Alisados: "alisados",
  Uñas: "unas",
  Pestañas: "pestanas",
};

const CATEGORIES: Array<"Todas" | ServiceCategory> = [
  "Todas",
  "Color de pelo",
  "Alisados",
  "Uñas",
  "Pestañas",
];

const INITIAL_SERVICES: AdminServiceItem[] = TREATMENTS.map((t) => ({
  id: t.id,
  name: t.name,
  category: t.category,
  durationMinutes: t.durationMinutes,
  price: t.price,
  shortDescription: t.shortDescription,
  active: true,
}));

function AdminServiciosContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawCat = searchParams.get("categoria") ?? "";
  const activeCategory: "Todas" | ServiceCategory =
    SLUG_TO_CATEGORY[rawCat] ?? "Todas";

  const [services, setServices] =
    useState<AdminServiceItem[]>(INITIAL_SERVICES);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] =
    useState<ServiceCategory>("Color de pelo");
  const [formDuration, setFormDuration] = useState(60);
  const [formPrice, setFormPrice] = useState(45000);
  const [formDescription, setFormDescription] = useState("");
  const [formActive, setFormActive] = useState(true);

  const filteredServices = useMemo(() => {
    if (activeCategory === "Todas") return services;
    return services.filter((s) => s.category === activeCategory);
  }, [services, activeCategory]);

  const handleSelectCategory = (cat: "Todas" | ServiceCategory) => {
    if (cat === "Todas") {
      router.push("/admin/servicios");
    } else {
      router.push(`/admin/servicios?categoria=${CATEGORY_TO_SLUG[cat]}`);
    }
  };

  const toggleVisibility = (id: string) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
  };

  const updateField = (
    id: string,
    field: "durationMinutes" | "price",
    value: number
  ) => {
    if (Number.isNaN(value) || value < 0) return;
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const openNewModal = () => {
    setEditingId(null);
    setFormName("");
    setFormCategory(
      activeCategory === "Todas" ? "Color de pelo" : activeCategory
    );
    setFormDuration(60);
    setFormPrice(45000);
    setFormDescription("");
    setFormActive(true);
    setModalOpen(true);
  };

  const openEditModal = (service: AdminServiceItem) => {
    setEditingId(service.id);
    setFormName(service.name);
    setFormCategory(service.category);
    setFormDuration(service.durationMinutes);
    setFormPrice(service.price);
    setFormDescription(service.shortDescription);
    setFormActive(service.active);
    setModalOpen(true);
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;
    if (editingId) {
      setServices((prev) =>
        prev.map((s) =>
          s.id === editingId
            ? {
                ...s,
                name: formName.trim(),
                category: formCategory,
                durationMinutes: formDuration,
                price: formPrice,
                shortDescription: formDescription.trim(),
                active: formActive,
              }
            : s
        )
      );
    } else {
      const created: AdminServiceItem = {
        id: `tr-${String(services.length + 1).padStart(2, "0")}`,
        name: formName.trim(),
        category: formCategory,
        durationMinutes: formDuration,
        price: formPrice,
        shortDescription:
          formDescription.trim() || "Tratamiento personalizado en estudio.",
        active: formActive,
      };
      setServices((prev) => [...prev, created]);
    }
    setModalOpen(false);
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#FFFFFF] text-[#2F2223] flex flex-col lg:flex-row">
      <AdminSidebar
        activeSection="servicios"
        activeServiceCategory={activeCategory}
      />

      <main className="flex-1 bg-[#FFFFFF] p-4 pb-24 sm:p-7 lg:overflow-y-auto lg:pb-16 space-y-5 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl text-[#2F2223] leading-tight">
              Servicios &amp; Precios
            </h1>
            <p className="text-xs text-[#8C7678] mt-0.5">
              Carta editable de tratamientos, duraciones, tarifas y visibilidad
              en agenda online
            </p>
          </div>

          <button
            type="button"
            onClick={openNewModal}
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C48381] hover:bg-[#B06F6D] text-white text-xs font-medium transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-3.5 h-3.5" />
            Nuevo Servicio
          </button>
        </div>

        {/* Móvil (< md): + Nuevo Servicio a la izquierda y Categoría dropdown a la derecha */}
        <div className="md:hidden flex items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={openNewModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C48381] hover:bg-[#B06F6D] text-white text-xs font-medium transition-colors cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Nuevo Servicio
          </button>

          <div className="relative flex-1 min-w-0 max-w-[200px]">
            <select
              aria-label="Filtrar por categoría"
              value={activeCategory}
              onChange={(e) =>
                handleSelectCategory(e.target.value as "Todas" | ServiceCategory)
              }
              className="w-full appearance-none bg-white border border-[#EED3D1] rounded-lg pl-3 pr-7 py-2 text-xs text-[#2F2223] focus:outline-none focus:border-[#C48381] truncate"
            >
              {CATEGORIES.map((cat) => {
                const count =
                  cat === "Todas"
                    ? services.length
                    : services.filter((s) => s.category === cat).length;
                return (
                  <option key={`msel-${cat}`} value={cat}>
                    Categoría: {cat === "Todas" ? "Todas" : cat} ({count})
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
        </div>

        {/* Filtros por categoría en escritorio (md+) */}
        <div className="hidden md:flex items-center gap-1.5 flex-wrap">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            const count =
              cat === "Todas"
                ? services.length
                : services.filter((s) => s.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleSelectCategory(cat)}
                className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#C48381] text-white border-[#C48381] font-medium"
                    : "bg-white text-[#5A4647] border-[#EED3D1] hover:border-[#C48381]"
                }`}
              >
                {cat === "Todas" ? "Todos" : cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Tarjetas limpias en móvil (< md) */}
        <div className="md:hidden space-y-3">
          {filteredServices.map((service) => (
            <article
              key={`mob-${service.id}`}
              className={`bg-white border border-[#EED3D1] rounded-xl p-4 space-y-3 ${
                service.active ? "" : "opacity-75 bg-[#FAF6F6]/60"
              }`}
            >
              {/* Línea superior: nombre completo + categoría en 1 línea */}
              <div className="flex items-start justify-between gap-2.5">
                <h2 className="font-medium text-sm text-[#2F2223] leading-snug">
                  {service.name}
                </h2>
                <span className="shrink-0 whitespace-nowrap px-2.5 py-0.5 rounded-full text-[10px] bg-[#F9ECEB] text-[#5A4647] border border-[#EED3D1]">
                  {service.category}
                </span>
              </div>

              {/* Línea media: descripción completa */}
              <p className="text-xs text-[#5A4647] leading-relaxed">
                {service.shortDescription}
              </p>

              {/* Línea inferior: Duración y Precio editables lado a lado */}
              <div className="grid grid-cols-2 gap-3 pt-2.5 border-t border-[#F3E2E1]">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Duración
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      min={15}
                      step={5}
                      value={service.durationMinutes}
                      onChange={(e) =>
                        updateField(
                          service.id,
                          "durationMinutes",
                          Number(e.target.value)
                        )
                      }
                      aria-label={`Duración móvil de ${service.name}`}
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#EED3D1] rounded-md tabular-nums focus:outline-none focus:border-[#C48381]"
                    />
                    <span className="text-[11px] text-[#8C7678] shrink-0">
                      min
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Precio ($)
                  </label>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-[#8C7678] shrink-0">$</span>
                    <input
                      type="number"
                      min={0}
                      step={1000}
                      value={service.price}
                      onChange={(e) =>
                        updateField(
                          service.id,
                          "price",
                          Number(e.target.value)
                        )
                      }
                      aria-label={`Precio móvil de ${service.name}`}
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#EED3D1] rounded-md tabular-nums focus:outline-none focus:border-[#C48381]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => toggleVisibility(service.id)}
                  className="inline-flex items-center gap-2 cursor-pointer"
                >
                  <span
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                      service.active ? "bg-[#C48381]" : "bg-[#E5DADA]"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                        service.active ? "translate-x-4.5" : "translate-x-1"
                      }`}
                    />
                  </span>
                  <span
                    className={`text-[11px] font-medium ${
                      service.active ? "text-[#3B6E52]" : "text-[#8C7678]"
                    }`}
                  >
                    {service.active ? "Activo" : "Oculto"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => openEditModal(service)}
                  className="text-xs font-medium text-[#C48381] hover:text-[#2F2223] cursor-pointer"
                >
                  Editar
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Tabla editable escritorio intacta (md+) */}
        <div className="hidden md:block bg-white border border-[#EED3D1] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EED3D1] bg-[#F9ECEB]/40 text-[11px] uppercase tracking-wider text-[#8C7678]">
                  <th className="py-3 px-4 font-medium">Servicio</th>
                  <th className="py-3 px-4 font-medium">Categoría</th>
                  <th className="py-3 px-4 font-medium">Duración (min)</th>
                  <th className="py-3 px-4 font-medium">Precio ($)</th>
                  <th className="py-3 px-4 font-medium">Visibilidad</th>
                  <th className="py-3 px-4 font-medium text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3E2E1] text-xs">
                {filteredServices.map((service) => (
                  <tr
                    key={service.id}
                    className={`transition-colors ${
                      service.active
                        ? "hover:bg-[#F9ECEB]/20"
                        : "bg-[#FAF6F6]/60 text-[#8C7678]"
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-[#2F2223]">
                        {service.name}
                      </p>
                      <p className="text-[11px] text-[#8C7678] line-clamp-1 max-w-md">
                        {service.shortDescription}
                      </p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] bg-[#F9ECEB] text-[#5A4647] border border-[#EED3D1]">
                        {service.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="inline-flex items-center gap-1">
                        <input
                          type="number"
                          min={15}
                          step={5}
                          value={service.durationMinutes}
                          onChange={(e) =>
                            updateField(
                              service.id,
                              "durationMinutes",
                              Number(e.target.value)
                            )
                          }
                          aria-label={`Duración de ${service.name}`}
                          className="w-16 px-2 py-1 text-xs bg-white border border-[#EED3D1] rounded-md tabular-nums focus:outline-none focus:border-[#C48381]"
                        />
                        <span className="text-[11px] text-[#8C7678]">min</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="inline-flex items-center gap-1.5">
                        <input
                          type="number"
                          min={0}
                          step={1000}
                          value={service.price}
                          onChange={(e) =>
                            updateField(
                              service.id,
                              "price",
                              Number(e.target.value)
                            )
                          }
                          aria-label={`Precio de ${service.name}`}
                          className="w-24 px-2 py-1 text-xs bg-white border border-[#EED3D1] rounded-md tabular-nums focus:outline-none focus:border-[#C48381]"
                        />
                        <span className="text-[11px] text-[#8C7678] tabular-nums hidden xl:inline">
                          ({formatPrice(service.price)})
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => toggleVisibility(service.id)}
                        className="inline-flex items-center gap-2 cursor-pointer"
                      >
                        <span
                          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                            service.active ? "bg-[#C48381]" : "bg-[#E5DADA]"
                          }`}
                        >
                          <span
                            className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                              service.active
                                ? "translate-x-4.5"
                                : "translate-x-1"
                            }`}
                          />
                        </span>
                        <span
                          className={`text-[11px] font-medium ${
                            service.active ? "text-[#3B6E52]" : "text-[#8C7678]"
                          }`}
                        >
                          {service.active ? "Activo" : "Oculto"}
                        </span>
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => openEditModal(service)}
                        className="text-xs font-medium text-[#C48381] hover:text-[#2F2223] transition-colors cursor-pointer"
                      >
                        Editar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Modal Crear / Editar Servicio */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#2F2223]/35 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white border border-[#EED3D1] rounded-2xl shadow-xl overflow-hidden">
            <div className="px-6 py-4 bg-[#F9ECEB] border-b border-[#EED3D1] flex items-center justify-between">
              <h2 className="font-serif text-xl text-[#2F2223]">
                {editingId ? "Editar Servicio" : "Nuevo Servicio"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-[#5A4647] hover:text-[#2F2223] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="p-6 space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                  Nombre del servicio
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Ej. Gloss Iluminador Express"
                  className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1">
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Categoría
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) =>
                      setFormCategory(e.target.value as ServiceCategory)
                    }
                    className="w-full px-2.5 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  >
                    <option value="Color de pelo">Color de pelo</option>
                    <option value="Alisados">Alisados</option>
                    <option value="Uñas">Uñas</option>
                    <option value="Pestañas">Pestañas</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Duración (min)
                  </label>
                  <input
                    type="number"
                    min={15}
                    step={5}
                    value={formDuration}
                    onChange={(e) => setFormDuration(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                    Precio ($)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={500}
                    value={formPrice}
                    onChange={(e) => setFormPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8C7678] mb-1">
                  Descripción breve
                </label>
                <textarea
                  rows={2}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#EED3D1] rounded-lg focus:outline-none focus:border-[#C48381]"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-[#2F2223] cursor-pointer">
                <input
                  type="checkbox"
                  checked={formActive}
                  onChange={(e) => setFormActive(e.target.checked)}
                  className="accent-[#C48381]"
                />
                Visible para reservas online
              </label>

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
                  {editingId ? "Guardar cambios" : "Crear servicio"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminServiciosPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center text-xs text-[#8C7678]">
          Cargando servicios...
        </div>
      }
    >
      <AdminServiciosContent />
    </Suspense>
  );
}
