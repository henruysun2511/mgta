"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { publicNavigation } from "@/config/navigation";
import { isManagerRole } from "@/config/roles";
import { mgtaContact } from "@/config/site-contact";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { useLogout } from "@/features/auth/queries/use-auth-query";
import { NotificationMenu } from "@/features/notifications/components/notification-menu";
import { useGetSetting } from "@/features/settings/queries/use-setting-query";
import { SiteFooter } from "./site-footer";
import { BrandText } from "./brand-text";
import styles from "./public-shell.module.css";

const homeNavigation = [
  { href: "#chuongtrinh", label: "Chương trình học" },
  { href: "#hocphi", label: "Học phí" },
  { href: "#giaovien", label: "Giáo viên" },
  { href: "#feedback", label: "Feedback" },
  { href: "#blog", label: "Blog" },
  { href: "#hoidap", label: "Hỏi đáp" },
];

export function PublicShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const home = pathname === "/";
  const { hydrated, accessToken, user } = useAuthStore();
  const loggedIn = hydrated && Boolean(accessToken);
  const admin = isManagerRole(user?.roleId);
  const accountHref = admin ? "/admin/overview" : "/profile";
  const logout = useLogout();
  const { data: setting } = useGetSetting();
  const navigation = home ? homeNavigation : publicNavigation;
  const trialHref = home ? "#dangky" : "/#dangky";

  return (
    <>
      {home && (
        <div className={styles.promo}>
          Tuyển sinh lớp 6, 7, 8, 9. Học thử 1:1 miễn phí.{" "}
          <Link href={trialHref}>Đặt lịch học thử</Link>
        </div>
      )}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link
            className={styles.brand}
            href={home ? "#top" : "/"}
            aria-label="MGTA · Trang chủ"
          >
            {setting?.logo ? (
              <img className={styles.brandImage} src={setting.logo} alt="" />
            ) : (
              <span className={styles.brandMark} aria-hidden="true" />
            )}
            <BrandText />
          </Link>
          <nav aria-label="Điều hướng chính" className={styles.desktopNav}>
            {navigation.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className={styles.actions} data-authenticated={loggedIn}>
            {!home && !loggedIn && (
              <Link href="/auth/login" className={styles.login}>
                Đăng nhập
              </Link>
            )}
            <Link href={trialHref} className={styles.trialButton}>
              Học thử miễn phí
            </Link>
            {loggedIn && <NotificationMenu />}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className={styles.menuButton}
                  aria-label="Mở menu"
                >
                  <Menu aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent className={styles.drawer}>
                <SheetHeader>
                  <SheetTitle>MGTA</SheetTitle>
                  <SheetDescription className="sr-only">
                    Điều hướng và tài khoản MGTA
                  </SheetDescription>
                </SheetHeader>
                <nav
                  aria-label="Điều hướng trong menu"
                  className={styles.drawerNav}
                >
                  {navigation.map(({ href, label }) => (
                    <SheetClose asChild key={href}>
                      <Link
                        href={href}
                        aria-current={pathname === href ? "page" : undefined}
                      >
                        {label}
                      </Link>
                    </SheetClose>
                  ))}
                  {home &&
                    [
                      {
                        href: "/curriculum",
                        label: "Xem chương trình chi tiết",
                      },
                      { href: "/blog", label: "Tất cả bài viết" },
                      { href: "/feedback", label: "Đánh giá từ học viên" },
                      { href: "/aboutUs", label: "Về chúng tôi" },
                    ].map(({ href, label }) => (
                      <SheetClose asChild key={href}>
                        <Link href={href}>{label}</Link>
                      </SheetClose>
                    ))}
                </nav>
                <div className={styles.accountActions}>
                  <SheetClose asChild>
                    <Link href={trialHref}>Học thử miễn phí</Link>
                  </SheetClose>
                  {loggedIn ? (
                    <>
                      <SheetClose asChild>
                        <Link href={accountHref}>
                          {admin ? "Quản trị" : "Hồ sơ"}
                          {!admin && user?.username
                            ? ` · ${user.username}`
                            : ""}
                        </Link>
                      </SheetClose>
                      <SheetClose asChild>
                        <button
                          type="button"
                          disabled={logout.isPending}
                          onClick={() => logout.mutate()}
                        >
                          Đăng xuất
                        </button>
                      </SheetClose>
                    </>
                  ) : (
                    <>
                      <SheetClose asChild>
                        <Link href="/auth/login">Đăng nhập</Link>
                      </SheetClose>
                      <SheetClose asChild>
                        <Link href="/auth/register">Đăng ký</Link>
                      </SheetClose>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <main className={styles.main}>{children}</main>
      <SiteFooter
        phone={setting?.phone || mgtaContact.phone}
        email={setting?.email || mgtaContact.email}
      />
    </>
  );
}
