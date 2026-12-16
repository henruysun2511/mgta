import type {
  Page,
  Permission,
  DeleteResult,
  ListParams,
} from "@/types/domain";
import type { PermissionInput } from "@/types/inputs";
import http from "@/lib/http";

const prefix = "admin/permission";

const permissionService = {
  getPermissions: (params: ListParams = {}) =>
    http.get<{ permissions: Page<Permission> }>(`${prefix}/permissions`, {
      params,
    }),
  createPermission: (data: PermissionInput) =>
    http.post<Permission>(prefix, data),
  updatePermission: (id: string, data: PermissionInput) =>
    http.patch<Permission>(`${prefix}/${id}`, data),
  deletePermission: (id: string) =>
    http.delete<DeleteResult>(`${prefix}/${id}`),
};

export default permissionService;
