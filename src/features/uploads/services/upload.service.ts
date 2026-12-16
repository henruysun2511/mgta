import http from "@/lib/http";
import type { UploadResult } from "@/types/domain";
const uploadService = {
  uploadSingle(file: File) {
    const data = new FormData();
    data.append("image", file);
    return http.post<string>("upload", data);
  },
  uploadMultiple(files: File[]) {
    const data = new FormData();
    files.forEach((file) => data.append("images", file));
    return http.post<UploadResult>("upload/uploads", data);
  },
};
export default uploadService;
