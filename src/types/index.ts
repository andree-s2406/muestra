export type UserRole = "ADMIN" | "SPECIALIST";

export type ServiceCategory =
  | "Color de pelo"
  | "Alisados"
  | "Uñas"
  | "Pestañas";

export interface Treatment {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  durationMinutes: number;
  price: number;
  shortDescription: string;
  featured?: boolean;
  bestseller?: boolean;
  tag?: string;
  image: string;
  bullets?: string[];
}

export interface Product {
  id: string;
  name: string;
  category: ServiceCategory;
  size: string;
  price: number;
  shortDescription: string;
  bestseller?: boolean;
  image: string;
}

export interface Specialist {
  id: string;
  name: string;
  role: string;
  specialty: string;
  initials: string;
  accentColor: string;
}

export type AppointmentStatus =
  | "Confirmada"
  | "Pendiente"
  | "Completada"
  | "Cancelada";

export interface Appointment {
  id: string;
  clientName: string;
  clientPhone: string;
  treatmentId: string;
  treatmentName: string;
  category: ServiceCategory;
  specialistId: string;
  specialistName: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  durationMinutes: number;
  price: number;
  status: AppointmentStatus;
  notes?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  treatment: string;
  quote: string;
  visitDate: string;
}

export interface CartItem {
  kind: "service" | "product";
  id: string;
  name: string;
  category: string;
  price: number;
  durationMinutes?: number;
  quantity: number;
}
