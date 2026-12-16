import type {
  Page,
  Assignment,
  DeleteResult,
  ListParams,
} from "@/types/domain";
import type { AssignmentInput } from "@/types/inputs";
import http from "@/lib/http";

const adminPrefix = "admin/exercise-class";
const clientPrefix = "exercise-class";

const exerciseClassService = {
  // Admin
  getByClassIdAdmin: (classId: string, params: ListParams = {}) =>
    http.get<Page<Assignment>>(`${adminPrefix}/${classId}`, { params }),
  assignToClass: (data: AssignmentInput) =>
    http.post<Assignment>(adminPrefix, data),
  updateAssignment: (id: string, data: AssignmentInput) =>
    http.patch<Assignment>(`${adminPrefix}/${id}`, data),
  deleteAssignment: (id: string) =>
    http.delete<DeleteResult>(`${adminPrefix}/${id}`),

  // Client
  getByClassIdClient: (classId: string, params: ListParams = {}) =>
    http.get<Page<Assignment>>(`${clientPrefix}/exercises/${classId}`, {
      params,
    }),
};

export default exerciseClassService;
