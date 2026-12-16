"use client";
import { ErrorState } from "@/components/common/states";
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <ErrorState
        message="Không thể tải trang. Vui lòng thử lại."
        retry={reset}
      />
    </main>
  );
}
