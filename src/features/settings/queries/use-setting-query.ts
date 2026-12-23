"use client";
import { useQuery } from "@tanstack/react-query";
import service from "../services/setting.service";
export function useGetSetting() {
  return useQuery({
    queryKey: ["settings"],
    queryFn: async () => (await service.getSetting()).data.data,
    staleTime: 300_000,
  });
}
