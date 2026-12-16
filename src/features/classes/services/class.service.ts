import type { Page, Class, DeleteResult, ListParams } from "@/types/domain";
import http from "@/lib/http";

const adminPrefix = "admin/class";
const clientPrefix = "class";

const classService = {
  // Admin
  getClasses: (params: ListParams = {}) =>
    http.get<{ classes: Page<Class> }>(`${adminPrefix}/classes`, { params }),
  createClass: (data: { className: string }) =>
    http.post<Class>(adminPrefix, data),
  updateClass: (id: string, data: { className: string }) =>
    http.patch<Class>(`${adminPrefix}/${id}`, data),
  deleteClass: (id: string) =>
    http.delete<DeleteResult>(`${adminPrefix}/${id}`),

  // Client
  getPublicClasses: (params: ListParams = {}) =>
    http.get<{ classes: Class[] }>(`${clientPrefix}/classes`, { params }),
};

export default classService;
