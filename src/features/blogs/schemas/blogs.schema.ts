import { z } from "zod";
import { required } from "@/features/shared/schemas/fields";
export const blogSchema = z.object({
  title: required,
  content: required,
  publishedAt: z.string().date("Ngày không hợp lệ"),
  images: z.array(z.string()).min(1, "Vui lòng chọn ít nhất một ảnh"),
});
