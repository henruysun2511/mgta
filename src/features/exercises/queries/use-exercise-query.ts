"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import service from "../services/exercise.service";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import type { SubmitInput } from "@/types/inputs";
export function useExerciseAdminDetail(id: string) {
  return useQuery({
    queryKey: ["admin", "exercise", id],
    queryFn: async () =>
      (await service.getExerciseDetailAdmin(id)).data.data.exercise,
    enabled: Boolean(id),
  });
}
export function useExerciseDetail(id: string) {
  return useQuery({
    queryKey: ["exercise", id],
    queryFn: async () => (await service.getExerciseDetailClient(id)).data.data,
    enabled: Boolean(id),
  });
}
export function useRanking(id: string) {
  return useQuery({
    queryKey: ["ranking", id],
    queryFn: async () => (await service.getRanking(id)).data.data,
  });
}
export function useStartExercise() {
  const client = useQueryClient();
  const user = useAuthStore((state) => state.user);
  return useMutation({
    mutationFn: service.startExercise,
    onSuccess: ({ data }, id) =>
      client.setQueryData(["attempt", user?.accountId, id], data.data),
  });
}
export function useAttempt(id: string, enabled: boolean) {
  const user = useAuthStore((state) => state.user);
  return useQuery({
    queryKey: ["attempt", user?.accountId, id],
    queryFn: async () => (await service.startExercise(id)).data.data,
    enabled: Boolean(user && enabled),
    staleTime: Infinity,
    retry: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
  });
}
export function useSubmitExercise() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: SubmitInput }) =>
      service.submitExercise(id, data),
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: ["results"] });
      await client.invalidateQueries({ queryKey: ["ranking"] });
    },
  });
}
