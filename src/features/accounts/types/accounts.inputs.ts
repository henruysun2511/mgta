import type { LoginInput } from "@/features/auth/types/auth.inputs";
export interface AccountInput extends LoginInput {
  email: string;
  roleId?: string;
  status?: "active" | "inactive";
}
