import type { Entity, Ref } from "@/types/api.types";
import type { Permission } from "@/features/permissions/types/permissions.types";
export interface Role extends Entity {
  name: string;
  description: string;
  permissions: Ref<Permission>[];
  isActive?: boolean | string;
}
