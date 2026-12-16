import type { Entity } from "@/types/api.types";
export interface Blog extends Entity {
  title: string;
  content: string;
  images: string[];
  publishedAt: string;
  deletedBy?: { deletedAt: string }[];
}
