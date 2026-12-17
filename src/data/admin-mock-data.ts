import { AppointmentStatus, ServiceCategory } from "@/types";

export interface AdminSpecialist {
  id: string;
  name: string;
  specialty: string;
  initials: string;
  status: "En servicio" | "Disponible" | "Ocupado";
  workDays: string[];
  startTime: string;
  endTime: string;
  breakTime: string;
  occupancy: number;
  todayAppointments: number;
  commissionPct: number;
}

export const INITIAL_ADMIN_SPECIALISTS: AdminSpecialist[] = [
  {
    id: "sp-1",
    name: "Camila Vega",
    specialty: "Color & Alisados",
    initials: "CV",
    status: "En servicio",
    workDays: ["Mar", "Mié", "Jue", "Vie", "Sáb"],
    startTime: "09:30",
    endTime: "19:00",
    breakTime: "13:30 - 14:15",
    occupancy: 80,
    todayAppointments: 3,
    commissionPct: 45,
  },
  {
    id: "sp-2",
    name: "Sofía Morales",
    specialty: "Uñas & Manicura",
    initials: "SM",
    status: "Disponible",
    workDays: ["Mar", "Mié", "Jue", "Vie", "Sáb"],
    startTime: "09:30",
    endTime: "18:30",
    breakTime: "13:00 - 13:45",
    occupancy: 65,
    todayAppointments: 2,
    commissionPct: 40,
  },
  {
    id: "sp-3",
    name: "Valentina Ruiz",
    specialty: "Pestañas & Mirada",
    initials: "VR",
    status: "Disponible",
    workDays: ["Mié", "Jue", "Vie", "Sáb"],
    startTime: "10:00",
    endTime: "19:00",
    breakTime: "14:00 - 14:30",
    occupancy: 40,
    todayAppointments: 1,
    commissionPct: 40,
  },
];

export type ClientTag = "VIP" | "Frecuente" | "Nueva";

export interface ClientVisit {
  id: string;
  date: string;
  service: string;
  specialist: string;
  status: AppointmentStatus;
  amount: number;
}

export interface AdminClient {
  id: string;
  name: string;
  phone: string;
  email: string;
  tag: ClientTag;
  lastVisit: string;
  topService: string;
  totalSpent: number;
  technicalNotes: string;
  history: ClientVisit[];
}

export const INITIAL_CLIENTS: AdminClient[] = [
  {
    id: "cl-01",
    name: "Valeria Mendoza",
    phone: "+54 9 11 5412 8890",
    email: "valeria.mendoza@gmail.com",
    tag: "VIP",
    lastVisit: "16 Dic 2026",
    topService: "Balayage Couture & Gloss",
    totalSpent: 284000,
    technicalNotes:
      "Fórmula coloración: 7.1 + 8.31 vol. 20 en raíz. Matiz perlado 10 min en largos con baño ácido.",
    history: [
      {
        id: "APT-201",
        date: "16 Dic 2026",
        service: "Balayage Couture & Gloss",
        specialist: "Camila Vega",
        status: "Completada",
        amount: 95000,
      },
      {
        id: "APT-164",
        date: "04 Nov 2026",
        service: "Baño de Color & Nutrición",
        specialist: "Camila Vega",
        status: "Completada",
        amount: 54000,
      },
      {
        id: "APT-112",
        date: "18 Sep 2026",
        service: "Balayage Couture & Gloss",
        specialist: "Camila Vega",
        status: "Completada",
        amount: 95000,
      },
    ],
  },
  {
    id: "cl-02",
    name: "Isabella Rossi",
    phone: "+54 9 11 6120 3311",
    email: "isabella.rossi@hotmail.com",
    tag: "Frecuente",
    lastVisit: "16 Dic 2026",
    topService: "Manicura Rusa & Kapping Nude",
    totalSpent: 128000,
    technicalNotes:
      "Base rubber milky rose + top coat sin capa de inhibición. Cutícula sensible, fresa llama grano fino.",
    history: [
      {
        id: "APT-202",
        date: "16 Dic 2026",
        service: "Manicura Rusa & Kapping Nude",
        specialist: "Sofía Morales",
        status: "Confirmada",
        amount: 32000,
      },
      {
        id: "APT-170",
        date: "22 Nov 2026",
        service: "Manicura Rusa & Kapping Nude",
        specialist: "Sofía Morales",
        status: "Completada",
        amount: 32000,
      },
    ],
  },
  {
    id: "cl-03",
    name: "Lucía Fernández",
    phone: "+54 9 11 4982 7701",
    email: "lucia.fernandez@gmail.com",
    tag: "Nueva",
    lastVisit: "16 Dic 2026",
    topService: "Lifting de Pestañas & Laminado",
    totalSpent: 29000,
    technicalNotes:
      "Molde talla M, tiempo de exposición loción 1: 9 minutos. Tinte negro azulado 6 minutos.",
    history: [
      {
        id: "APT-203",
        date: "16 Dic 2026",
        service: "Lifting de Pestañas & Laminado",
        specialist: "Valentina Ruiz",
        status: "Confirmada",
        amount: 29000,
      },
    ],
  },
  {
    id: "cl-04",
    name: "Andrea Castellanos",
    phone: "+54 9 11 5871 4409",
    email: "andrea.castellanos@gmail.com",
    tag: "VIP",
    lastVisit: "16 Dic 2026",
    topService: "Alisado Orgánico de Seda",
    totalSpent: 202000,
    technicalNotes:
      "Cabello poroso en medios. Plancha a 195°C con 8 pasadas por mecha fina. Sin vapor.",
    history: [
      {
        id: "APT-204",
        date: "16 Dic 2026",
        service: "Alisado Orgánico de Seda",
        specialist: "Camila Vega",
        status: "Pendiente",
        amount: 78000,
      },
      {
        id: "APT-138",
        date: "10 Oct 2026",
        service: "Bioterapia Capilar Anti-Frizz",
        specialist: "Camila Vega",
        status: "Completada",
        amount: 46000,
      },
    ],
  },
  {
    id: "cl-05",
    name: "Mariana Alarcón",
    phone: "+54 9 11 6332 1955",
    email: "mariana.alarcon@gmail.com",
    tag: "Frecuente",
    lastVisit: "12 Dic 2026",
    topService: "Esculpidas Soft Gel Minimal",
    totalSpent: 152000,
    technicalNotes:
      "Forma almendrada corta #3. Tono translúcido Warm Ivory.",
    history: [
      {
        id: "APT-189",
        date: "12 Dic 2026",
        service: "Esculpidas Soft Gel Minimal",
        specialist: "Sofía Morales",
        status: "Completada",
        amount: 38000,
      },
    ],
  },
];

export interface AdminServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  durationMinutes: number;
  price: number;
  shortDescription: string;
  active: boolean;
}

export type PaymentMethod =
  | "Efectivo"
  | "Transferencia"
  | "Tarjeta"
  | "Mercado Pago";

export type PaymentStatus = "Pagado" | "Seña" | "Pendiente";

export interface CashMovement {
  id: string;
  time: string;
  concept: string;
  clientOrProvider: string;
  type: "Ingreso" | "Gasto";
  method: PaymentMethod;
  status: PaymentStatus;
  amount: number;
}

export const INITIAL_MOVEMENTS: CashMovement[] = [
  {
    id: "MOV-401",
    time: "12:00",
    concept: "Balayage Couture & Gloss",
    clientOrProvider: "Valeria Mendoza",
    type: "Ingreso",
    method: "Tarjeta",
    status: "Pagado",
    amount: 95000,
  },
  {
    id: "MOV-402",
    time: "10:15",
    concept: "Seña Alisado Orgánico de Seda",
    clientOrProvider: "Andrea Castellanos",
    type: "Ingreso",
    method: "Transferencia",
    status: "Seña",
    amount: 25000,
  },
  {
    id: "MOV-403",
    time: "11:10",
    concept: "Manicura Rusa & Kapping Nude",
    clientOrProvider: "Isabella Rossi",
    type: "Ingreso",
    method: "Mercado Pago",
    status: "Pagado",
    amount: 32000,
  },
  {
    id: "MOV-404",
    time: "11:55",
    concept: "Lifting de Pestañas & Laminado",
    clientOrProvider: "Lucía Fernández",
    type: "Ingreso",
    method: "Efectivo",
    status: "Pendiente",
    amount: 29000,
  },
  {
    id: "MOV-405",
    time: "14:30",
    concept: "Saldo Balayage Couture & Gloss",
    clientOrProvider: "Mariana Alarcón",
    type: "Ingreso",
    method: "Transferencia",
    status: "Pendiente",
    amount: 65000,
  },
  {
    id: "MOV-406",
    time: "09:10",
    concept: "Reposición insumos pigmentos orgánicos",
    clientOrProvider: "Laboratorio Botánico Sur",
    type: "Gasto",
    method: "Transferencia",
    status: "Pagado",
    amount: 42000,
  },
];

export interface AdminCoupon {
  id: string;
  code: string;
  description: string;
  discountType: "percentage" | "fixed";
  value: number;
  expiresAt: string;
  usedCount: number;
  maxUses: number;
  active: boolean;
}

export const INITIAL_COUPONS: AdminCoupon[] = [
  {
    id: "cp-01",
    code: "BIENVENIDA15",
    description: "15% de descuento en tu primera visita al estudio",
    discountType: "percentage",
    value: 15,
    expiresAt: "31 Ene 2027",
    usedCount: 18,
    maxUses: 50,
    active: true,
  },
  {
    id: "cp-02",
    code: "PACKBRILLO",
    description: "Descuento fijo combinando Color + Alisado Orgánico",
    discountType: "fixed",
    value: 15000,
    expiresAt: "28 Feb 2027",
    usedCount: 9,
    maxUses: 30,
    active: true,
  },
  {
    id: "cp-03",
    code: "LASHCLUB",
    description: "10% OFF en Lifting de Pestañas y mantenimiento",
    discountType: "percentage",
    value: 10,
    expiresAt: "15 Ene 2027",
    usedCount: 24,
    maxUses: 40,
    active: true,
  },
  {
    id: "cp-04",
    code: "INVIERNO20",
    description: "Promoción estacional de temporada anterior",
    discountType: "percentage",
    value: 20,
    expiresAt: "30 Sep 2026",
    usedCount: 35,
    maxUses: 35,
    active: false,
  },
];
