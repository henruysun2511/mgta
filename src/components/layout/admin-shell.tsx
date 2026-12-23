"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  Menu,
  LayoutDashboard,
  ShieldCheck,
  UsersRound,
  GraduationCap,
  CalendarDays,
  BookOpenCheck,
  Sparkles,
  ClipboardList,
  Newspaper,
  Trash2,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { adminNavigation } from "@/config/navigation";
import { ErrorState } from "@/components/common/states";
import { usePermissions } from "@/features/auth/queries/use-permissions";
import { useLogout } from "@/features/auth/queries/use-auth-query";
import { AuthGuard } from "@/features/auth/components/auth-guard";
import { NotificationMenu } from "@/features/notifications/components/notification-menu";
import { BrandText } from "./brand-text";
const sidebarEvent = "mgta-admin-sidebar-change";
let fallbackCollapsed = false;
function subscribeSidebar(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(sidebarEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(sidebarEvent, callback);
  };
}
function sidebarSnapshot() {
  try {
    return localStorage.getItem("mgta-admin-sidebar-collapsed") === "1";
  } catch {
    return fallbackCollapsed;
  }
}
export function AdminShell({ children }: { children: ReactNode }) {
  const collapsed = useSyncExternalStore(
    subscribeSidebar,
    sidebarSnapshot,
    () => false,
  );
  function toggleSidebar() {
    const next = !collapsed;
    fallbackCollapsed = next;
    try {
      localStorage.setItem("mgta-admin-sidebar-collapsed", next ? "1" : "0");
    } catch {
      /* Keep the current session usable. */
    }
    window.dispatchEvent(new Event(sidebarEvent));
  }
  const pathname = usePathname();
  const { can } = usePermissions();
  const page = adminNavigation.find((item) => item.href === pathname);
  const logout = useLogout();
  const icons = [
    LayoutDashboard,
    ShieldCheck,
    UsersRound,
    GraduationCap,
    CalendarDays,
    BookOpenCheck,
    Sparkles,
    ClipboardList,
    Newspaper,
    Trash2,
  ];
  const navigation = (mobile = false) => (
    <nav aria-label="Quản trị" className="flex flex-col gap-1">
      {adminNavigation.map((item, index) => {
        if (!can(...item.permissions)) return null;
        const Icon = icons[index];
        const link = (
          <Link
            key={item.href}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            title={item.label}
            className={`flex items-center gap-3 rounded-sm border-2 px-3 py-2 text-sm font-bold ${pathname === item.href ? "border-border bg-yellow shadow-paper-ink" : "border-transparent hover:border-border hover:bg-white/30"}`}
          >
            <Icon className="size-5 shrink-0" aria-hidden="true" />
            {(mobile || !collapsed) && item.label}
          </Link>
        );
        return mobile ? (
          <SheetClose key={item.href} asChild>
            {link}
          </SheetClose>
        ) : (
          link
        );
      })}
    </nav>
  );
  return (
    <AuthGuard admin>
      <div
        className={`admin-workspace min-h-dvh lg:grid ${collapsed ? "lg:grid-cols-[72px_minmax(0,1fr)]" : "lg:grid-cols-[220px_minmax(0,1fr)]"}`}
      >
        <aside className="sticky top-0 hidden h-dvh flex-col gap-4 overflow-y-auto border-r-2 bg-pink p-3 lg:flex">
          <div className="flex items-center justify-between gap-1">
            <Link href="/" className="text-xl font-black">
              <BrandText collapsed={collapsed} />
            </Link>
            <Button
              variant="ghost"
              size="icon"
              aria-label={collapsed ? "Mở rộng sidebar" : "Thu gọn sidebar"}
              onClick={toggleSidebar}
            >
              {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            </Button>
          </div>
          {navigation()}
          <Button
            variant="outline"
            className="mt-auto"
            loading={logout.isPending}
            aria-label="Đăng xuất"
            onClick={() => logout.mutate()}
          >
            {collapsed ? "Thoát" : "Đăng xuất"}
          </Button>
        </aside>
        <div className="min-w-0">
          <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b-2 bg-card p-4">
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
                  <SheetTitle>
                    <BrandText /> · Quản trị
                  </SheetTitle>
                </SheetHeader>
                <div className="overflow-y-auto p-4">
                  {navigation(true)}
                  <Button
                    variant="outline"
                    className="mt-5 w-full"
                    loading={logout.isPending}
                    onClick={() => logout.mutate()}
                  >
                    Đăng xuất
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
            <span className="font-semibold">
              <BrandText /> · Quản trị
            </span>
            <div className="flex items-center gap-3">
              <NotificationMenu />
              <Button variant="outline" asChild>
                <Link href="/">Trang chủ</Link>
              </Button>
            </div>
          </header>
          <main className="mx-auto max-w-[1510px] p-4 md:p-8">
            {can(...(page?.permissions ?? [])) ? (
              children
            ) : (
              <ErrorState message="Bạn không có quyền xem trang này" />
            )}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
