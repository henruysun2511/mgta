"use client";
import Link from "next/link";
import { useState } from "react";
import type { z } from "zod";
import { useProfile } from "../queries/use-student-query";
import service from "../services/student.service";
import auth from "@/features/auth/services/auth.service";
import { profileSchema } from "@/features/students/schemas/students.schema";
import { passwordSchema } from "@/features/auth/schemas/auth.schema";
import { EntityForm } from "@/components/common/entity-form";
import { useOperation } from "@/features/shared/queries/use-resource-query";
import { displayScore } from "@/lib/score";
import { useMyResults } from "@/features/results/queries/use-result-query";
import {
  ErrorState,
  LoadingState,
  EmptyState,
} from "@/components/common/states";
import { errorMessage } from "@/lib/api-error";
import { DataTable } from "@/components/common/data-table";
import { Pager } from "@/components/common/pagination";
import { refLabel } from "@/types/domain";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
export function ProfileView() {
  const profile = useProfile();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const results = useMyResults({ page, limit });
  const save = useOperation((values: z.infer<typeof profileSchema>) =>
    service.updateProfile({
      ...values,
      parentEmail: values.parentEmail || undefined,
    }),
  );
  const password = useOperation((values: z.infer<typeof passwordSchema>) =>
    auth.changePassword({
      oldPassword: values.oldPassword,
      newPassword: values.newPassword,
    }),
  );
  if (profile.isPending) return <LoadingState />;
  if (profile.error)
    return (
      <ErrorState
        message={errorMessage(profile.error)}
        retry={() => void profile.refetch()}
      />
    );
  if (!profile.data) return <EmptyState />;
  const data = profile.data;
  return (
    <section className="mx-auto max-w-6xl space-y-6 px-5 py-10">
      <h1 className="text-3xl font-bold">Hồ sơ · {data.name}</h1>
      {data.image && (
        <img
          src={data.image}
          alt={data.name}
          className="size-24 rounded-full object-cover"
        />
      )}
      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Thông tin cá nhân</TabsTrigger>
          <TabsTrigger value="password">Đổi mật khẩu</TabsTrigger>
          <TabsTrigger value="results">Bài đã làm</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <div className="max-w-2xl rounded-xl border bg-card p-6">
            <EntityForm
              key={profile.dataUpdatedAt}
              schema={profileSchema}
              fields={[
                { name: "name", label: "Họ tên", required: true },
                { name: "image", label: "Ảnh đại diện", kind: "image" },
                { name: "school", label: "Trường", required: true },
                { name: "class", label: "Lớp", required: true },
                { name: "phone", label: "Điện thoại" },
                { name: "address", label: "Địa chỉ", required: true },
                {
                  name: "parentName",
                  label: "Họ tên phụ huynh",
                  required: true,
                },
                { name: "parentPhone", label: "SĐT phụ huynh", required: true },
                {
                  name: "parentEmail",
                  label: "Email phụ huynh",
                  kind: "email",
                },
              ]}
              initial={{
                name: data.name,
                image: data.image ?? "",
                school: data.school,
                class: data.class,
                phone: data.phone ?? "",
                address: data.address ?? "",
                parentName: data.parentName,
                parentPhone: data.parentPhone,
                parentEmail: data.parentEmail ?? "",
              }}
              pending={save.isPending}
              onSubmit={async (values) => {
                await save.mutateAsync(values).catch(() => {});
              }}
            />
          </div>
        </TabsContent>
        <TabsContent value="password">
          <EntityForm
            schema={passwordSchema}
            fields={[
              {
                name: "oldPassword",
                label: "Mật khẩu hiện tại",
                kind: "password",
              },
              { name: "newPassword", label: "Mật khẩu mới", kind: "password" },
              {
                name: "confirmPassword",
                label: "Nhập lại mật khẩu mới",
                kind: "password",
              },
            ]}
            initial={{ oldPassword: "", newPassword: "", confirmPassword: "" }}
            pending={password.isPending}
            onSubmit={async (values) => {
              await password.mutateAsync(values).catch(() => {});
            }}
          />
        </TabsContent>
        <TabsContent value="results">
          {results.isPending ? (
            <LoadingState />
          ) : results.error ? (
            <ErrorState
              message={errorMessage(results.error)}
              retry={() => void results.refetch()}
            />
          ) : (
            <>
              <DataTable
                caption="Kết quả của bạn"
                rows={results.data?.items ?? []}
                columns={[
                  {
                    key: "title",
                    title: "Bài tập",
                    render: (row) => refLabel(row.exerciseId),
                  },
                  {
                    key: "score",
                    title: "Điểm",
                    render: (row) =>
                      `${displayScore(row.score)}${row.isLate ? " · Nộp muộn" : ""}`,
                  },
                  { key: "time", title: "Phút", render: (row) => row.duration },
                  {
                    key: "detail",
                    title: "Chi tiết",
                    render: (row) => (
                      <Link
                        href={`/score/${row._id}`}
                        className="text-primary underline"
                      >
                        Xem kết quả
                      </Link>
                    ),
                  },
                ]}
              />
              <Pager
                pagination={results.data?.pagination}
                page={page}
                limit={limit}
                onChange={(next, size) => {
                  setPage(next);
                  setLimit(size);
                }}
              />
            </>
          )}
        </TabsContent>
      </Tabs>
    </section>
  );
}
