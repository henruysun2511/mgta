"use client";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../store/useAuthStore";
import { getSessionUser } from "@/lib/session";
import { getQueryClient } from "@/lib/query-client";
import { errorMessage } from "@/lib/api-error";
import { isManagerRole } from "@/config/roles";
import auth from "../services/auth.service";
export function useLogin() {
  const router = useRouter();
  return useMutation({
    mutationFn: auth.login,
    onSuccess: ({ data }) => {
      const { accessToken, username } = data.data;
      getQueryClient().clear();
      useAuthStore
        .getState()
        .setAuth({ ...getSessionUser(accessToken), username }, accessToken);
      toast.success("Đăng nhập thành công");
      const requested = new URLSearchParams(window.location.search).get(
        "returnTo",
      );
      const safe =
        requested?.startsWith("/") &&
        !requested.startsWith("//") &&
        !requested.startsWith("/auth/")
          ? requested
          : undefined;
      router.replace(
        safe ||
          (isManagerRole(getSessionUser(accessToken).roleId)
            ? "/admin/overview"
            : "/"),
      );
    },
    onError: (error) => toast.error(errorMessage(error)),
  });
}
export function useLogout() {
  const router = useRouter();
  return useMutation({
    mutationFn: auth.logout,
    onSettled: () => {
      useAuthStore.getState().logout();
      getQueryClient().clear();
      router.replace("/");
    },
  });
}
