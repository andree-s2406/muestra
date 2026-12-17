import Link from "next/link";

export function Diseno3Footer() {
  return (
    <footer
      id="espacio"
      className="bg-[#FFFFFF] border-t border-[#D4A3A0]/45 py-12 px-6 sm:px-8 lg:px-14 text-[#2F2223]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 text-xs">
        <div className="md:col-span-5 space-y-2">
          <p className="font-serif text-2xl tracking-[0.22em] font-light">
            AURA
          </p>
          <p className="text-[#2F2223]/65 max-w-sm leading-relaxed">
            Atelier de autor en color, alisados orgánicos, manicura y mirada.
            Atención privada con cita previa.
          </p>
        </div>

        <div className="md:col-span-3 space-y-1.5 text-[#2F2223]/75">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4A3A0]">
            El Espacio
          </p>
          <p className="text-[#2F2223]">Av. Alvear 1420, Recoleta</p>
          <p>Mar a Vie 09:30–19:30 • Sáb 09:30–18:00</p>
          <p className="tabular-nums">+54 9 11 4892 1020</p>
        </div>

        <div className="md:col-span-2 space-y-1.5 text-[#2F2223]/75">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4A3A0]">
            Índice
          </p>
          <ul className="space-y-1">
            <li>
              <Link href="/diseno-3/catalogo" className="hover:text-[#2F2223]">
                Carta de Servicios
              </Link>
            </li>
            <li>
              <Link
                href="/diseno-3/catalogo?categoria=boutique"
                className="hover:text-[#2F2223]"
              >
                Boutique
              </Link>
            </li>
            <li>
              <Link href="/admin/turnos" className="hover:text-[#2F2223]">
                Agenda Interna
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-1.5 md:text-right text-[#2F2223]/75">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4A3A0]">
            Redes
          </p>
          <p>@aura.estetica</p>
          <p className="text-[11px] text-[#2F2223]/50 pt-1">
            © 2026 AURA Atelier
          </p>
        </div>
      </div>
    </footer>
  );
}
