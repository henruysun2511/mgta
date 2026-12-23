"use client";
import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "../store/useAuthStore";
import { errorMessage } from "@/lib/api-error";
import { usePermissions } from "../queries/use-permissions";
import { LoadingState, ErrorState } from "@/components/common/states";
export function AuthGuard({
  children,
  admin = false,
}: {
  children: ReactNode;
  admin?: boolean;
}) {
  const { accessToken, hydrated } = useAuthStore();
  const { canEnterAdmin, query } = usePermissions();
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    if (hydrated && !accessToken)
      router.replace(`/auth/login?returnTo=${encodeURIComponent(pathname)}`);
  }, [accessToken, hydrated, pathname, router]);
  if (!hydrated || !accessToken)
    return <LoadingState label="Đang kiểm tra phiên đăng nhập…" />;
  if (admin && query?.isPending)
    return <LoadingState label="Đang kiểm tra quyền…" />;
  // Chỉ báo lỗi ở lần tải đầu: tải lại bị lỗi thì giữ trang, tránh mất dữ liệu đang nhập
  if (admin && query?.isLoadingError)
    return (
      <ErrorState
        message={errorMessage(query.error)}
        retry={() => void query.refetch()}
      />
    );
  if (admin && !canEnterAdmin)
    return (
      <>
        <ErrorState message="Bạn không có quyền truy cập trang quản trị" />
        <Link href="/">Về trang chủ</Link>
      </>
    );
  return children;
}
