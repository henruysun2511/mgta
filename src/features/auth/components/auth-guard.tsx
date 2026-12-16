"use client";
import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "../store/useAuthStore";
import { isAdminRole } from "@/config/roles";
import { LoadingState, ErrorState } from "@/components/common/states";
export function AuthGuard({
  children,
  admin = false,
}: {
  children: ReactNode;
  admin?: boolean;
}) {
  const { accessToken, user, hydrated } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    if (hydrated && !accessToken)
      router.replace(`/auth/login?returnTo=${encodeURIComponent(pathname)}`);
  }, [accessToken, hydrated, pathname, router]);
  if (!hydrated || !accessToken)
    return <LoadingState label="Đang kiểm tra phiên đăng nhập…" />;
  if (admin && !isAdminRole(user?.roleId))
    return (
      <>
        <ErrorState message="Bạn không có quyền truy cập trang quản trị" />
        <Link href="/">Về trang chủ</Link>
      </>
    );
  return children;
}
