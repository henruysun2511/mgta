import { z } from "zod";
import { required } from "@/features/shared/schemas/fields";
export const exerciseSchema = z
  .object({
    title: required,
    unit: z.number().int().nonnegative(),
    skillId: z.array(z.string()).min(1, "Vui lòng chọn kỹ năng"),
    images: z.array(z.string()).min(1, "Vui lòng chọn ảnh đề"),
    duration: z.number().positive("Thời lượng phải lớn hơn 0"),
    totalQuestion: z.number().int().positive(),
    questions: z
      .array(
        z.object({ index: z.number().int().nonnegative(), answer: required }),
      )
      .min(1),
  })
  .superRefine((value, context) => {
    if (value.totalQuestion !== value.questions.length)
      context.addIssue({
        code: "custom",
        path: ["totalQuestion"],
        message: "Tổng số câu phải bằng danh sách câu hỏi",
      });
    if (
      new Set(value.questions.map((question) => question.index)).size !==
      value.questions.length
    )
      context.addIssue({
        code: "custom",
        path: ["questions"],
        message: "Số câu hỏi bị trùng",
      });
  });
