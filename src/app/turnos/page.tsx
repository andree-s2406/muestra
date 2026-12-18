"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { BookingWizard, WizardTheme } from "@/components/booking/BookingWizard";

function TurnosContent() {
  const searchParams = useSearchParams();
  const rawTheme = searchParams.get("tema");
  const servicio = searchParams.get("servicio");
  const theme: WizardTheme =
    rawTheme === "diseno-1"
      ? "diseno-1"
      : rawTheme === "diseno-2"
        ? "diseno-2"
        : "diseno-3";

  return <BookingWizard theme={theme} initialTreatmentId={servicio} />;
}

export default function PublicTurnosPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center text-xs text-[#2F2223]/65">
          Cargando agenda...
        </div>
      }
    >
      <TurnosContent />
    </Suspense>
  );
}
