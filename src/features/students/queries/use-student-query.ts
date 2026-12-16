"use client";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import service from "../services/student.service";
export function useProfile() {
  const user = useAuthStore((state) => state.user);
  return useQuery({
    queryKey: ["profile", user?.accountId],
    queryFn: async () => (await service.getProfile()).data.data,
    enabled: Boolean(user),
  });
}
export function useStudentClass() {
  const user = useAuthStore((state) => state.user);
  return useQuery({
    queryKey: ["student-class", user?.accountId],
    queryFn: async () => (await service.getClassInfo()).data.data,
    enabled: Boolean(user),
  });
}
