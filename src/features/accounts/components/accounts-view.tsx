"use client";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { idOf, refLabel, type Account } from "@/types/domain";
import {
  accountSchema,
  roleChangeSchema,
  adminPasswordSchema,
} from "@/features/accounts/schemas/accounts.schema";
import { classChangeSchema } from "@/features/students/schemas/students.schema";
import {
  ResourceView,
  type ResourceDefinition,
} from "@/features/shared/components/resource-view";
import { usePermissions } from "@/features/auth/queries/use-permissions";
import { STUDENT_ROLE_ID } from "@/config/roles";
import { useLookup } from "@/features/shared/queries/use-lookups";
import { useOperation } from "@/features/shared/queries/use-resource-query";
import { EntityForm } from "@/components/common/entity-form";
import { useConfirm } from "@/components/common/confirm-dialog";
import { ErrorState, LoadingState } from "@/components/common/states";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { errorMessage } from "@/lib/api-error";
import { loadEveryPage } from "@/lib/pagination";
import students from "@/features/students/services/student.service";
import service from "../services/account.service";
type Selection = {
  kind: "detail" | "role" | "password" | "class" | "edit";
  row: Account;
};
const editSchema = z.object({
  username: z.string().min(1),
  email: z.string().email(),
  roleId: z.string().min(1),
});
export function AccountsView() {
  const { can, admin } = usePermissions();
  const roles = useLookup("roles");
  // Nhân viên chỉ quản lý được tài khoản học sinh
  const roleOptions = admin
    ? (roles.data ?? [])
    : [{ value: STUDENT_ROLE_ID, label: "Học sinh" }];
  const classes = useLookup("classes");
  const [selection, setSelection] = useState<Selection | null>(null);
  const confirm = useConfirm();
  const studentList = useQuery({
    queryKey: ["lookup", "full-students"],
    queryFn: () =>
      loadEveryPage(
        async (params) =>
          (await students.getStudents(params)).data.data.students,
      ),
    enabled: can("GET admin/student/students"),
  });
  const detail = useQuery({
    queryKey: ["admin", "account-detail", selection?.row._id],
    queryFn: async () =>
      (await service.getAccountDetail(selection!.row._id)).data.data.account,
    enabled: selection?.kind === "detail",
  });
  const status = useOperation(
    ({ id, active }: { id: string; active: boolean }) =>
      service.updateAccountStatus(id, {
        status: active ? "active" : "inactive",
      }),
  );
  const roleChange = useOperation(
    ({
      id,
      username,
      roleId,
    }: {
      id: string;
      username: string;
      roleId: string;
    }) => service.updateAccount(id, { username, roleId }),
  );
  const password = useOperation(
    ({ id, newPassword }: { id: string; newPassword: string }) =>
      service.changeAccountPassword(id, { newPassword }),
  );
  const classChange = useOperation(
    ({
      id,
      classId,
      assigned,
    }: {
      id: string;
      classId: string;
      assigned: boolean;
    }) =>
      assigned
        ? students.changeStudentClass(id, { classId })
        : students.addStudentToClass(id, { classId }),
  );
  const edit = useOperation(
    ({ id, values }: { id: string; values: z.infer<typeof editSchema> }) =>
      service.updateAccount(id, values),
  );
  const selectedStudent = studentList.data?.find(
    (student) => idOf(student.accountId) === selection?.row._id,
  );
  const definition: ResourceDefinition<
    Account,
    z.infer<typeof accountSchema>
  > = {
    key: "accounts",
    api: "admin/account",
    title: "Tài khoản",
    description:
      "Quản lý tài khoản học sinh, vai trò và trạng thái truy cập hệ thống.",
    schema: accountSchema,
    fields: [
      { name: "username", label: "Tên đăng nhập", required: true },
      { name: "email", label: "Email", kind: "email", required: true },
      { name: "password", label: "Mật khẩu", kind: "password", required: true },
      {
        name: "roleId",
        label: "Vai trò",
        kind: "select",
        options: roleOptions,
        required: true,
      },
    ],
    columns: [
      { key: "username", title: "Tài khoản", render: (row) => row.username },
      {
        key: "name",
        title: "Học sinh",
        render: (row) =>
          studentList.data?.find(
            (student) => idOf(student.accountId) === row._id,
          )?.name || "—",
      },
      { key: "role", title: "Vai trò", render: (row) => refLabel(row.roleId) },
      {
        key: "status",
        title: "Trạng thái",
        render: (row) =>
          row.status === "active" ? "Đã kích hoạt" : "Chưa kích hoạt",
      },
    ],
    load: async (params) => (await service.getAccounts(params)).data.data,
    initial: () => ({ username: "", email: "", password: "", roleId: "" }),
    create: service.createAccount,
    remove: service.deleteAccount,
    locked: (row) => !admin && idOf(row.roleId) !== STUDENT_ROLE_ID,
    filters: [
      { name: "username", label: "Tên đăng nhập" },
      {
        name: "status",
        label: "Trạng thái",
        kind: "select",
        options: [
          { value: "active", label: "Đã kích hoạt" },
          { value: "inactive", label: "Chưa kích hoạt" },
        ],
      },
    ],
  };
  return (
    <>
      <ResourceView
        definition={definition}
        actions={[
          ...(["detail", "edit", "role", "password", "class"] as const).map(
            (kind) => ({
              label: {
                detail: "Chi tiết",
                edit: "Sửa thông tin",
                role: "Đổi vai trò",
                password: "Đổi mật khẩu",
                class: "Phân/chuyển lớp",
              }[kind],
              needs: {
                detail: ["GET admin/account/account-detail/:id"],
                edit: ["PATCH admin/account/:id"],
                // Chỉ admin xem được danh sách vai trò
                role: ["GET admin/role/roles"],
                password: ["PATCH admin/account/change-password/:id"],
                class: [
                  "GET admin/student/students",
                  "PATCH admin/student/:id",
                  "PATCH admin/student/add-class/:id",
                ],
              }[kind],
              run: (row: Account) => setSelection({ kind, row }),
            }),
          ),
          {
            label: "Đổi trạng thái",
            needs: ["PATCH admin/account/change-status/:id"],
            run: async (row) => {
              if (
                await confirm(
                  row.status === "active"
                    ? "Vô hiệu hóa tài khoản?"
                    : "Kích hoạt tài khoản?",
                )
              )
                await status
                  .mutateAsync({ id: row._id, active: row.status !== "active" })
                  .catch(() => {});
            },
          },
        ]}
      />
      <Dialog
        open={Boolean(selection)}
        onOpenChange={(open) => {
          if (!open) setSelection(null);
        }}
      >
        <DialogContent className="admin-dialog max-h-[90dvh] overflow-auto">
          <DialogHeader>
            <DialogTitle>{selection?.row.username}</DialogTitle>
            <DialogDescription>Cập nhật thông tin tài khoản.</DialogDescription>
          </DialogHeader>
          {selection?.kind === "detail" &&
            (detail.isPending ? (
              <LoadingState />
            ) : detail.error ? (
              <ErrorState
                message={errorMessage(detail.error)}
                retry={() => void detail.refetch()}
              />
            ) : (
              <dl className="grid grid-cols-2 gap-3">
                <dt>Tên đăng nhập</dt>
                <dd>{detail.data?.username}</dd>
                <dt>Email</dt>
                <dd>{detail.data?.email || "—"}</dd>
                <dt>Vai trò</dt>
                <dd>{refLabel(detail.data?.roleId)}</dd>
                <dt>Học sinh</dt>
                <dd>{selectedStudent?.name || "—"}</dd>
                <dt>Lớp</dt>
                <dd>{refLabel(selectedStudent?.classId)}</dd>
                <dt>Phụ huynh</dt>
                <dd>{selectedStudent?.parentName || "—"}</dd>
                <dt>SĐT phụ huynh</dt>
                <dd>{selectedStudent?.parentPhone || "—"}</dd>
              </dl>
            ))}
          {selection?.kind === "role" && (
            <EntityForm
              schema={roleChangeSchema}
              initial={{ roleId: idOf(selection.row.roleId) }}
              fields={[
                {
                  name: "roleId",
                  label: "Vai trò",
                  kind: "select",
                  options: roleOptions,
                  required: true,
                },
              ]}
              onSubmit={async (values) => {
                try {
                  await roleChange.mutateAsync({
                    id: selection.row._id,
                    username: selection.row.username,
                    roleId: values.roleId,
                  });
                  setSelection(null);
                } catch {}
              }}
            />
          )}
          {selection?.kind === "password" && (
            <EntityForm
              schema={adminPasswordSchema}
              initial={{ newPassword: "" }}
              fields={[
                {
                  name: "newPassword",
                  label: "Mật khẩu mới",
                  kind: "password",
                  required: true,
                },
              ]}
              onSubmit={async (values) => {
                try {
                  await password.mutateAsync({
                    id: selection.row._id,
                    ...values,
                  });
                  setSelection(null);
                } catch {}
              }}
            />
          )}
          {selection?.kind === "class" &&
            (studentList.isPending ? (
              <LoadingState />
            ) : selectedStudent ? (
              <EntityForm
                schema={classChangeSchema}
                initial={{ classId: idOf(selectedStudent.classId) }}
                fields={[
                  {
                    name: "classId",
                    label: "Lớp học",
                    kind: "select",
                    options: classes.data ?? [],
                    required: true,
                  },
                ]}
                onSubmit={async (values) => {
                  try {
                    await classChange.mutateAsync({
                      id: selectedStudent._id,
                      classId: values.classId,
                      assigned: Boolean(idOf(selectedStudent.classId)),
                    });
                    setSelection(null);
                  } catch {}
                }}
              />
            ) : (
              <ErrorState
                message={
                  studentList.error
                    ? errorMessage(studentList.error)
                    : "Tài khoản này chưa có hồ sơ học sinh"
                }
              />
            ))}
          {selection?.kind === "edit" && (
            <EntityForm
              schema={editSchema}
              initial={{
                username: selection.row.username,
                email: selection.row.email ?? "",
                roleId: idOf(selection.row.roleId),
              }}
              fields={[
                { name: "username", label: "Tên đăng nhập", required: true },
                {
                  name: "email",
                  label: "Email",
                  kind: "email",
                  required: true,
                },
                {
                  name: "roleId",
                  label: "Vai trò",
                  kind: "select",
                  options: roleOptions,
                  required: true,
                },
              ]}
              onSubmit={async (values) => {
                try {
                  await edit.mutateAsync({ id: selection.row._id, values });
                  setSelection(null);
                } catch {}
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
