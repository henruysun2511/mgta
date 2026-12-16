export const metadata = { robots: { index: false, follow: false } };
import type { ReactNode } from "react";
import { PublicShell } from "@/components/layout/public-shell";
import { AuthGuard } from "@/features/auth/components/auth-guard";
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <PublicShell>
      <AuthGuard>{children}</AuthGuard>
    </PublicShell>
  );
}
