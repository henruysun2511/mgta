"use client";
import { useState } from "react";
import { z } from "zod";
import { idOf, refLabel, type Comment } from "@/types/domain";
import { useComments, useReplies } from "../queries/use-comment-query";
import service from "../services/comment.service";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { usePermissions } from "@/features/auth/queries/use-permissions";
import { useOperation } from "@/features/shared/queries/use-resource-query";
import { EntityForm } from "@/components/common/entity-form";
import { useConfirm } from "@/components/common/confirm-dialog";
import { Button } from "@/components/ui/button";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/common/states";
import { errorMessage } from "@/lib/api-error";
const schema = z.object({
  content: z.string().trim().min(1, "Vui lòng nhập nội dung"),
});
export function CommentsView({ exerciseId }: { exerciseId: string }) {
  const query = useComments(exerciseId);
  const replies = useReplies(exerciseId);
  const user = useAuthStore((state) => state.user);
  const confirm = useConfirm();
  const { can } = usePermissions();
  const canEditAny = can("PATCH admin/comment/:id");
  const canDeleteAny = can("DELETE admin/comment/:id");
  const isOwn = (comment: Comment) =>
    idOf(comment.accountId) === user?.accountId;
  const [selection, setSelection] = useState<{
    kind: "edit" | "reply";
    row: Comment;
  } | null>(null);
  const create = useOperation(
    (content: string) =>
      service.createComment({
        exerciseId,
        accountId: user!.accountId,
        content,
      }),
    "Đã gửi bình luận",
  );
  const edit = useOperation(
    ({ id, content }: { id: string; content: string }) =>
      service.updateComment(
        id,
        { exerciseId, accountId: user!.accountId, content },
        canEditAny,
      ),
  );
  const reply = useOperation(
    ({ id, content }: { id: string; content: string }) =>
      service.createReplyComment({
        commentId: id,
        exerciseId,
        accountId: user!.accountId,
        content,
      }),
    "Đã gửi phản hồi",
  );
  const remove = useOperation(
    (id: string) => service.deleteComment(id, canDeleteAny),
    "Đã xóa bình luận",
  );
  const [formKey, setFormKey] = useState(0);
  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-bold">Bình luận</h2>
      {can("POST comment") && (
        <EntityForm
          key={formKey}
          schema={schema}
          fields={[
            {
              name: "content",
              label: "Nội dung bình luận",
              kind: "textarea",
              required: true,
            },
          ]}
          initial={{ content: "" }}
          pending={create.isPending}
          submitLabel="Gửi bình luận"
          onSubmit={async ({ content }) => {
            try {
              await create.mutateAsync(content);
              setFormKey((key) => key + 1);
            } catch {}
          }}
        />
      )}
      {query.isPending ? (
        <LoadingState />
      ) : query.error ? (
        <ErrorState
          message={errorMessage(query.error)}
          retry={() => void query.refetch()}
        />
      ) : query.data?.length ? (
        query.data.map((comment) => (
          <article
            key={comment._id}
            className="space-y-3 rounded-xl border bg-card p-5"
          >
            <p className="font-semibold">{refLabel(comment.accountId)}</p>
            <p className="whitespace-pre-wrap">{comment.content}</p>
            <div className="flex gap-3">
              {(canEditAny || (isOwn(comment) && can("PATCH comment/:id"))) && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelection({ kind: "edit", row: comment })}
                >
                  Sửa
                </Button>
              )}
              {(canDeleteAny ||
                (isOwn(comment) && can("DELETE comment/:id"))) && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    if (await confirm("Xóa bình luận?"))
                      await remove.mutateAsync(comment._id).catch(() => {});
                  }}
                >
                  Xóa
                </Button>
              )}
              {can("POST admin/reply-comment") && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelection({ kind: "reply", row: comment })}
                >
                  Trả lời
                </Button>
              )}
            </div>
            {replies.data
              ?.filter((item) => idOf(item.commentId) === comment._id)
              .map((item) => (
                <div key={item._id} className="ml-5 rounded-lg bg-muted p-4">
                  <strong>{refLabel(item.accountId)}</strong>
                  <p className="whitespace-pre-wrap">{item.content}</p>
                </div>
              ))}
            {selection?.row._id === comment._id && (
              <>
                <EntityForm
                  key={selection.kind + comment._id}
                  schema={schema}
                  initial={{
                    content: selection.kind === "edit" ? comment.content : "",
                  }}
                  fields={[
                    {
                      name: "content",
                      label:
                        selection.kind === "edit"
                          ? "Sửa bình luận"
                          : "Phản hồi",
                      kind: "textarea",
                      required: true,
                    },
                  ]}
                  onSubmit={async ({ content }) => {
                    try {
                      await (
                        selection.kind === "edit" ? edit : reply
                      ).mutateAsync({ id: comment._id, content });
                      setSelection(null);
                    } catch {}
                  }}
                />
                <Button variant="ghost" onClick={() => setSelection(null)}>
                  Hủy
                </Button>
              </>
            )}
          </article>
        ))
      ) : (
        <EmptyState message="Chưa có bình luận" />
      )}
      {replies.error && (
        <ErrorState
          message={errorMessage(replies.error)}
          retry={() => void replies.refetch()}
        />
      )}
    </section>
  );
}
