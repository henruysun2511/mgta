import { z } from "zod";
export const required = z.string().trim().min(1, "Vui lòng nhập thông tin");
export const phone = z
  .string()
  .regex(/^0\d{9}$/, "Số điện thoại phải gồm 10 số, bắt đầu bằng 0");
