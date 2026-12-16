import { z } from "zod";
import { required } from "@/features/shared/schemas/fields";
export const roleSchema = z.object({
  name: required,
  description: required,
  permissions: z.array(z.string()),
  isActive: z.enum(["true", "false"]),
});
