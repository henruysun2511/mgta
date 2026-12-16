"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { adminNavigation } from "@/config/navigation";
import { useLogout } from "@/features/auth/queries/use-auth-query";
import { AuthGuard } from "@/features/auth/components/auth-guard";
import { NotificationMenu } from "@/features/notifications/components/notification-menu";
export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const logout = useLogout();
  const navigation = (
    <nav aria-label="Quản trị" className="flex flex-col gap-1">
      {adminNavigation.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          className={`rounded-lg px-4 py-3 text-sm hover:bg-secondary ${pathname === item.href ? "bg-secondary font-bold text-primary" : ""}`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
  return (
    <AuthGuard admin>
      <div className="min-h-dvh bg-muted/30 lg:grid lg:grid-cols-[240px_1fr]">
        <aside className="sticky top-0 hidden h-dvh flex-col border-r bg-card p-4 lg:flex">
          <Link
            href="/"
            className="mb-8 px-4 py-3 text-2xl font-black text-primary"
          >
            MGTA
          </Link>
          {navigation}
          <Button
            variant="outline"
            className="mt-auto"
            disabled={logout.isPending}
            onClick={() => logout.mutate()}
          >
            Đăng xuất
          </Button>
        </aside>
        <div className="min-w-0">
          <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b bg-card p-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Mở menu quản trị"
                >
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>MGTA · Quản trị</SheetTitle>
                </SheetHeader>
                <div className="p-4">{navigation}</div>
              </SheetContent>
            </Sheet>
            <span className="font-semibold">MGTA · Quản trị</span>
            <div className="flex items-center gap-3">
              <NotificationMenu />
              <Button variant="outline" asChild>
                <Link href="/">Trang chủ</Link>
              </Button>
            </div>
          </header>
          <main className="mx-auto max-w-[1600px] p-4 md:p-8">{children}</main>
        </div>
      </div>
    </AuthGuard>
  );
}
