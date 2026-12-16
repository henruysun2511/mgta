import { z } from "zod";
import { required, phone } from "@/features/shared/schemas/fields";
export const classChangeSchema = z.object({ classId: required });

export const adminStudentSchema = z.object({
  name: required,
  school: z.string(),
  address: z.string(),
  parentName: required,
  parentPhone: z
    .string()
    .regex(/^(0\d{9}|\+84\d{9})$/, "Số điện thoại không hợp lệ"),
});

export const profileSchema = z.object({
  name: required,
  school: required,
  class: required,
  phone: z.string(),
  address: required,
  image: z.string(),
  parentName: required,
  parentPhone: phone,
  parentEmail: z.union([z.literal(""), z.string().email("Email không hợp lệ")]),
});
