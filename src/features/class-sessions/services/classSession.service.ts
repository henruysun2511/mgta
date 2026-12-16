import type { Session, DeleteResult, ListParams } from "@/types/domain";
import type { SessionInput } from "@/types/inputs";
import http from "@/lib/http";

const prefix = "admin/class-session";

const classSessionService = {
  getSessions: (params: ListParams = {}) =>
    http.get<Session[]>(`${prefix}/class-sessions`, { params }),
  createSession: (data: SessionInput) => http.post<Session>(prefix, data),
  updateSession: (id: string, data: SessionInput) =>
    http.patch<Session>(`${prefix}/${id}`, data),
  deleteSession: (id: string) => http.delete<DeleteResult>(`${prefix}/${id}`),
};

export default classSessionService;
