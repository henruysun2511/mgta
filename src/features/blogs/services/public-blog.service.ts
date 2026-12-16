import "server-only";
import { cache } from "react";
import qs from "qs";
import { env } from "@/config/env";
import type { ApiEnvelope, Blog, ListParams, Page } from "@/types/domain";
export class PublicApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
async function read<T>(path: string): Promise<T> {
  const response = await fetch(`${env.API_URL}${path}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok)
    throw new PublicApiError(
      response.status,
      "Không thể tải nội dung bài viết",
    );
  const envelope = (await response.json()) as ApiEnvelope<T>;
  if (!envelope || !("data" in envelope))
    throw new Error("Phản hồi bài viết không hợp lệ");
  return envelope.data;
}
export const getPublicBlog = cache(
  async (id: string) =>
    (
      await read<{ blog: Blog }>(
        `blog/${encodeURIComponent(id.replace(/^:/, ""))}`,
      )
    ).blog,
);
export const getPublicBlogs = async (params: ListParams) =>
  (
    await read<{ blogs: Page<Blog> }>(
      `blog/blogs?${qs.stringify(params, { arrayFormat: "repeat" })}`,
    )
  ).blogs;
