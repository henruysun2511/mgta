"use client";
import { Button } from "@/components/ui/button";
import type { Pagination } from "@/types/domain";
export function Pager({
  pagination,
  page,
  limit,
  onChange,
}: {
  pagination?: Pagination;
  page: number;
  limit: number;
  onChange: (page: number, limit: number) => void;
}) {
  const pages = pagination?.totalPage ?? 1;
  return (
    <div className="my-5 flex flex-wrap items-center justify-between gap-3">
      <span className="text-sm text-muted-foreground">
        {pagination?.count ?? 0} kết quả · Trang {page}/{Math.max(1, pages)}
      </span>
      <div className="flex items-center gap-2">
        <label className="sr-only" htmlFor="page-size">
          Số dòng mỗi trang
        </label>
        <select
          id="page-size"
          className="rounded-md border p-2"
          value={limit}
          onChange={(event) => onChange(1, Number(event.target.value))}
        >
          {[5, 10, 20, 50].map((size) => (
            <option key={size}>{size}</option>
          ))}
        </select>
        <Button
          variant="outline"
          disabled={page <= 1}
          onClick={() => onChange(page - 1, limit)}
        >
          Trước
        </Button>
        <Button
          variant="outline"
          disabled={page >= pages}
          onClick={() => onChange(page + 1, limit)}
        >
          Sau
        </Button>
      </div>
    </div>
  );
}
