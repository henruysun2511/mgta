import { AlertCircle, BookOpen, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
export function LoadingState({
  label = "Đang tải dữ liệu…",
}: {
  label?: string;
}) {
  return (
    <div
      className="flex min-h-40 items-center justify-center gap-3"
      role="status"
    >
      <LoaderCircle className="size-5 animate-spin" />
      {label}
    </div>
  );
}
export function EmptyState({
  message = "Chưa có dữ liệu",
}: {
  message?: string;
}) {
  return (
    <div className="flex min-h-40 flex-col items-center justify-center gap-3 text-muted-foreground">
      <BookOpen className="size-8" />
      <p>{message}</p>
    </div>
  );
}
export function ErrorState({
  message,
  retry,
}: {
  message: string;
  retry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="my-4 rounded-xl border border-destructive/30 bg-destructive/5 p-6"
    >
      <p className="mb-3 flex items-center gap-2">
        <AlertCircle className="size-5" />
        {message}
      </p>
      {retry && (
        <Button variant="outline" onClick={retry}>
          Thử lại
        </Button>
      )}
    </div>
  );
}
