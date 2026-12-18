import Link from "next/link";

export function Diseno3Footer() {
  return (
    <footer
      id="espacio"
      className="bg-[#FFFFFF] border-t border-[#D4A3A0]/45 pt-10 pb-24 md:py-12 px-5 sm:px-8 lg:px-14 text-[#2F2223]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-6 md:gap-8 text-xs items-start">
          {/* Marca */}
          <div className="col-span-2 md:col-span-4 pb-4 md:pb-0 border-b border-[#D4A3A0]/30 md:border-b-0">
            <p className="font-serif text-2xl tracking-[0.22em] font-light">
              AURA
            </p>
          </div>

          {/* El Espacio */}
          <div className="col-span-1 md:col-span-4 space-y-1.5 text-[#2F2223]/75">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4A3A0]">
              El Espacio
            </p>
            <p className="text-[#2F2223]">Av. Alvear 1420, Recoleta</p>
            <p>Mar a Vie 09:30–19:30 • Sáb 09:30–18:00</p>
            <a
              href="tel:+5491148921020"
              className="inline-block tabular-nums hover:text-[#2F2223] pt-0.5"
            >
              +54 9 11 4892 1020
            </a>
          </div>

          {/* Índice */}
          <div className="col-span-1 md:col-span-4 md:justify-self-end space-y-1.5 text-[#2F2223]/75">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4A3A0]">
              Índice
            </p>
            <ul className="space-y-1.5">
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
                <Link href="/turnos" className="hover:text-[#2F2223]">
                  Reservar Turno
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Línea divisoria inferior */}
        <div className="mt-8 pt-5 border-t border-[#D4A3A0]/40 flex items-center justify-between text-xs text-[#2F2223]/65">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[#D4A3A0]/60 underline-offset-4 hover:text-[#2F2223] transition-colors"
          >
            @aura.estetica
          </a>
          <p>© 2026 AURA • ESTÉTICA</p>
        </div>
      </div>
    </footer>
  );
}
