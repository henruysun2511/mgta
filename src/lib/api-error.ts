import axios from "axios";
export function errorMessage(error: unknown): string {
  if (axios.isAxiosError<{ message?: string }>(error))
    return (
      error.response?.data?.message ||
      (error.response?.status === 403
        ? "Bạn không có quyền thực hiện thao tác này"
        : "Không thể kết nối máy chủ. Vui lòng thử lại.")
    );
  return error instanceof Error
    ? error.message
    : "Đã xảy ra lỗi. Vui lòng thử lại.";
}
