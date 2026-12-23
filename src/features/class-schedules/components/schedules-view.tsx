"use client";
import type { z } from "zod";
import { idOf, refLabel, type Schedule } from "@/types/domain";
import { scheduleSchema } from "@/features/class-schedules/schemas/class-schedules.schema";
import {
  ResourceView,
  type ResourceDefinition,
} from "@/features/shared/components/resource-view";
import { useLookup } from "@/features/shared/queries/use-lookups";
import { displayDate, inputDate } from "@/lib/date";
import service from "../services/classSchedule.service";
export function SchedulesView() {
  const classes = useLookup("classes");
  const sessions = useLookup("sessions");
  const definition: ResourceDefinition<
    Schedule,
    z.infer<typeof scheduleSchema>
  > = {
    key: "schedules",
    api: "admin/class-schedule",
    title: "Lịch học",
    description: "Theo dõi và sắp xếp lịch học của các lớp.",
    schema: scheduleSchema,
    fields: [
      {
        name: "classId",
        label: "Lớp học",
        kind: "select",
        options: classes.data ?? [],
        required: true,
      },
      {
        name: "classSessionId",
        label: "Ca học",
        kind: "select",
        options: sessions.data ?? [],
        required: true,
      },
      { name: "schedule", label: "Ngày học", kind: "date", required: true },
      { name: "linkZoom", label: "Link Zoom" },
    ],
    columns: [
      {
        key: "class",
        title: "Lớp học",
        render: (row) => refLabel(row.classId),
      },
      {
        key: "session",
        title: "Ca học",
        render: (row) => refLabel(row.classSessionId),
      },
      {
        key: "date",
        title: "Ngày học",
        render: (row) => displayDate(row.schedule),
      },
      {
        key: "zoom",
        title: "Zoom",
        render: (row) =>
          row.linkZoom ? (
            <a
              href={row.linkZoom}
              target="_blank"
              rel="noreferrer"
              className="text-primary underline"
            >
              Vào lớp
            </a>
          ) : (
            "—"
          ),
      },
    ],
    load: async (params) =>
      (await service.getSchedules(params)).data.data.classSchedules,
    initial: (row) => ({
      classId: idOf(row?.classId),
      classSessionId: idOf(row?.classSessionId),
      schedule: inputDate(row?.schedule),
      linkZoom: row?.linkZoom ?? "",
    }),
    create: service.createSchedule,
    update: service.updateSchedule,
    remove: service.deleteSchedule,
    filters: [
      { name: "className", label: "Lớp học" },
      { name: "schedule", label: "Ngày học", kind: "date" },
    ],
  };
  return <ResourceView definition={definition} />;
}
