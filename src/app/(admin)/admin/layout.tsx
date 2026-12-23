import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminShell } from "@/components/layout/admin-shell";
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: {
    default: "Quản trị",
    template: "%s · Quản trị MGTA",
  },
};
export default function Layout({ children }: { children: ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
