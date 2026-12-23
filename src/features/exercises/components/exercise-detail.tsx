"use client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  useExerciseDetail,
  useRanking,
  useStartExercise,
} from "../queries/use-exercise-query";
import { CommentsView } from "@/features/comments/components/comments-view";
import {
  ErrorState,
  LoadingState,
  EmptyState,
} from "@/components/common/states";
import { errorMessage } from "@/lib/api-error";
import { displayScore } from "@/lib/score";
import { Button } from "@/components/ui/button";
import { refLabel } from "@/types/domain";
export function ExerciseDetail({ id }: { id: string }) {
  const query = useExerciseDetail(id);
  const ranking = useRanking(id);
  const start = useStartExercise();
  const router = useRouter();
  if (query.isPending) return <LoadingState />;
  if (query.error)
    return (
      <ErrorState
        message={errorMessage(query.error)}
        retry={() => void query.refetch()}
      />
    );
  if (!query.data) return <EmptyState />;
  const exercise = query.data;
  return (
    <section className="mx-auto max-w-6xl space-y-8 px-5 py-10">
      <h1 className="text-3xl font-bold">{exercise.title}</h1>
      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <div className="space-y-3 rounded-xl border bg-card p-6">
            <p>
              Unit {exercise.unit} · {exercise.duration} phút ·{" "}
              {exercise.totalQuestion} câu
            </p>
            <p>Kỹ năng: {exercise.skillId?.map(refLabel).join(", ")}</p>
            <p>
              Trắc nghiệm:{" "}
              {
                exercise.questions.filter(
                  (question) => question.isMultipleChoice,
                ).length
              }{" "}
              · Điền đáp án:{" "}
              {
                exercise.questions.filter(
                  (question) => !question.isMultipleChoice,
                ).length
              }
            </p>
            <p className="text-sm text-muted-foreground">
              Đề bài hiện khi bạn bắt đầu. Hết giờ, hệ thống tự thu bài.
            </p>
            <Button
              disabled={start.isPending}
              onClick={async () => {
                if (start.isPending) return;
                try {
                  await start.mutateAsync(id);
                  router.push(`/practice/${id}`);
                } catch (error) {
                  toast.error(errorMessage(error));
                }
              }}
            >
              {start.isPending ? "Đang mở bài…" : "Bắt đầu luyện tập"}
            </Button>
          </div>
          <CommentsView exerciseId={id} />
        </div>
        <aside className="space-y-4">
          <h2 className="text-xl font-bold">Bảng xếp hạng</h2>
          {ranking.isPending ? (
            <LoadingState />
          ) : ranking.error ? (
            <ErrorState
              message={errorMessage(ranking.error)}
              retry={() => void ranking.refetch()}
            />
          ) : ranking.data?.length ? (
            <ol className="space-y-3">
              {ranking.data.map((result, index) => (
                <li key={result._id} className="rounded-lg border p-4">
                  <strong>
                    #{index + 1} · {refLabel(result.studentId)}
                  </strong>
                  <p>
                    {displayScore(result.score)}/10 · {result.duration} phút
                  </p>
                </li>
              ))}
            </ol>
          ) : (
            <EmptyState message="Chưa có kết quả" />
          )}
        </aside>
      </div>
    </section>
  );
}
