export const metadata = { robots: { index: false, follow: false } };
import type { ReactNode } from "react";
import { AdminShell } from "@/components/layout/admin-shell";
export default function Layout({ children }: { children: ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
