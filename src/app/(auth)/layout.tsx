export const metadata = { robots: { index: false, follow: false } };
import type { ReactNode } from "react";
export default function Layout({ children }: { children: ReactNode }) {
  return <main>{children}</main>;
}
