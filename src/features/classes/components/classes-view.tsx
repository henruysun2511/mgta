"use client";
import { useState } from "react";
import type { z } from "zod";
import type { Class } from "@/types/domain";
import { classSchema } from "@/features/classes/schemas/classes.schema";
import {
  ResourceView,
  type ResourceDefinition,
} from "@/features/shared/components/resource-view";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StudentsView } from "@/features/students/components/students-admin-view";
import { AssignmentsView } from "@/features/exercise-assignments/components/assignments-view";
import service from "../services/class.service";
const definition: ResourceDefinition<Class, z.infer<typeof classSchema>> = {
  key: "classes",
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
export function ClassesView() {
  const [selected, setSelected] = useState<Class | null>(null);
  return (
    <ResourceView
      definition={definition}
      actions={[{ label: "Học sinh và bài tập", run: setSelected }]}
    >
      {selected && (
        <section className="space-y-4 rounded-xl border bg-card p-5">
          <h2 className="text-xl font-bold">{selected.className}</h2>
          <Tabs defaultValue="students">
            <TabsList>
              <TabsTrigger value="students">Học sinh</TabsTrigger>
              <TabsTrigger value="assignments">Bài tập được giao</TabsTrigger>
            </TabsList>
            <TabsContent value="students">
              <StudentsView
                key={selected._id}
                classId={selected._id}
                headingLevel="h2"
              />
            </TabsContent>
            <TabsContent value="assignments">
              <AssignmentsView
                key={selected._id}
                classId={selected._id}
                headingLevel="h2"
              />
            </TabsContent>
          </Tabs>
        </section>
      )}
    </ResourceView>
  );
}
