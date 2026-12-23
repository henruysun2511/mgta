"use client";
import type { z } from "zod";
import type { Permission } from "@/types/domain";
import { permissionSchema } from "@/features/permissions/schemas/permissions.schema";
import {
  ResourceView,
  type ResourceDefinition,
} from "@/features/shared/components/resource-view";
import service from "../services/permission.service";
const definition: ResourceDefinition<
  Permission,
  z.infer<typeof permissionSchema>
> = {
  key: "permissions",
  api: "admin/permission",
  title: "Quyền truy cập",
  description: "Quản lý danh mục quyền truy cập API của hệ thống.",
  schema: permissionSchema,
  fields: [
    { name: "name", label: "Tên quyền", required: true },
    { name: "module", label: "Module", required: true },
    { name: "apiPath", label: "Đường dẫn API", required: true },
    {
      name: "method",
      label: "Phương thức",
      kind: "select",
      options: ["GET", "POST", "PATCH", "PUT", "DELETE"].map((value) => ({
        value,
        label: value,
      })),
    },
  ],
  columns: [
    { key: "name", title: "Quyền", render: (row) => row.name },
    { key: "module", title: "Module", render: (row) => row.module },
    { key: "method", title: "Phương thức", render: (row) => row.method },
    { key: "path", title: "Đường dẫn", render: (row) => row.apiPath },
  ],
  load: async (params) =>
    (await service.getPermissions(params)).data.data.permissions,
  initial: (row) => ({
    name: row?.name ?? "",
    module: row?.module ?? "",
    apiPath: row?.apiPath ?? "",
    method: permissionSchema.shape.method.safeParse(row?.method).data ?? "GET",
  }),
  create: service.createPermission,
  update: service.updatePermission,
  remove: service.deletePermission,
  filters: [
    { name: "name", label: "Tên quyền" },
    { name: "module", label: "Module" },
  ],
};
export function PermissionsView() {
  return <ResourceView definition={definition} hideTitle />;
}
