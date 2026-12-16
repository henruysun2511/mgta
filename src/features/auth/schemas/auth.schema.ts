import { z } from "zod";
import { required, phone } from "@/features/shared/schemas/fields";
export const loginSchema = z.object({ username: required, password: required });

export const passwordSchema = z
  .object({
    oldPassword: required,
    newPassword: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
    confirmPassword: required,
  })
  .refine((value) => value.newPassword === value.confirmPassword, {
    path: ["confirmPassword"],
    message: "Mật khẩu xác nhận không khớp",
  });

export const registerSchema = z
  .object({
    username: required,
    password: z.string().min(6),
    confirmPassword: required,
    email: z.string().email(),
    name: required,
    school: required,
    class: required,
    phone: z.union([z.literal(""), phone]),
    address: required,
    previousEnglishScore: z.number().min(0).max(10),
    parentName: required,
    parentPhone: phone,
    parentEmail: z.union([z.literal(""), z.string().email()]),
  })
  .refine((value) => value.password === value.confirmPassword, {
    path: ["confirmPassword"],
    message: "Mật khẩu xác nhận không khớp",
  });
