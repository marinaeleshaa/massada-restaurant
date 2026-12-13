import type { ReactNode } from "react";
import Navbar from "@/components/layouts/Navbar/Navbar";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
