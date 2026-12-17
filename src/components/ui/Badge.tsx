import { AppointmentStatus } from "@/types";

const STATUS_STYLES: Record<AppointmentStatus, string> = {
  Confirmada: "bg-[#EEF4F1] text-[#3D6B58] border-[#CFE0D7]",
  Pendiente: "bg-[#FAF5EA] text-[#9A742B] border-[#E8DEC4]",
  Completada: "bg-[#F2EFEA] text-[#5B5754] border-[#DFD9D0]",
  Cancelada: "bg-[#F9EDED] text-[#9E5855] border-[#EBD2D1]",
};

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.12em] font-medium border ${STATUS_STYLES[status]}`}
    >
      <span className="w-1 h-1 rounded-full bg-current" />
      {status}
    </span>
  );
}
