export interface RoleInput {
  name: string;
  description: string;
  permissions?: string[];
  isActive?: "true" | "false";
}
