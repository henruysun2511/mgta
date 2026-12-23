"use client";
import { useState } from "react";
import type { z } from "zod";
import { idOf, type Student } from "@/types/domain";
import {
  adminStudentSchema,
  classChangeSchema,
} from "@/features/students/schemas/students.schema";
import {
  ResourceView,
  type ResourceDefinition,
} from "@/features/shared/components/resource-view";
import { loadEveryPage, arrayPage } from "@/lib/pagination";
import { EntityForm } from "@/components/common/entity-form";
import { useLookup } from "@/features/shared/queries/use-lookups";
import { useOperation } from "@/features/shared/queries/use-resource-query";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import service from "../services/student.service";
export function StudentsView({
  classId,
  headingLevel,
}: {
  classId: string;
  headingLevel?: "h1" | "h2";
}) {
  const [selected, setSelected] = useState<Student | null>(null);
  const classes = useLookup("classes");
  const move = useOperation(
    ({ id, classId: target }: { id: string; classId: string }) =>
      service.changeStudentClass(id, { classId: target }),
  );
  const definition: ResourceDefinition<
    Student,
    z.infer<typeof adminStudentSchema>
  > = {
    key: `students-${classId}`,
    api: "admin/student/profile",
    title: "Học sinh trong lớp",
    description: "Quản lý hồ sơ và thông tin học sinh trong lớp.",
    schema: adminStudentSchema,
    fields: [
      { name: "name", label: "Họ tên", required: true },
      { name: "school", label: "Trường" },
      { name: "address", label: "Địa chỉ" },
      { name: "parentName", label: "Phụ huynh", required: true },
      { name: "parentPhone", label: "SĐT phụ huynh", required: true },
    ],
    columns: [
      { key: "name", title: "Học sinh", render: (row) => row.name },
      { key: "school", title: "Trường", render: (row) => row.school },
      { key: "address", title: "Địa chỉ", render: (row) => row.address },
      {
        key: "parent",
        title: "Phụ huynh",
        render: (row) => `${row.parentName} · ${row.parentPhone}`,
      },
    ],
    // Backend has no classId filter; filter the complete collection before paginating.
    load: async (params) =>
      arrayPage(
        (
          await loadEveryPage(
            async (paging) =>
              (await service.getStudents({ ...params, ...paging })).data.data
                .students,
          )
        ).filter((row) => idOf(row.classId) === classId),
        params,
      ),
    detail: async (row) => (await service.getStudentDetail(row._id)).data.data,
    initial: (row) => ({
      name: row?.name ?? "",
      school: row?.school ?? "",
      address: row?.address ?? "",
      parentName: row?.parentName ?? "",
      parentPhone: row?.parentPhone ?? "",
    }),
    update: service.updateStudentBase,
    filters: [
      { name: "name", label: "Tên học sinh" },
      { name: "class", label: "Khối/lớp ở trường" },
    ],
  };
  return (
    <>
      <ResourceView
        definition={definition}
        headingLevel={headingLevel}
        actions={[
          {
            label: "Chuyển lớp",
            needs: ["PATCH admin/student/:id"],
            run: setSelected,
          },
        ]}
      />
      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Chuyển lớp · {selected?.name}</DialogTitle>
            <DialogDescription>
              Học sinh sẽ nhận thông báo khi được chuyển lớp.
            </DialogDescription>
          </DialogHeader>
          {selected && (
            <EntityForm
              schema={classChangeSchema}
              initial={{ classId: idOf(selected.classId) }}
              fields={[
                {
                  name: "classId",
                  label: "Lớp mới",
                  kind: "select",
                  options: classes.data ?? [],
                },
              ]}
              onSubmit={async (values) => {
                try {
                  await move.mutateAsync({ id: selected._id, ...values });
                  setSelected(null);
                } catch {}
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
