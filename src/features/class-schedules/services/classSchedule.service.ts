import type { Page, Schedule, DeleteResult, ListParams } from "@/types/domain";
import type { ScheduleInput } from "@/types/inputs";
import http from "@/lib/http";

const adminPrefix = "admin/class-schedule";
const clientPrefix = "class-schedule";

const classScheduleService = {
  // Admin
  getSchedules: (params: ListParams = {}) =>
    http.get<{ classSchedules: Page<Schedule> }>(
      `${adminPrefix}/class-schedules`,
      { params },
    ),
  createSchedule: (data: ScheduleInput) =>
    http.post<Schedule>(adminPrefix, data),
  updateSchedule: (id: string, data: ScheduleInput) =>
    http.patch<Schedule>(`${adminPrefix}/${id}`, data),
  deleteSchedule: (id: string) =>
    http.delete<DeleteResult>(`${adminPrefix}/${id}`),

  // Client
  getClassSchedulesByClassId: (classId: string, params: ListParams = {}) =>
    http.get<Page<Schedule>>(`${clientPrefix}/class-schedules/${classId}`, {
      params,
    }),
};

export default classScheduleService;
