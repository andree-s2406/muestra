"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Diseno1Navbar } from "@/components/diseno-1/Navbar";
import { Diseno1Footer } from "@/components/diseno-1/Footer";
import { DesignSwitcher } from "@/components/layout/DesignSwitcher";
import { useAuth } from "@/context/AuthContext";

type AuthTab = "login" | "register";

export default function CuentaIngresarPage() {
  const router = useRouter();
  const { user, hydrated, login, register } = useAuth();
  const [tab, setTab] = useState<AuthTab>("login");

  // Login state
  const [loginEmail, setLoginEmail] = useState("valeria@auraestetica.com.ar");
  const [loginPassword, setLoginPassword] = useState("aura2026");

  // Register state
  const [regName, setRegName] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");

  useEffect(() => {
    if (hydrated && user) {
      router.replace("/cuenta");
    }
  }, [hydrated, user, router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(loginEmail);
    router.push("/cuenta");
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim()) return;
    register({
      name: regName,
      phone: regPhone || "+54 9 11 ...",
      email: regEmail,
    });
    router.push("/cuenta");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F2] text-[#2C2A29] overflow-x-clip">
      <Diseno1Navbar />

      <main className="flex-1 flex items-center justify-center px-5 pt-24 sm:pt-28 pb-12 sm:pb-16">
        <div className="w-full max-w-md bg-white border border-[#C5A059]/40 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
              ÁREA PERSONAL
            </p>
            <h1 className="font-serif text-3xl text-[#2C2A29]">
              Tu cuenta en AURA
            </h1>
            <p className="text-xs text-[#5C5552]">
              Consulta tus próximos turnos, reprograma o revisa tu historial
            </p>
          </div>

          {/* Pestañas superiores */}
          <div className="grid grid-cols-2 border-b border-[#C5A059]/30">
            <button
              type="button"
              onClick={() => setTab("login")}
              className={`pb-3 text-xs uppercase tracking-[0.14em] border-b-2 -mb-px transition-colors cursor-pointer ${
                tab === "login"
                  ? "border-[#C5A059] text-[#2C2A29] font-medium"
                  : "border-transparent text-[#5C5552] hover:text-[#2C2A29]"
              }`}
            >
              Iniciar sesión
            </button>
            <button
              type="button"
              onClick={() => setTab("register")}
              className={`pb-3 text-xs uppercase tracking-[0.14em] border-b-2 -mb-px transition-colors cursor-pointer ${
                tab === "register"
                  ? "border-[#C5A059] text-[#2C2A29] font-medium"
                  : "border-transparent text-[#5C5552] hover:text-[#2C2A29]"
              }`}
            >
              Crear cuenta
            </button>
          </div>

          {tab === "login" ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#5C5552] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="tu@email.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F2]/60 border border-[#C5A059]/40 rounded-lg focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#5C5552] mb-1">
                  Contraseña
                </label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F2]/60 border border-[#C5A059]/40 rounded-lg focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#2C2A29] text-[#FAF6F2] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#3d3a39] transition-colors cursor-pointer"
              >
                Ingresar
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#5C5552] mb-1">
                  Nombre y apellido
                </label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Ej. Valeria Mendoza"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F2]/60 border border-[#C5A059]/40 rounded-lg focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#5C5552] mb-1">
                  Teléfono / WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="+54 9 11 5412 8890"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F2]/60 border border-[#C5A059]/40 rounded-lg focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#5C5552] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="tu@email.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F2]/60 border border-[#C5A059]/40 rounded-lg focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#5C5552] mb-1">
                  Contraseña
                </label>
                <input
                  type="password"
                  required
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F2]/60 border border-[#C5A059]/40 rounded-lg focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#C5A059] text-[#2C2A29] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#b59049] transition-colors cursor-pointer"
              >
                Registrarse
              </button>
            </form>
          )}
        </div>
      </main>

      <Diseno1Footer />
      <DesignSwitcher />
    </div>
  );
}
