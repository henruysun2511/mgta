import { z } from "zod";
import { required } from "@/features/shared/schemas/fields";
export const permissionSchema = z.object({
  name: required,
  module: required,
  apiPath: required,
  method: z.enum(["GET", "POST", "PATCH", "PUT", "DELETE"]),
});
