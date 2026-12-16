import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-5 py-28 text-center">
      <p className="text-6xl font-black text-primary">404</p>
      <h1 className="my-5 text-2xl font-bold">Không tìm thấy trang</h1>
      <p className="mb-6">
        Đường dẫn có thể đã thay đổi hoặc nội dung không còn tồn tại.
      </p>
      <Button asChild>
        <Link href="/">Về trang chủ</Link>
      </Button>
    </main>
  );
}
