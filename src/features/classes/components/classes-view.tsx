"use client";
import { useState } from "react";
import type { z } from "zod";
import type { Class } from "@/types/domain";
import { classSchema } from "@/features/classes/schemas/classes.schema";
import {
  ResourceView,
  type ResourceDefinition,
} from "@/features/shared/components/resource-view";
import { PermissionTabs } from "@/features/shared/components/permission-tabs";
import { usePermissions } from "@/features/auth/queries/use-permissions";
import { StudentsView } from "@/features/students/components/students-admin-view";
import { AssignmentsView } from "@/features/exercise-assignments/components/assignments-view";
import service from "../services/class.service";
const definition: ResourceDefinition<Class, z.infer<typeof classSchema>> = {
  key: "classes",
  api: "admin/class",
  title: "Lớp học",
  description: "Quản lý danh sách lớp và các nội dung học tập liên quan.",
  schema: classSchema,
  fields: [{ name: "className", label: "Tên lớp", required: true }],
  columns: [{ key: "name", title: "Lớp học", render: (row) => row.className }],
  load: async (params) => (await service.getClasses(params)).data.data.classes,
  initial: (row) => ({ className: row?.className ?? "" }),
  create: service.createClass,
  update: service.updateClass,
  remove: service.deleteClass,
  filters: [{ name: "className", label: "Tên lớp" }],
};
const [STUDENTS, ASSIGNMENTS] = [
  "GET admin/student/students",
  "GET admin/exercise-class/:id",
];
export function ClassesView() {
  const { can } = usePermissions();
  const [selected, setSelected] = useState<Class | null>(null);
  return (
    <ResourceView
      definition={definition}
      actions={
        can(STUDENTS, ASSIGNMENTS)
          ? [{ label: "Học sinh và bài tập", run: setSelected }]
          : []
      }
    >
      {selected && (
        <section className="space-y-4 rounded-xl border bg-card p-5">
          <h2 className="text-xl font-bold">{selected.className}</h2>
          <PermissionTabs
            tabs={[
              {
                value: "students",
                label: "Học sinh",
                needs: STUDENTS,
                content: (
                  <StudentsView
                    key={selected._id}
                    classId={selected._id}
                    headingLevel="h2"
                  />
                ),
              },
              {
                value: "assignments",
                label: "Bài tập được giao",
                needs: ASSIGNMENTS,
                content: (
                  <AssignmentsView
                    key={selected._id}
                    classId={selected._id}
                    headingLevel="h2"
                  />
                ),
              },
            ]}
          />
        </section>
      )}
    </ResourceView>
  );
}
