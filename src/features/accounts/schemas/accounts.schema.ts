import { z } from "zod";
import { required } from "@/features/shared/schemas/fields";
export const accountSchema = z.object({
  username: required,
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
  roleId: required,
});

export const adminPasswordSchema = z.object({
  newPassword: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
});

export const roleChangeSchema = z.object({ roleId: required });
