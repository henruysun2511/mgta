import type { Entity } from "@/types/api.types";
export interface Notification extends Entity {
  title: string;
  message: string;
  type: string;
}
