import type { Page, Blog, DeleteResult, ListParams } from "@/types/domain";
import type { BlogInput } from "@/types/inputs";
import http from "@/lib/http";

const adminPrefix = "admin/blog";
const clientPrefix = "blog";

const blogService = {
  // Admin
  getBlogsAdmin: (params: ListParams = {}) =>
    http.get<{ blogActives: Page<Blog> }>(`${adminPrefix}/blogs`, { params }),
  getDeletedBlogs: (params: ListParams = {}) =>
    http.get<{ deletedBlogs: Page<Blog> }>(`${adminPrefix}/deletedBlogs`, {
      params,
    }),
  getBlogDetailAdmin: (id: string) =>
    http.get<Blog>(`${adminPrefix}/blog-detail/${id}`),
  createBlog: (data: BlogInput) => http.post<Blog>(adminPrefix, data),
  updateBlog: (id: string, data: BlogInput) =>
    http.patch<Blog>(`${adminPrefix}/${id}`, data),
  restoreBlog: (data: { ids: string[] }) =>
    http.patch<null>(`${adminPrefix}/restore`, data),
  deleteBlog: (id: string) => http.delete<DeleteResult>(`${adminPrefix}/${id}`),
  permanentDeleteBlog: (id: string) =>
    http.delete<DeleteResult>(`${adminPrefix}/delete/${id}`),

  // Client
  getBlogsClient: (params: ListParams = {}) =>
    http.get<{ blogs: Page<Blog> }>(`${clientPrefix}/blogs`, { params }),
  getBlogDetailClient: (id: string) =>
    http.get<{ blog: Blog }>(`${clientPrefix}/${id}`),
};

export default blogService;
