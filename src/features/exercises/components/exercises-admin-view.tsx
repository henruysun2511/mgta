"use client";
import Link from "next/link";
import type { z } from "zod";
import { idOf, refLabel, type Exercise } from "@/types/domain";
import { exerciseSchema } from "@/features/exercises/schemas/exercises.schema";
import {
  ResourceView,
  type ResourceDefinition,
} from "@/features/shared/components/resource-view";
import { usePermissions } from "@/features/auth/queries/use-permissions";
import { useLookup } from "@/features/shared/queries/use-lookups";
import { EntityForm } from "@/components/common/entity-form";
import { letters } from "@/components/common/question-fields";
import { useOperation } from "@/features/shared/queries/use-resource-query";
import { useExerciseAdminDetail } from "../queries/use-exercise-query";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/common/states";
import { AdminPageHeader } from "@/components/common/admin-page-header";
import { errorMessage } from "@/lib/api-error";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import service from "../services/exercise.service";
const DETAIL = "GET admin/exercise/:id";
export function useExerciseDefinition(): ResourceDefinition<
  Exercise,
  z.infer<typeof exerciseSchema>
> {
  const skills = useLookup("skills");
  const { can } = usePermissions();
  return {
    key: "exercises",
    api: "admin/exercise",
    title: "Bài tập",
    description: "Tạo và quản lý bài tập, câu hỏi, đáp án và kỹ năng.",
    schema: exerciseSchema,
    fields: [
      { name: "title", label: "Tên bài tập", required: true },
      { name: "unit", label: "Unit", kind: "number", required: true },
      {
        name: "skillId",
        label: "Kỹ năng",
        kind: "multi",
        options: skills.data ?? [],
        required: true,
      },
      {
        name: "duration",
        label: "Thời lượng (phút)",
        kind: "number",
        required: true,
      },
      {
        name: "totalQuestion",
        label: "Tổng số câu",
        kind: "number",
        required: true,
      },
      { name: "images", label: "Ảnh đề bài", kind: "images", required: true },
      {
        name: "questions",
        label: "Câu hỏi và đáp án",
        kind: "questions",
        required: true,
      },
    ],
    columns: [
      {
        key: "title",
        title: "Tên bài",
        render: (row) =>
          can(DETAIL) ? (
            <Link
              className="font-medium text-primary underline"
              href={`/admin/exerciseDetailMana/${row._id}`}
            >
              {row.title}
            </Link>
          ) : (
            row.title
          ),
      },
      { key: "unit", title: "Unit", render: (row) => row.unit },
      {
        key: "skills",
        title: "Kỹ năng",
        render: (row) => row.skillId?.map(refLabel).join(", "),
      },
      { key: "duration", title: "Phút", render: (row) => row.duration },
      {
        key: "questions",
        title: "Câu hỏi",
        render: (row) => row.totalQuestion,
      },
    ],
    load: async (params) =>
      (await service.getExercises(params)).data.data.exercises,
    detail: async (row) =>
      (await service.getExerciseDetailAdmin(row._id)).data.data.exercise,
    initial: (row) => ({
      title: row?.title ?? "",
      unit: row?.unit ?? 1,
      skillId: row?.skillId?.map(idOf) ?? [],
      duration: row?.duration ?? 30,
      totalQuestion: row?.totalQuestion ?? 1,
      images: row?.images ?? [],
      questions: row?.questions ?? [
        { index: 1, answer: "", options: letters(4) },
      ],
    }),
    create: service.createExercise,
    update: service.updateExercise,
    remove: service.deleteExercise,
    filters: [
      { name: "title", label: "Tên bài tập" },
      { name: "unit", label: "Unit", kind: "number" },
      { name: "duration", label: "Thời lượng", kind: "number" },
      {
        name: "skillName",
        label: "Kỹ năng",
        kind: "select",
        options:
          skills.data?.map((option) => ({
            value: option.label,
            label: option.label,
          })) ?? [],
      },
    ],
  };
}
export function ExercisesAdminView() {
  const definition = useExerciseDefinition();
  return (
    <ResourceView
      definition={definition}
      actions={[
        {
          label: "Đáp án và ảnh đề",
          needs: [DETAIL],
          href: (row) => `/admin/exerciseDetailMana/${row._id}`,
        },
      ]}
    />
  );
}
export function ExerciseAdminDetail({ id }: { id: string }) {
  const canEdit = usePermissions().can("PATCH admin/exercise/:id");
  const definition = useExerciseDefinition();
  const query = useExerciseAdminDetail(id);
  const save = useOperation((values: z.infer<typeof exerciseSchema>) =>
    service.updateExercise(id, values),
  );
  if (query.isPending) return <LoadingState />;
  if (query.error)
    return (
      <ErrorState
        message={errorMessage(query.error)}
        retry={() => void query.refetch()}
      />
    );
  if (!query.data) return <EmptyState />;
  return (
    <section className="space-y-5">
      <Link href="/admin/exerciseMana" className="text-primary underline">
        ← Danh sách bài tập
      </Link>
      <AdminPageHeader
        title={query.data.title}
        description="Cập nhật thông tin, câu hỏi, hình ảnh và đáp án của bài tập."
        eyebrow="QUẢN TRỊ · BÀI TẬP"
      />
      <Tabs defaultValue={canEdit ? "edit" : "key"}>
        <TabsList>
          {canEdit && (
            <TabsTrigger value="edit">Thông tin, câu hỏi và ảnh</TabsTrigger>
          )}
          <TabsTrigger value="key">Xem đáp án</TabsTrigger>
        </TabsList>
        {canEdit && (
          <TabsContent value="edit">
            <div className="max-w-3xl rounded-xl border bg-card p-6">
              <EntityForm<z.infer<typeof exerciseSchema>>
                key={`${id}-${query.dataUpdatedAt}`}
                schema={exerciseSchema}
                fields={definition.fields}
                initial={definition.initial(query.data)}
                pending={save.isPending}
                onSubmit={async (values) => {
                  await save.mutateAsync(values).catch(() => {});
                }}
              />
            </div>
          </TabsContent>
        )}
        <TabsContent value="key">
          <ol className="grid gap-3 sm:grid-cols-3">
            {query.data.questions.map((question) => (
              <li key={question.index} className="rounded-lg border p-4">
                Câu {question.index}: <strong>{question.answer}</strong>
              </li>
            ))}
          </ol>
        </TabsContent>
      </Tabs>
    </section>
  );
}
