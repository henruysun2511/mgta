import { z } from "zod";
import { required } from "@/features/shared/schemas/fields";
export const skillSchema = z.object({ skillName: required });
