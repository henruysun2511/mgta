import type { Comment, DeleteResult } from "@/types/domain";
import type { CommentInput, ReplyInput } from "@/types/inputs";
import http from "@/lib/http";

const commentService = {
  getComments: (exerciseId: string) =>
    http.get<{ comments: Comment[] }>(`comment/comments/${exerciseId}`),
  getReplyComments: (exerciseId: string) =>
    http.get<{ comments: Comment[] }>(`comment/reply-comment/${exerciseId}`),
  createComment: (data: CommentInput) => http.post<Comment>("comment", data),
  updateComment: (id: string, data: CommentInput, isAdmin = false) =>
    http.patch<Comment>(`${isAdmin ? "admin/comment" : "comment"}/${id}`, data),
  deleteComment: (id: string, isAdmin = false) =>
    http.delete<DeleteResult>(`${isAdmin ? "admin/comment" : "comment"}/${id}`),
  createReplyComment: (data: ReplyInput) =>
    http.post<Comment>("admin/reply-comment", data),
};

export default commentService;
