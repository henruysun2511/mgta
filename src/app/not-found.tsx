import Link from "next/link";
import { Button } from "@/components/ui/button";
import { StateArt } from "@/components/common/state-art";
export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl items-center px-6 py-12">
      <div className="flex w-full flex-col items-center gap-5 border-2 bg-card px-6 py-12 text-center shadow-paper-pink">
        <span className="border-2 bg-yellow px-4 py-1 font-extrabold shadow-paper-button">
          LỖI 404
        </span>
        <StateArt kind="404" />
        <h1 className="text-2xl font-extrabold">Không tìm thấy trang</h1>
        <p className="max-w-md text-muted-foreground">
          Đường dẫn có thể đã thay đổi hoặc nội dung không còn tồn tại.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/">Về trang chủ</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/curriculum">Xem chương trình học</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
