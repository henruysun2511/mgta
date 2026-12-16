"use client";
import { useQuery } from "@tanstack/react-query";
import exercises from "@/features/exercises/services/exercise.service";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import type { ListParams } from "@/types/domain";
export function useResult(id: string) {
  return useQuery({
    queryKey: ["results", "detail", id],
    queryFn: async () => (await exercises.getResultDetailClient(id)).data.data,
    enabled: Boolean(id),
  });
}
export function useMyResults(params: ListParams = {}) {
  const user = useAuthStore((state) => state.user);
  return useQuery({
    queryKey: ["results", user?.accountId, params],
    queryFn: async () =>
      (await exercises.getResultsClient(params)).data.data.results,
    enabled: Boolean(user),
  });
}
