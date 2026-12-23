import Link from "next/link";
import { getPublicBlogs } from "../services/public-blog.service";
import type { ListParams, Page, Blog } from "@/types/domain";
import { displayDate } from "@/lib/date";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectDropdown } from "@/components/ui/select";
import { EmptyState, ErrorState } from "@/components/common/states";
export async function BlogList({ params }: { params: ListParams }) {
  const page = Math.max(1, Number(params.page) || 1);
  const query: ListParams = { ...params, page, limit: 9 };
  let data: Page<Blog>;
  try {
    data = await getPublicBlogs(query);
  } catch {
    return (
      <div className="mx-auto max-w-4xl p-8">
        <ErrorState message="Chưa thể tải danh sách bài viết. Vui lòng thử lại sau." />
      </div>
    );
  }
  const pageLink = (next: number) => {
    const values: ListParams = { ...query, page: next };
    return `/blog?${new URLSearchParams(
      Object.entries(values)
        .filter(([, value]) => value !== undefined && value !== "")
        .map(([key, value]) => [key, String(value)]),
    ).toString()}`;
  };
  return (
    <section className="mx-auto max-w-6xl space-y-8 px-5 py-10">
      <div>
        <h1 className="text-4xl font-bold">Blog học tập</h1>
        <p className="mt-3 text-muted-foreground">
          Tài liệu và phương pháp học tiếng Anh dành cho học sinh.
        </p>
      </div>
      <form action="/blog" className="flex flex-wrap gap-3">
        <Input
          name="title"
          aria-label="Tìm bài viết"
          placeholder="Tìm bài viết…"
          defaultValue={String(params.title ?? "")}
          className="max-w-sm"
        />
        <Input
          type="date"
          name="publishedAt"
          aria-label="Ngày đăng"
          defaultValue={String(params.publishedAt ?? "")}
          className="w-auto"
        />
        <SelectDropdown
          name="sort"
          aria-label="Sắp xếp"
          className="!w-40"
          defaultValue={String(params.sort ?? "-publishedAt")}
          options={[
            { value: "-publishedAt", label: "Mới nhất" },
            { value: "publishedAt", label: "Cũ nhất" },
            { value: "title", label: "Tên A–Z" },
            { value: "-title", label: "Tên Z–A" },
          ]}
        />
        <Button type="submit">Tìm kiếm</Button>
        <Button asChild variant="outline">
          <Link href="/blog">Đặt lại</Link>
        </Button>
      </form>
      {data.items.length ? (
        <div className="grid gap-6 md:grid-cols-3">
          {data.items.map((blog) => (
            <Link
              key={blog._id}
              href={`/blogDetail/${blog._id}`}
              className="overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-lg"
            >
              {blog.images?.[0] && (
                <img
                  src={blog.images[0]}
                  alt={blog.title}
                  className="h-52 w-full object-cover"
                />
              )}
              <div className="space-y-3 p-5">
                <p className="text-sm text-muted-foreground">
                  {displayDate(blog.publishedAt)}
                </p>
                <h2 className="text-xl font-semibold">{blog.title}</h2>
                <span className="text-primary">Đọc bài viết →</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState message="Không tìm thấy bài viết" variant="search" framed />
      )}
      <div className="flex justify-center gap-4">
        {page > 1 && (
          <Button variant="outline" asChild>
            <Link href={pageLink(page - 1)}>Trang trước</Link>
          </Button>
        )}
        <span className="self-center">
          Trang {page}/{Math.max(1, data.pagination.totalPage)}
        </span>
        {page < data.pagination.totalPage && (
          <Button variant="outline" asChild>
            <Link href={pageLink(page + 1)}>Trang sau</Link>
          </Button>
        )}
      </div>
    </section>
  );
}
