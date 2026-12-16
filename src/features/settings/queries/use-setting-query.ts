"use client";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import service from "../services/setting.service";
export function useGetSetting() {
  const token = useAuthStore((state) => state.accessToken);
  return useQuery({
    queryKey: ["settings"],
    queryFn: async () => (await service.getSetting()).data.data,
    enabled: Boolean(token),
    staleTime: 300_000,
  });
}
