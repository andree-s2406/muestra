import Link from "next/link";

export function Diseno2Footer() {
  return (
    <footer className="bg-[#7D4E4A] text-[#FAF6F2] border-t border-[#C5A059]/45 pt-10 pb-24 md:pt-14 md:pb-8">
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 items-start">
          {/* Logo */}
          <div className="col-span-2 md:col-span-1 mb-1 md:mb-0 pb-5 md:pb-0 border-b border-white/15 md:border-b-0">
            <p className="font-serif text-3xl tracking-[0.12em]">AURA</p>
          </div>

          {/* Navegación */}
          <div>
            <p className="text-[11px] tracking-[0.16em] uppercase font-medium text-[#E5C98E] mb-2.5">
              Navegación
            </p>
            <ul className="space-y-2.5 text-sm text-[#FAF6F2]/90">
              <li>
                <Link href="/diseno-2/catalogo" className="hover:text-white">
                  Servicios &amp; Tratamientos
                </Link>
              </li>
              <li>
                <Link
                  href="/diseno-2/catalogo?categoria=boutique"
                  className="hover:text-white"
                >
                  Boutique en Casa
                </Link>
              </li>
              <li>
                <Link href="/diseno-2#ubicacion" className="hover:text-white">
                  Ubicación &amp; Horarios
                </Link>
              </li>
              <li>
                <Link href="/turnos?tema=diseno-2" className="hover:text-white">
                  Reservar Turno
                </Link>
              </li>
            </ul>
          </div>

          {/* Políticas */}
          <div>
            <p className="text-[11px] tracking-[0.16em] uppercase font-medium text-[#E5C98E] mb-2.5">
              Políticas
            </p>
            <ul className="space-y-2.5 text-sm text-[#FAF6F2]/90">
              <li>Cancelación con 24 hs</li>
              <li>Tolerancia máxima 15 min</li>
              <li>Diagnóstico sin cargo</li>
            </ul>
          </div>
        </div>

        {/* Cierre inferior equilibrado */}
        <div className="mt-8 pt-5 border-t border-white/15 flex items-center justify-between text-xs text-[#FAF6F2]/75">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-white/30 underline-offset-4 hover:text-white transition-colors"
          >
            @aura.estetica
          </a>
          <p>© 2026 AURA • ESTÉTICA</p>
        </div>
      </div>
    </footer>
  );
}
