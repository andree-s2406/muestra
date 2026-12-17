"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
}

export interface ClientAppointment {
  id: string;
  date: string;
  startTime: string;
  service: string;
  specialist: string;
  price: number;
  status: "Confirmado" | "Pendiente" | "Completado" | "Cancelado";
}

interface AuthContextValue {
  user: UserProfile | null;
  hydrated: boolean;
  upcomingAppointments: ClientAppointment[];
  pastAppointments: ClientAppointment[];
  login: (email: string) => void;
  register: (profile: UserProfile) => void;
  logout: () => void;
  updateProfile: (profile: UserProfile) => void;
  rescheduleAppointment: (id: string, date: string, startTime: string) => void;
  cancelAppointment: (id: string) => void;
  bookAppointment: (
    apt: Omit<ClientAppointment, "id" | "status">
  ) => ClientAppointment;
}

const STORAGE_USER_KEY = "aura_client_user_v1";
const STORAGE_UPCOMING_KEY = "aura_client_upcoming_v1";

const DEFAULT_UPCOMING: ClientAppointment[] = [
  {
    id: "TUR-104",
    date: "2026-12-18",
    startTime: "15:30",
    service: "Balayage Couture & Gloss",
    specialist: "Camila Vega",
    price: 95000,
    status: "Confirmado",
  },
  {
    id: "TUR-109",
    date: "2026-12-23",
    startTime: "11:00",
    service: "Manicura Rusa & Kapping Nude",
    specialist: "Sofía Morales",
    price: 32000,
    status: "Pendiente",
  },
];

const DEFAULT_PAST: ClientAppointment[] = [
  {
    id: "TUR-082",
    date: "2026-11-12",
    startTime: "10:00",
    service: "Alisado Orgánico de Seda",
    specialist: "Camila Vega",
    price: 78000,
    status: "Completado",
  },
  {
    id: "TUR-061",
    date: "2026-10-03",
    startTime: "16:00",
    service: "Lifting de Pestañas & Laminado",
    specialist: "Valentina Ruiz",
    price: 29000,
    status: "Completado",
  },
];

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [upcomingAppointments, setUpcomingAppointments] =
    useState<ClientAppointment[]>(DEFAULT_UPCOMING);
  const [pastAppointments] = useState<ClientAppointment[]>(DEFAULT_PAST);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      try {
        const rawUser = localStorage.getItem(STORAGE_USER_KEY);
        if (rawUser) {
          setUser(JSON.parse(rawUser) as UserProfile);
        }
        const rawUpcoming = localStorage.getItem(STORAGE_UPCOMING_KEY);
        if (rawUpcoming) {
          setUpcomingAppointments(
            JSON.parse(rawUpcoming) as ClientAppointment[]
          );
        }
      } catch {
        // Ignore storage errors
      }
      setHydrated(true);
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  const persistUser = useCallback((nextUser: UserProfile | null) => {
    setUser(nextUser);
    try {
      if (nextUser) {
        localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(nextUser));
      } else {
        localStorage.removeItem(STORAGE_USER_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistUpcoming = useCallback((nextList: ClientAppointment[]) => {
    setUpcomingAppointments(nextList);
    try {
      localStorage.setItem(STORAGE_UPCOMING_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const login = useCallback(
    (email: string) => {
      const cleanEmail = email.trim() || "valeria@auraestetica.com.ar";
      const inferredName = cleanEmail
        .split("@")[0]
        .replace(/[._-]/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
      persistUser({
        name: inferredName || "Valeria Mendoza",
        phone: "+54 9 11 5412 8890",
        email: cleanEmail,
      });
    },
    [persistUser]
  );

  const register = useCallback(
    (profile: UserProfile) => {
      persistUser({
        name: profile.name.trim(),
        phone: profile.phone.trim(),
        email: profile.email.trim(),
      });
    },
    [persistUser]
  );

  const logout = useCallback(() => {
    persistUser(null);
  }, [persistUser]);

  const updateProfile = useCallback(
    (profile: UserProfile) => {
      persistUser(profile);
    },
    [persistUser]
  );

  const rescheduleAppointment = useCallback(
    (id: string, date: string, startTime: string) => {
      persistUpcoming(
        upcomingAppointments.map((apt) =>
          apt.id === id
            ? { ...apt, date, startTime, status: "Confirmado" }
            : apt
        )
      );
    },
    [upcomingAppointments, persistUpcoming]
  );

  const cancelAppointment = useCallback(
    (id: string) => {
      persistUpcoming(
        upcomingAppointments.filter((apt) => apt.id !== id)
      );
    },
    [upcomingAppointments, persistUpcoming]
  );

  const bookAppointment = useCallback(
    (apt: Omit<ClientAppointment, "id" | "status">) => {
      const created: ClientAppointment = {
        ...apt,
        id: `TUR-${Math.floor(120 + Math.random() * 800)}`,
        status: "Confirmado",
      };
      persistUpcoming([created, ...upcomingAppointments]);
      return created;
    },
    [upcomingAppointments, persistUpcoming]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        hydrated,
        upcomingAppointments,
        pastAppointments,
        login,
        register,
        logout,
        updateProfile,
        rescheduleAppointment,
        cancelAppointment,
        bookAppointment,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return ctx;
}
