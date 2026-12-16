import type { Entity } from "@/types/api.types";
export interface Session extends Entity {
  classSessionName: string;
  startTime: number | string;
  endTime: number | string;
}
