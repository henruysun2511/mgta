"use client";
import type { z } from "zod";
import { idOf, type Role } from "@/types/domain";
import { roleSchema } from "@/features/roles/schemas/roles.schema";
import {
  ResourceView,
  type ResourceDefinition,
} from "@/features/shared/components/resource-view";
import { arrayPage } from "@/lib/pagination";
import { useLookup } from "@/features/shared/queries/use-lookups";
import service from "../services/role.service";
export function RolesView() {
  const permissions = useLookup("permissions");
  const definition: ResourceDefinition<Role, z.infer<typeof roleSchema>> = {
    key: "roles",
    title: "Vai trò",
    schema: roleSchema,
    fields: [
      { name: "name", label: "Tên vai trò", required: true },
      { name: "description", label: "Mô tả", kind: "textarea", required: true },
      {
        name: "isActive",
        label: "Trạng thái",
        kind: "select",
        options: [
          { value: "true", label: "Hoạt động" },
          { value: "false", label: "Ngừng hoạt động" },
        ],
      },
      {
        name: "permissions",
        label: "Quyền được cấp",
        kind: "multi",
        options: permissions.data ?? [],
      },
    ],
    columns: [
      { key: "name", title: "Vai trò", render: (row) => row.name },
      { key: "description", title: "Mô tả", render: (row) => row.description },
      {
        key: "permissions",
        title: "Số quyền",
        render: (row) => row.permissions?.length ?? 0,
      },
    ],
    load: async (params) =>
      arrayPage((await service.getRoles(params)).data.data, params),
    initial: (row) => ({
      name: row?.name ?? "",
      description: row?.description ?? "",
      isActive:
        row?.isActive === false || row?.isActive === "false" ? "false" : "true",
      permissions: row?.permissions?.map(idOf) ?? [],
    }),
    create: service.createRole,
    update: service.updateRole,
    remove: service.deleteRole,
  };
  return <ResourceView definition={definition} />;
}
