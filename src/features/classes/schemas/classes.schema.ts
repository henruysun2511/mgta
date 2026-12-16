import { z } from "zod";
import { required } from "@/features/shared/schemas/fields";
export const classSchema = z.object({ className: required });
