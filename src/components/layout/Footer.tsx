import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-surface">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 py-14 grid grid-cols-1 md:grid-cols-12 gap-10 text-xs text-charcoal-muted">
        <div className="md:col-span-5 space-y-3">
          <div>
            <p className="font-serif text-2xl tracking-[0.14em] text-charcoal">
              AURA
            </p>
            <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
              Estética &amp; Bienestar
            </p>
          </div>
          <p className="leading-relaxed max-w-sm">
            Estudio boutique especializado en color de pelo, alisados orgánicos,
            manicura de precisión y diseño de pestañas. Atención exclusiva con
            cita previa.
          </p>
        </div>

        <div className="md:col-span-3 space-y-2.5">
          <p className="uppercase tracking-[0.18em] text-charcoal font-medium">
            Ubicación &amp; Horarios
          </p>
          <p>Av. Alvear 1420, Piso 2 · Atelier Privado</p>
          <p>Martes a Sábado · 09:30 a 19:30 hs</p>
          <p className="text-charcoal">+54 9 11 4892 1020</p>
        </div>

        <div className="md:col-span-2 space-y-2.5">
          <p className="uppercase tracking-[0.18em] text-charcoal font-medium">
            Explorar
          </p>
          <ul className="space-y-1.5">
            <li>
              <Link href="/servicios" className="hover:text-gold transition-colors">
                Carta de Servicios
              </Link>
            </li>
            <li>
              <Link
                href="/servicios?categoria=Productos+Boutique"
                className="hover:text-gold transition-colors"
              >
                Boutique Capilar &amp; Uñas
              </Link>
            </li>
            <li>
              <Link href="/admin/turnos" className="hover:text-gold transition-colors">
                Acceso Especialistas
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-2.5 md:text-right">
          <p className="uppercase tracking-[0.18em] text-charcoal font-medium">
            Redes
          </p>
          <p>@aura.estetica</p>
          <p className="text-[11px] text-charcoal-muted/80">
            © 2026 AURA Atelier
          </p>
        </div>
      </div>
    </footer>
  );
}
