"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ConfirmProvider } from "@/components/common/confirm-dialog";
import { getQueryClient } from "@/lib/query-client";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { getSessionUser } from "@/lib/session";
import { getSocket } from "@/lib/socket-client";
import { refreshSession } from "@/lib/api-client";
import auth from "@/features/auth/services/auth.service";
export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    void Promise.resolve(useAuthStore.persist.rehydrate()).then(async () => {
      const state = useAuthStore.getState();
      const token = state.accessToken || localStorage.getItem("accessToken");
      if (token) {
        try {
          const user = getSessionUser(token, state.user);
          state.setAuth(
            {
              ...user,
              username:
                state.user?.username ||
                localStorage.getItem("username") ||
                undefined,
            },
            token,
          );
        } catch {
          state.logout();
        }
      }
      useAuthStore.getState().setHydrated();
      if (useAuthStore.getState().accessToken) {
        const revision = useAuthStore.getState().revision;
        try {
          const response = await auth.getMe();
          const current = useAuthStore.getState();
          if (
            current.user &&
            current.accessToken &&
            current.revision === revision
          )
            current.setUsername(response.data.data.username);
        } catch {
          /* transport handles expired credentials; offline keeps the persisted session */
        }
      }
    });
  }, []);
  const token = useAuthStore((state) => state.accessToken);
  const refreshed = useRef(false);
  useEffect(() => {
    if (!token) return;
    const socket = getSocket();
    const connected = () => {
      refreshed.current = false;
    };
    // Bị server từ chối (token hết hạn) thì socket.io không tự nối lại: xin token mới
    // để effect này chạy lại. Chỉ xin một lần cho tới khi nối được, tránh lặp vô hạn.
    const rejected = (error: Error) => {
      if (error.message !== "Authentication error" || refreshed.current) return;
      refreshed.current = true;
      void refreshSession().catch(() => {});
    };
    socket.on("connect", connected).on("connect_error", rejected);
    socket.auth = { token };
    socket.connect();
    return () => {
      socket.off("connect", connected).off("connect_error", rejected);
      socket.disconnect();
    };
  }, [token]);
  return (
    <QueryClientProvider client={getQueryClient()}>
      <TooltipProvider>
        <ConfirmProvider>{children}</ConfirmProvider>
        <Toaster richColors closeButton position="top-right" />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
