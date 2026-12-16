import type { Page, Class, Student, Ref, ListParams } from "@/types/domain";
import type { AdminStudentInput, ProfileInput } from "@/types/inputs";
import http from "@/lib/http";

const adminPrefix = "admin/student";
const clientPrefix = "student";

const studentService = {
  // Admin
  getStudents: (params: ListParams = {}) =>
    http.get<{ students: Page<Student> }>(`${adminPrefix}/students`, {
      params,
    }),
  getStudentDetail: (id: string) =>
    http.get<Student>(`${adminPrefix}/student-detail/${id}`),
  addStudentToClass: (id: string, data: { classId: string }) =>
    http.patch<Student>(`${adminPrefix}/add-class/${id}`, data),
  changeStudentClass: (id: string, data: { classId: string }) =>
    http.patch<Student>(`${adminPrefix}/${id}`, data),
  updateStudentBase: (id: string, data: AdminStudentInput) =>
    http.patch<Student>(`${adminPrefix}/profile/${id}`, data),

  // Client
  getProfile: () => http.get<Student>(`${clientPrefix}/profile`),
  getClassInfo: () =>
    http.get<{ classId: Ref<Class> | null }>(`${clientPrefix}/class`),
  updateProfile: (data: ProfileInput) =>
    http.patch<Student>(clientPrefix, data),
};

export default studentService;
