"use client";
import { Button } from "@/components/ui/button";
import { SelectDropdown } from "@/components/ui/select";
import type { Pagination } from "@/types/domain";
import { useId } from "react";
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
  const pageSizeId = useId();
  return (
    <div className="my-5 flex flex-wrap items-center justify-between gap-3">
      <span className="text-sm text-muted-foreground">
        {pagination?.count ?? 0} kết quả · Trang {page}/{Math.max(1, pages)}
      </span>
      <div className="flex items-center gap-2">
        <label className="sr-only" htmlFor={pageSizeId}>
          Số dòng mỗi trang
        </label>
        <SelectDropdown
          id={pageSizeId}
          className="!w-20"
          value={String(limit)}
          onValueChange={(size) => onChange(1, Number(size))}
          options={[5, 10, 20, 50].map((size) => ({
            value: String(size),
            label: String(size),
          }))}
        />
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
