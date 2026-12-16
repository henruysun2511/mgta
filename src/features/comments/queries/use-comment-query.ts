"use client";
import { useQuery } from "@tanstack/react-query";
import service from "../services/comment.service";
export function useComments(id: string) {
  return useQuery({
    queryKey: ["comments", id],
    queryFn: async () => (await service.getComments(id)).data.data.comments,
  });
}
export function useReplies(id: string) {
  return useQuery({
    queryKey: ["replies", id],
    queryFn: async () =>
      (await service.getReplyComments(id)).data.data.comments,
  });
}
