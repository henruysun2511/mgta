import type { Entity, ListParams, Page } from "@/types/domain";
export function arrayPage<T extends Entity>(
  rows: T[],
  params: ListParams = {},
): Page<T> {
  const page = Math.max(1, Number(params.page ?? 1));
  const limit = Math.max(1, Number(params.limit ?? 10));
  return {
    items: rows.slice((page - 1) * limit, page * limit),
    pagination: {
      currentPage: page,
      limit,
      count: rows.length,
      totalPage: Math.ceil(rows.length / limit),
    },
  };
}
export async function loadEveryPage<T>(
  loader: (params: ListParams) => Promise<Page<T>>,
): Promise<T[]> {
  const rows: T[] = [];
  let page = 1;
  while (true) {
    const result = await loader({ page, limit: 100 });
    rows.push(...result.items);
    if (page >= result.pagination.totalPage || !result.items.length) break;
    if (++page > 1000)
      throw new Error("Danh sách quá lớn, vui lòng thu hẹp bộ lọc");
  }
  return rows;
}
