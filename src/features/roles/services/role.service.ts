import type { Role, DeleteResult, ListParams } from "@/types/domain";
import type { RoleInput } from "@/types/inputs";
import http from "@/lib/http";

const prefix = "admin/role";

const roleService = {
  getRoles: (params: ListParams = {}) =>
    http.get<Role[]>(`${prefix}/roles`, { params }),
  createRole: (data: RoleInput) => http.post<Role>(prefix, data),
  updateRole: (id: string, data: RoleInput) =>
    http.patch<Role>(`${prefix}/${id}`, data),
  deleteRole: (id: string) => http.delete<DeleteResult>(`${prefix}/${id}`),
};

export default roleService;
