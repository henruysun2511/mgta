import type { Entity } from "@/types/api.types";
export interface Setting extends Entity {
  webName: string;
  logo: string;
  hotline?: string;
  phone?: string;
  fb?: string;
  email?: string;
}
