"use client";
import { refLabel, type Result } from "@/types/domain";
import { ImageGallery } from "@/components/common/image-gallery";
import { displayScore } from "@/lib/score";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useResult } from "../queries/use-result-query";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/common/states";
import { errorMessage } from "@/lib/api-error";
export function ResultDetail({ id }: { id: string }) {
  const query = useResult(id);
  return query.isPending ? (
    <LoadingState />
  ) : query.error ? (
    <ErrorState
      message={errorMessage(query.error)}
      retry={() => void query.refetch()}
    />
  ) : query.data ? (
    <ResultSummary result={query.data} />
  ) : (
    <EmptyState />
  );
}
export function ResultSummary({ result }: { result: Result }) {
  const skipped =
    result.answers?.filter((answer) => !answer.studentAnswer?.trim()).length ??
    0;
  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Kết quả bài làm</h1>
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          ["Điểm", `${displayScore(result.score)}/10`],
          ["Đúng", result.correctCount],
          ["Sai", result.incorrectCount],
          ["Bỏ qua", skipped],
        ].map(([title, value]) => (
          <Card key={title}>
            <CardHeader>
              <CardTitle className="text-sm text-muted-foreground">
                {title}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-bold">{value}</CardContent>
          </Card>
        ))}
      </div>
      <p>Thời gian hoàn thành: {result.duration} phút</p>
      {result.isLate && <p className="text-destructive">Nộp muộn</p>}
      {typeof result.exerciseId === "object" && (
        <ImageGallery
          images={result.exerciseId?.images ?? []}
          title={refLabel(result.exerciseId)}
        />
      )}
      <div className="overflow-auto rounded-xl border">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted">
            <tr>
              {["Câu", "Câu trả lời", "Đáp án", "Kết quả"].map((title) => (
                <th key={title} className="p-3">
                  {title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {result.answers?.map((answer) => (
              <tr key={answer.index} className="border-t">
                <td className="p-3">{answer.index}</td>
                <td className="p-3">{answer.studentAnswer || "Bỏ qua"}</td>
                <td className="p-3">{answer.correctAnswer}</td>
                <td
                  className={`p-3 ${answer.isCorrect ? "text-green-700" : "text-destructive"}`}
                >
                  {answer.isCorrect ? "Đúng" : "Sai"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
