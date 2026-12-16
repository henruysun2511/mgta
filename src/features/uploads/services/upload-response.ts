import type { UploadResult } from "../types/uploads.types";
export function uploadedUrls(data: string | UploadResult): string[] {
  if (typeof data === "string") return data ? [data] : [];
  return data.urls ?? (data.url ? [data.url] : []);
}
