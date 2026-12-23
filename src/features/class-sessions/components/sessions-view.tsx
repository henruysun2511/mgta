"use client";
import type { z } from "zod";
import type { Session } from "@/types/domain";
import { sessionSchema } from "@/features/class-sessions/schemas/class-sessions.schema";
import {
  ResourceView,
  type ResourceDefinition,
} from "@/features/shared/components/resource-view";
import { arrayPage } from "@/lib/pagination";
import { inputTime } from "@/lib/date";
import service from "../services/classSession.service";
const definition: ResourceDefinition<Session, z.infer<typeof sessionSchema>> = {
  key: "sessions",
  api: "admin/class-session",
  title: "Ca học",
  description: "Thiết lập các khung giờ học dùng để lên lịch cho lớp.",
  schema: sessionSchema,
  fields: [
    { name: "classSessionName", label: "Tên ca", required: true },
    { name: "startTime", label: "Giờ bắt đầu", kind: "time", required: true },
    { name: "endTime", label: "Giờ kết thúc", kind: "time", required: true },
  ],
  columns: [
    { key: "name", title: "Ca học", render: (row) => row.classSessionName },
    {
      key: "start",
      title: "Bắt đầu",
      render: (row) => inputTime(row.startTime),
    },
    { key: "end", title: "Kết thúc", render: (row) => inputTime(row.endTime) },
  ],
  load: async (params) =>
    arrayPage(
      (await service.getSessions(params)).data.data.filter(
        (row) =>
          !params.classSessionName ||
          row.classSessionName
            .toLowerCase()
            .includes(String(params.classSessionName).toLowerCase()),
      ),
      params,
    ),
  initial: (row) => ({
    classSessionName: row?.classSessionName ?? "",
    startTime: row ? inputTime(row.startTime) : "",
    endTime: row ? inputTime(row.endTime) : "",
  }),
  create: service.createSession,
  update: service.updateSession,
  remove: service.deleteSession,
  filters: [{ name: "classSessionName", label: "Tên ca học" }],
};
export function SessionsView() {
  return <ResourceView definition={definition} />;
}
