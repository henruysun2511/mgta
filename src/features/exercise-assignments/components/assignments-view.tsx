"use client";
import type { z } from "zod";
import { idOf, refLabel, type Assignment } from "@/types/domain";
import { assignmentSchema } from "@/features/exercise-assignments/schemas/exercise-assignments.schema";
import {
  ResourceView,
  type ResourceDefinition,
} from "@/features/shared/components/resource-view";
import { useLookup } from "@/features/shared/queries/use-lookups";
import { displayDate, inputDate } from "@/lib/date";
import service from "../services/exerciseClass.service";
export function AssignmentsView({
  classId,
  headingLevel,
}: {
  classId: string;
  headingLevel?: "h1" | "h2";
}) {
  const exercises = useLookup("exercises");
  const definition: ResourceDefinition<
    Assignment,
    z.infer<typeof assignmentSchema>
  > = {
    key: `assignments-${classId}`,
    api: "admin/exercise-class",
    title: "Bài tập được giao",
    description: "Quản lý bài tập và hạn nộp của lớp.",
    schema: assignmentSchema,
    fields: [
      {
        name: "exerciseId",
        label: "Bài tập",
        kind: "select",
        options: exercises.data ?? [],
        required: true,
      },
      { name: "due_date", label: "Hạn nộp", kind: "date", required: true },
    ],
    columns: [
      {
        key: "name",
        title: "Bài tập",
        render: (row) => refLabel(row.exerciseId),
      },
      {
        key: "due",
        title: "Hạn nộp",
        render: (row) => displayDate(row.due_date),
      },
    ],
    load: async (params) =>
      (await service.getByClassIdAdmin(classId, params)).data.data,
    initial: (row) => ({
      classId,
      exerciseId: idOf(row?.exerciseId),
      due_date: inputDate(row?.due_date),
    }),
    create: service.assignToClass,
    update: service.updateAssignment,
    remove: service.deleteAssignment,
  };
  return (
    <ResourceView
      definition={definition}
      headingLevel={headingLevel}
      actions={[
        {
          label: "Xem đề",
          needs: ["GET admin/exercise/:id"],
          href: (row) => `/admin/exerciseDetailMana/${idOf(row.exerciseId)}`,
        },
      ]}
    />
  );
}
