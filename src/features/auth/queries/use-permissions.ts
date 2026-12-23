"use client";
import { useQuery } from "@tanstack/react-query";
import { isAdminRole, isManagerRole, permissionKey } from "@/config/roles";
import { useAuthStore } from "../store/useAuthStore";
import auth from "../services/auth.service";
const isAdminApi = (key: string) => key.includes(" admin/");
/** Dùng để ẩn những gì người dùng không làm được. Backend vẫn tự kiểm tra lại từng API. */
export function usePermissions() {
  const user = useAuthStore((state) => state.user);
  const admin = isAdminRole(user?.roleId);
  const staff = !admin && isManagerRole(user?.roleId);
  const query = useQuery({
    queryKey: ["permissions", user?.accountId, user?.roleId],
    queryFn: async () =>
      ((await auth.getMe()).data.data.permissions ?? []).map(permissionKey),
    enabled: staff,
  });
  const granted = query.data ?? [];
  /** Có ít nhất một trong các quyền, dạng "PATCH admin/class/:id". Không cần quyền nào thì luôn được */
  const can = (...keys: string[]) =>
    admin ||
    !keys.length ||
    keys.some((key) =>
      staff ? granted.includes(key) : Boolean(user) && !isAdminApi(key),
    );
  return {
    can,
    admin,
    canEnterAdmin: admin || granted.some(isAdminApi),
    query: staff ? query : null,
  };
}
