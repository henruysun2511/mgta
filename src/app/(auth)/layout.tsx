export const metadata = { robots: { index: false, follow: false } };
import type { ReactNode } from "react";
import Link from "next/link";
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="border-b px-6 py-4">
        <Link href="/" className="font-black text-primary">
          MGTA · Trang chủ
        </Link>
      </header>
      <main className="min-h-[85dvh] bg-gradient-to-br from-pink-50 to-cyan-50">
        {children}
      </main>
    </>
  );
}
