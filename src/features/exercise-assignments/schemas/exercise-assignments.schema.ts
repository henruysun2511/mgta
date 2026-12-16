import { z } from "zod";
import { required } from "@/features/shared/schemas/fields";
export const assignmentSchema = z.object({
  exerciseId: required,
  classId: required,
  due_date: z.string().date("Hạn nộp không hợp lệ"),
});
