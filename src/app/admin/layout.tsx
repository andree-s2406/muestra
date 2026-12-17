import React from "react";
import { DesignSwitcher } from "@/components/layout/DesignSwitcher";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <DesignSwitcher />
    </>
  );
}
