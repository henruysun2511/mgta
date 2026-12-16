import type { Entity } from "@/types/api.types";
export interface Permission extends Entity {
  name: string;
  apiPath: string;
  module: string;
  method: string;
}
