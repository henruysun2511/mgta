"use client";
import type { z } from "zod";
import type { Blog } from "@/types/domain";
import { blogSchema } from "@/features/blogs/schemas/blogs.schema";
import {
  ResourceView,
  type ResourceDefinition,
} from "@/features/shared/components/resource-view";
import { displayDate, inputDate } from "@/lib/date";
import service from "../services/blog.service";
const definition: ResourceDefinition<Blog, z.infer<typeof blogSchema>> = {
  key: "blogs",
  api: "admin/blog",
  title: "Bài viết",
  description: "Tạo, cập nhật và quản lý các bài viết của MGTA.",
  schema: blogSchema,
  fields: [
    { name: "title", label: "Tiêu đề", required: true },
    { name: "publishedAt", label: "Ngày đăng", kind: "date", required: true },
    { name: "images", label: "Ảnh bài viết", kind: "images", required: true },
    { name: "content", label: "Nội dung", kind: "rich", required: true },
  ],
  columns: [
    {
      key: "image",
      title: "Ảnh",
      render: (row) =>
        row.images?.[0] ? (
          <img
            src={row.images[0]}
            alt=""
            className="h-16 w-24 rounded-md object-cover"
          />
        ) : (
          "—"
        ),
    },
    { key: "title", title: "Bài viết", render: (row) => row.title },
    {
      key: "date",
      title: "Ngày đăng",
      render: (row) => displayDate(row.publishedAt),
    },
  ],
  load: async (params) =>
    (await service.getBlogsAdmin(params)).data.data.blogActives,
  detail: async (row) => (await service.getBlogDetailAdmin(row._id)).data.data,
  initial: (row) => ({
    title: row?.title ?? "",
    content: row?.content ?? "",
    images: row?.images ?? [],
    publishedAt: row
      ? inputDate(row.publishedAt)
      : new Date().toLocaleDateString("en-CA"),
  }),
  create: service.createBlog,
  update: service.updateBlog,
  remove: service.deleteBlog,
  filters: [
    { name: "title", label: "Tìm bài viết" },
    { name: "publishedAt", label: "Ngày đăng", kind: "date" },
    {
      name: "sort",
      label: "Sắp xếp",
      kind: "select",
      options: [
        { value: "-publishedAt", label: "Mới nhất" },
        { value: "publishedAt", label: "Cũ nhất" },
        { value: "title", label: "Tên A–Z" },
        { value: "-title", label: "Tên Z–A" },
      ],
    },
  ],
};
export function BlogsAdminView() {
  return (
    <ResourceView
      definition={definition}
      actions={[{ label: "Xem bài", href: (row) => `/blogDetail/${row._id}` }]}
    />
  );
}
