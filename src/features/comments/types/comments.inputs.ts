export interface CommentInput {
  accountId: string;
  exerciseId: string;
  content: string;
}

export interface ReplyInput extends CommentInput {
  commentId: string;
}
