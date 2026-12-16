"use client";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { errorMessage } from "@/lib/api-error";
import type { Entity, ListParams, Page } from "@/types/domain";
export function useResourceQuery<T extends Entity>(
  key: string,
  params: ListParams,
  loader: (params: ListParams) => Promise<Page<T>>,
) {
  return useQuery({
    queryKey: ["admin", key, params],
    queryFn: () => loader(params),
    placeholderData: keepPreviousData,
  });
}
export function useOperation<T>(
  operation: (input: T) => Promise<unknown>,
  message = "Đã lưu thay đổi",
) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: operation,
    onSuccess: async () => {
      await client.invalidateQueries();
      toast.success(message);
    },
    onError: (error) => toast.error(errorMessage(error)),
  });
}
