"use client";
import { ErrorState } from "@/components/common/states";
import Link from "next/link";
import { Button } from "@/components/ui/button";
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
        framed
        action={
          <Button variant="outline" asChild>
            <Link href="/">Về trang chủ</Link>
          </Button>
        }
      />
    </main>
  );
}
