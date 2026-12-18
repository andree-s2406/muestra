"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { ServiceCategory, UserRole } from "@/types";

export type AdminNavSection =
  | "turnos"
  | "equipo"
  | "clientes"
  | "servicios"
  | "ventas"
  | "metricas"
  | "cupones"
  | "configuracion";

interface AdminSidebarProps {
  activeSection: AdminNavSection;
  activeServiceCategory?: "Todas" | ServiceCategory;
  appointmentsCount?: number;
  role?: UserRole;
  onToggleRole?: () => void;
}

const SERVICE_SUBLINKS: Array<{
  label: string;
  slug: string;
  category: ServiceCategory;
}> = [
  { label: "Color", slug: "color", category: "Color de pelo" },
  { label: "Alisados", slug: "alisados", category: "Alisados" },
  { label: "Uñas", slug: "unas", category: "Uñas" },
  { label: "Pestañas", slug: "pestanas", category: "Pestañas" },
];

export function AdminSidebar({
  activeSection,
  activeServiceCategory,
  appointmentsCount = 6,
  role: controlledRole,
  onToggleRole,
}: AdminSidebarProps) {
  const [internalRole, setInternalRole] = useState<UserRole>("ADMIN");
  const [servicesMenuOpen, setServicesMenuOpen] = useState(
    activeSection === "servicios"
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const role = controlledRole ?? internalRole;
  const handleToggleRole =
    onToggleRole ??
    (() => setInternalRole((r) => (r === "ADMIN" ? "SPECIALIST" : "ADMIN")));

  const navItemClass = (isActive: boolean) =>
    isActive
      ? "block px-3.5 py-2.5 bg-[#FFFFFF] text-[#2F2223] rounded-lg shadow-xs border border-[#EED3D1] font-medium"
      : "block px-3.5 py-2 text-[#5A4647] hover:bg-[#FFFFFF]/60 rounded-lg transition-colors";

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <>
      {/* Header móvil compacto (< lg) */}
      <header className="lg:hidden sticky top-0 z-40 bg-[#F9ECEB] border-b border-[#D4A3A0]/50">
        <div className="h-14 px-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            className="p-2 -ml-2 text-[#2F2223] hover:text-[#C48381] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 stroke-[1.5]" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.5]" />
            )}
          </button>

          <Link href="/admin/turnos" onClick={closeMobile} className="text-center">
            <span className="font-serif text-base tracking-[0.16em] text-[#2F2223]">
              AURA <span className="text-[#C48381]">•</span> ADMIN
            </span>
          </Link>

          <button
            type="button"
            onClick={handleToggleRole}
            aria-label="Cambiar rol"
            className="w-8 h-8 rounded-full bg-[#C48381] text-white text-[11px] font-medium flex items-center justify-center shrink-0 cursor-pointer"
          >
            {role === "ADMIN" ? "AD" : "CV"}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Menú móvil AURA Admin"
            className="border-t border-[#D4A3A0]/40 bg-[#F9ECEB] px-4 py-3 space-y-1 text-xs max-h-[calc(100vh-3.5rem)] overflow-y-auto"
          >
            <Link
              href="/admin/turnos"
              onClick={closeMobile}
              className={`${navItemClass(
                activeSection === "turnos"
              )} flex items-center justify-between`}
            >
              <span>Calendario / Agenda</span>
              {activeSection === "turnos" && (
                <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-[#C48381] text-white tabular-nums">
                  {appointmentsCount}
                </span>
              )}
            </Link>

            <Link
              href="/admin/equipo"
              onClick={closeMobile}
              className={navItemClass(activeSection === "equipo")}
            >
              Equipo
            </Link>

            <Link
              href="/admin/clientes"
              onClick={closeMobile}
              className={navItemClass(activeSection === "clientes")}
            >
              Clientes &amp; CRM
            </Link>

            <Link
              href="/admin/servicios"
              onClick={closeMobile}
              className={navItemClass(activeSection === "servicios")}
            >
              Servicios &amp; Precios
            </Link>

            <Link
              href="/admin/ventas"
              onClick={closeMobile}
              className={navItemClass(activeSection === "ventas")}
            >
              Ventas &amp; Caja
            </Link>

            <Link
              href="/admin/metricas"
              onClick={closeMobile}
              className={navItemClass(activeSection === "metricas")}
            >
              Métricas &amp; Reportes
            </Link>

            <Link
              href="/admin/cupones"
              onClick={closeMobile}
              className={navItemClass(activeSection === "cupones")}
            >
              Cupones &amp; Promos
            </Link>

            <Link
              href="/admin/configuracion"
              onClick={closeMobile}
              className={navItemClass(activeSection === "configuracion")}
            >
              Configuración
            </Link>

            <div className="pt-2 mt-2 border-t border-[#D4A3A0]/40 text-center">
              <Link
                href="/diseno-3"
                onClick={closeMobile}
                className="inline-block py-1.5 text-xs text-[#2F2223] hover:text-[#C48381]"
              >
                Volver al sitio público ↗
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Sidebar Desktop intacto (lg+) */}
      <aside className="hidden lg:flex lg:w-60 lg:h-full lg:overflow-y-auto shrink-0 bg-[#F9ECEB] border-r border-[#D4A3A0]/50 flex-col justify-between p-5 pb-16 gap-6">
        <div className="space-y-5">
          <div className="text-center pt-1 pb-2">
            <Link href="/diseno-3" className="inline-block">
              <p className="font-serif text-2xl tracking-[0.18em] text-[#2F2223] leading-none">
                AURA
              </p>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#8C7678] mt-1">
                ADMIN
              </p>
            </Link>
          </div>

          <button
            type="button"
            onClick={handleToggleRole}
            className="w-full px-3 py-2 bg-[#FFFFFF]/80 border border-[#EED3D1] rounded-lg flex items-center gap-2.5 text-left hover:border-[#C48381] transition-colors cursor-pointer"
          >
            <span className="w-6 h-6 rounded-full bg-[#C48381] text-white text-[10px] font-medium flex items-center justify-center shrink-0">
              {role === "ADMIN" ? "AD" : "CV"}
            </span>
            <span className="text-[11px] text-[#2F2223] truncate">
              {role === "ADMIN"
                ? "Administrador • Recoleta"
                : "Camila Vega • Mi Agenda"}
            </span>
          </button>

          <nav className="space-y-1 text-xs">
            <Link
              href="/admin/turnos"
              className={`${navItemClass(
                activeSection === "turnos"
              )} flex items-center justify-between`}
            >
              <span>Calendario / Agenda</span>
              {activeSection === "turnos" && (
                <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-[#C48381] text-white tabular-nums">
                  {appointmentsCount}
                </span>
              )}
            </Link>

            <Link
              href="/admin/equipo"
              className={navItemClass(activeSection === "equipo")}
            >
              Equipo
            </Link>

            <Link
              href="/admin/clientes"
              className={navItemClass(activeSection === "clientes")}
            >
              Clientes &amp; CRM
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setServicesMenuOpen((v) => !v)}
                className={`w-full px-3.5 py-2 flex items-center justify-between rounded-lg transition-colors cursor-pointer ${
                  activeSection === "servicios"
                    ? "bg-[#FFFFFF] text-[#2F2223] shadow-xs border border-[#EED3D1] font-medium"
                    : "text-[#5A4647] hover:bg-[#FFFFFF]/60"
                }`}
              >
                <span>Servicios &amp; Precios</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    servicesMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {servicesMenuOpen && (
                <div className="pl-6 pr-2 py-1.5 space-y-1 text-[11px]">
                  <Link
                    href="/admin/servicios"
                    className={`block py-1 transition-colors ${
                      activeSection === "servicios" &&
                      activeServiceCategory === "Todas"
                        ? "text-[#C48381] font-medium"
                        : "text-[#5A4647] hover:text-[#2F2223]"
                    }`}
                  >
                    Todos los servicios
                  </Link>
                  {SERVICE_SUBLINKS.map((sub) => {
                    const isSubActive =
                      activeSection === "servicios" &&
                      activeServiceCategory === sub.category;
                    return (
                      <Link
                        key={sub.slug}
                        href={`/admin/servicios?categoria=${sub.slug}`}
                        className={`block py-1 transition-colors ${
                          isSubActive
                            ? "text-[#C48381] font-medium"
                            : "text-[#5A4647] hover:text-[#2F2223]"
                        }`}
                      >
                        {sub.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/admin/ventas"
              className={navItemClass(activeSection === "ventas")}
            >
              Ventas &amp; Caja
            </Link>

            <Link
              href="/admin/metricas"
              className={navItemClass(activeSection === "metricas")}
            >
              Métricas &amp; Reportes
            </Link>

            <Link
              href="/admin/cupones"
              className={navItemClass(activeSection === "cupones")}
            >
              Cupones &amp; Promos
            </Link>

            <Link
              href="/admin/configuracion"
              className={navItemClass(activeSection === "configuracion")}
            >
              Configuración
            </Link>
          </nav>
        </div>

        <div className="pt-4 border-t border-[#D4A3A0]/40 text-center space-y-1">
          <Link
            href="/diseno-3"
            className="inline-block text-xs text-[#2F2223] hover:text-[#C48381] transition-colors"
          >
            Volver al sitio público ↗
          </Link>
          <p className="text-[11px] text-[#8C7678]">
            Sede Recoleta • Buenos Aires
          </p>
        </div>
      </aside>
    </>
  );
}
