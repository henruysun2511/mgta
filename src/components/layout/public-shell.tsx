"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { publicNavigation } from "@/config/navigation";
import { isAdminRole } from "@/config/roles";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { useLogout } from "@/features/auth/queries/use-auth-query";
import { NotificationMenu } from "@/features/notifications/components/notification-menu";
import { useGetSetting } from "@/features/settings/queries/use-setting-query";
import { SiteFooter } from "./site-footer";
export function PublicShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const session = useAuthStore();
  const logout = useLogout();
  const { data: setting } = useGetSetting();
  const links = publicNavigation.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      aria-current={pathname === item.href ? "page" : undefined}
      className={`rounded-md px-3 py-2 text-sm font-medium hover:bg-secondary ${pathname === item.href ? "bg-secondary" : ""}`}
    >
      {item.label}
    </Link>
  ));
  return (
    <>
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
          <Link href="/" aria-label="MGTA · Trang chủ">
            <img
              src={setting?.logo || "/assets/images/logoNoBackground.png"}
              alt="MGTA"
              className="h-12 w-24 object-contain"
            />
          </Link>
          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center lg:flex"
          >
            {links}
          </nav>
          <div className="flex items-center gap-2">
            {session.hydrated && session.accessToken ? (
              <>
                <NotificationMenu />
                <Button variant="outline" asChild>
                  <Link
                    href={
                      isAdminRole(session.user?.roleId)
                        ? "/admin/overview"
                        : "/profile"
                    }
                  >
                    {isAdminRole(session.user?.roleId)
                      ? "Quản trị"
                      : session.user?.username || "Hồ sơ"}
                  </Link>
                </Button>
                <Button
                  variant="ghost"
                  className="hidden sm:inline-flex"
                  disabled={logout.isPending}
                  onClick={() => logout.mutate()}
                >
                  Đăng xuất
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/auth/login">Đăng nhập</Link>
                </Button>
                <Button asChild className="hidden sm:inline-flex">
                  <Link href="/auth/register">Đăng ký</Link>
                </Button>
              </>
            )}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Mở menu"
                >
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>MGTA</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col p-5">
                  {links}
                  <Link href="/profile" className="px-3 py-2">
                    Hồ sơ
                  </Link>
                  <Link href="/auth/register" className="px-3 py-2">
                    Đăng ký
                  </Link>
                  {session.accessToken && (
                    <Button variant="outline" onClick={() => logout.mutate()}>
                      Đăng xuất
                    </Button>
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
