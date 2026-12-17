import Link from "next/link";

export function Diseno2Footer() {
  return (
    <footer className="bg-[#7D4E4A] text-[#FAF6F2] border-t border-[#C5A059]/45 py-14">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 text-xs">
        <div className="md:col-span-5 space-y-2">
          <p className="font-serif text-3xl tracking-[0.12em]">AURA</p>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#FAF6F2]/75">
            Alta Estética &amp; Ritual
          </p>
          <p className="text-[#FAF6F2]/80 max-w-sm pt-2 leading-relaxed">
            Estudio privado especializado en color de pelo, alisados orgánicos,
            uñas y pestañas. Atención exclusiva con cita previa.
          </p>
        </div>

        <div className="md:col-span-3 space-y-2">
          <p className="uppercase tracking-[0.18em] text-[#C5A059]">
            Navegación
          </p>
          <ul className="space-y-1.5 text-[#FAF6F2]/85">
            <li>
              <Link href="/diseno-2/catalogo" className="hover:text-white">
                Servicios &amp; Rituales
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
              <Link href="/admin/turnos" className="hover:text-white">
                Panel de Especialistas
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-2">
          <p className="uppercase tracking-[0.18em] text-[#C5A059]">Políticas</p>
          <ul className="space-y-1.5 text-[#FAF6F2]/85">
            <li>Cancelación con 24 hs</li>
            <li>Tolerancia máxima 15 min</li>
            <li>Diagnóstico sin cargo</li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-2 md:text-right">
          <p className="uppercase tracking-[0.18em] text-[#C5A059]">Redes</p>
          <p className="text-[#FAF6F2]/85">@aura.estetica</p>
          <p className="text-[#FAF6F2]/60 pt-2">© 2026 AURA Atelier</p>
        </div>
      </div>
    </footer>
  );
}
