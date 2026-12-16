import { z } from "zod";
import { required } from "@/features/shared/schemas/fields";
export const sessionSchema = z
  .object({
    classSessionName: required,
    startTime: required.regex(/^\d{2}:\d{2}$/),
    endTime: required.regex(/^\d{2}:\d{2}$/),
  })
  .refine((value) => value.startTime < value.endTime, {
    path: ["endTime"],
    message: "Giờ kết thúc phải sau giờ bắt đầu",
  });
