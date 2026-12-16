import { z } from "zod";
import { required } from "@/features/shared/schemas/fields";
export const scheduleSchema = z.object({
  classId: required,
  classSessionId: required,
  schedule: z.string().date("Ngày không hợp lệ"),
  linkZoom: z.string().optional(),
});
