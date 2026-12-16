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
export function AssignmentsView({ classId }: { classId: string }) {
  const exercises = useLookup("exercises");
  const definition: ResourceDefinition<
    Assignment,
    z.infer<typeof assignmentSchema>
  > = {
    key: `assignments-${classId}`,
    title: "Bài tập được giao",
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
      actions={[
        {
          label: "Xem đề",
          href: (row) => `/admin/exerciseDetailMana/${idOf(row.exerciseId)}`,
        },
      ]}
    />
  );
}
