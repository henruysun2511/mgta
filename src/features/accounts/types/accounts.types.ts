import type { Entity, Ref } from "@/types/api.types";
import type { Role } from "@/features/roles/types/roles.types";
export interface Account extends Entity {
  username: string;
  email?: string;
  roleId: Ref<Role>;
  status: "active" | "inactive";
  deletedBy?: { deletedAt: string; userId: string }[];
}
