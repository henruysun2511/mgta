import { z } from "zod";
import { required } from "@/features/shared/schemas/fields";
export const settingSchema = z.object({
  webName: required,
  logo: required,
  hotline: z.string(),
  phone: z.string(),
  email: z.string(),
  fb: z.string(),
});
