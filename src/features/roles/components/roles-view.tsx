"use client";

import { useEffect, useMemo, useState } from "react";
import type { z } from "zod";
import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { EntityForm } from "@/components/common/entity-form";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/common/states";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useConfirm } from "@/components/common/confirm-dialog";
import { ADMIN_ROLE_ID, STUDENT_ROLE_ID } from "@/config/roles";
import { errorMessage } from "@/lib/api-error";
import { loadEveryPage } from "@/lib/pagination";
import { idOf, type Role } from "@/types/domain";
import { useOperation } from "@/features/shared/queries/use-resource-query";
import permissionsService from "@/features/permissions/services/permission.service";
import { roleSchema } from "../schemas/roles.schema";
import roleService from "../services/role.service";

const roleFields = [
  { name: "name", label: "Tên vai trò", required: true },
  {
    name: "description",
    label: "Mô tả",
    kind: "textarea" as const,
    required: true,
  },
  {
    name: "isActive",
    label: "Trạng thái",
    kind: "select" as const,
    options: [
      { value: "true", label: "Hoạt động" },
      { value: "false", label: "Ngừng hoạt động" },
    ],
  },
];
const sorted = (values: string[]) => [...new Set(values)].sort();

export function RolesView({
  onDirtyChange,
}: {
  onDirtyChange?: (dirty: boolean) => void;
}) {
  const [selectedId, setSelectedId] = useState("");
  const [roleSearch, setRoleSearch] = useState("");
  const [permissionSearch, setPermissionSearch] = useState("");
  const [draft, setDraft] = useState<string[] | null>(null);
  const [formRole, setFormRole] = useState<Role | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [checking, setChecking] = useState(false);
  const confirm = useConfirm();
  const rolesQuery = useQuery({
    queryKey: ["admin", "roles-matrix"],
    queryFn: async () => (await roleService.getRoles()).data.data,
  });
  const permissionsQuery = useQuery({
    queryKey: ["admin", "permissions-matrix"],
    queryFn: () =>
      loadEveryPage(
        async (params) =>
          (await permissionsService.getPermissions(params)).data.data
            .permissions,
      ),
  });
  const roles = rolesQuery.data ?? [];
  const selected = roles.find((role) => role._id === selectedId) ?? roles[0];
  const saved = sorted((selected?.permissions ?? []).map(idOf).filter(Boolean));
  const selectedPermissions = draft ?? saved;
  const dirty =
    draft !== null && JSON.stringify(sorted(draft)) !== JSON.stringify(saved);
  const pending = useOperation(
    async (values: { role: Role; ids: string[] }) =>
      roleService.updateRole(values.role._id, {
        name: values.role.name,
        description: values.role.description,
        permissions: values.ids,
        ...(values.role.isActive === undefined
          ? {}
          : {
              isActive:
                values.role.isActive === false ||
                values.role.isActive === "false"
                  ? "false"
                  : "true",
            }),
      }),
    "Đã lưu phân quyền",
  );
  const create = useOperation(roleService.createRole, "Đã tạo vai trò");
  const update = useOperation(
    async (values: {
      id: string;
      data: Parameters<typeof roleService.createRole>[0];
    }) => roleService.updateRole(values.id, values.data),
    "Đã cập nhật vai trò",
  );
  const remove = useOperation(roleService.deleteRole, "Đã xóa vai trò");

  useEffect(() => {
    onDirtyChange?.(dirty);
    return () => onDirtyChange?.(false);
  }, [dirty, onDirtyChange]);
  useEffect(() => {
    if (!dirty) return;
    const beforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    const click = (event: MouseEvent) => {
      const link = (event.target as Element).closest("a[href]");
      if (
        link &&
        !window.confirm(
          "Bạn có thay đổi phân quyền chưa lưu. Rời trang và bỏ thay đổi?",
        )
      ) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", beforeUnload);
    document.addEventListener("click", click, true);
    return () => {
      window.removeEventListener("beforeunload", beforeUnload);
      document.removeEventListener("click", click, true);
    };
  }, [dirty]);

  const forStudents = selected?._id === STUDENT_ROLE_ID;
  const savedKey = saved.join();
  const permissions = useMemo(
    () =>
      // Backend không cho cấp quyền quản trị cho học sinh. Quyền lỡ cấp từ trước vẫn hiện để bỏ tick
      (permissionsQuery.data ?? []).filter(
        (permission) =>
          !forStudents ||
          !permission.apiPath.includes("/admin/") ||
          savedKey.includes(permission._id),
      ),
    [permissionsQuery.data, forStudents, savedKey],
  );
  const groups = useMemo(() => {
    const result = new Map<string, typeof permissions>();
    for (const permission of permissions) {
      const groupName = permission.module?.trim() || "Khác";
      result.set(groupName, [...(result.get(groupName) ?? []), permission]);
    }
    return Array.from(result.entries()).sort(([a], [b]) =>
      a.localeCompare(b, "vi"),
    );
  }, [permissions]);
  const missing = selectedPermissions.filter(
    (id) => !permissions.some((permission) => permission._id === id),
  );
  const filteredRoles = roles.filter((role) =>
    `${role.name} ${role.description}`
      .toLocaleLowerCase("vi")
      .includes(roleSearch.toLocaleLowerCase("vi")),
  );
  const search = permissionSearch.trim().toLocaleLowerCase("vi");
  const visibleGroups = groups
    .map(
      ([groupName, items]) =>
        [
          groupName,
          items,
          items.filter((item) =>
            `${groupName} ${item.name} ${item.method} ${item.apiPath}`
              .toLocaleLowerCase("vi")
              .includes(search),
          ),
        ] as const,
    )
    .filter(([, , items]) => items.length);
  const loading = rolesQuery.isPending || permissionsQuery.isPending;
  const busy =
    checking ||
    pending.isPending ||
    create.isPending ||
    update.isPending ||
    remove.isPending;

  function toggle(ids: string[], checked: boolean) {
    const values = new Set(selectedPermissions);
    ids.forEach((id) => (checked ? values.add(id) : values.delete(id)));
    setDraft([...values]);
  }
  async function selectRole(id: string) {
    if (id === selected?._id) return;
    if (
      dirty &&
      !(await confirm(
        "Bỏ thay đổi phân quyền chưa lưu?",
        "Các quyền vừa chọn sẽ không được lưu.",
      ))
    )
      return;
    setDraft(null);
    setSelectedId(id);
  }
  async function save() {
    if (!selected || !dirty || busy) return;
    setChecking(true);
    try {
      const latest = (await roleService.getRoles()).data.data.find(
        (role) => role._id === selected._id,
      );
      if (
        !latest ||
        JSON.stringify(
          sorted((latest.permissions ?? []).map(idOf).filter(Boolean)),
        ) !== JSON.stringify(saved) ||
        latest.name !== selected.name ||
        latest.description !== selected.description ||
        latest.isActive !== selected.isActive
      ) {
        throw new Error("Vai trò đã thay đổi. Vui lòng tải lại trước khi lưu.");
      }
    } catch (error) {
      toast.error(errorMessage(error));
      setChecking(false);
      return;
    }
    try {
      await pending.mutateAsync({
        role: selected,
        ids: sorted(selectedPermissions),
      });
      setDraft(null);
    } catch {
      /* The mutation reports the error. */
    } finally {
      setChecking(false);
    }
  }

  return (
    <section className="space-y-5">
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(240px,1fr)_minmax(0,2fr)]">
        <aside className="role-sidebar border-2 bg-card p-4 shadow-paper-pink">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-extrabold">Danh sách vai trò</h2>
            <span className="text-xs">{filteredRoles.length} vai trò</span>
          </div>
          <Input
            className="mt-3 bg-white text-sm"
            aria-label="Tìm vai trò"
            placeholder="Tìm vai trò…"
            value={roleSearch}
            onChange={(event) => setRoleSearch(event.target.value)}
          />
          {rolesQuery.isPending ? (
            <LoadingState label="Đang tải vai trò…" />
          ) : rolesQuery.error ? (
            <ErrorState
              message={errorMessage(rolesQuery.error)}
              retry={() => void rolesQuery.refetch()}
            />
          ) : filteredRoles.length ? (
            <div className="mt-3 grid max-h-[55vh] gap-2 overflow-y-auto">
              {filteredRoles.map((role) => (
                <div
                  key={role._id}
                  className={`role-card border-2 p-3 ${selected?._id === role._id ? "role-card-selected" : "bg-card"}`}
                >
                  <button
                    type="button"
                    className="w-full text-left"
                    disabled={busy}
                    aria-pressed={selected?._id === role._id}
                    onClick={() => void selectRole(role._id)}
                  >
                    <span className="block font-bold">{role.name}</span>
                    <span className="block break-words text-xs text-muted-foreground">
                      {role.description}
                    </span>
                    <span className="text-xs">
                      {role.permissions?.length ?? 0} quyền
                    </span>
                  </button>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={busy || dirty}
                      onClick={() => {
                        setFormRole(role);
                        setFormOpen(true);
                      }}
                    >
                      Sửa
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={busy || dirty}
                      loading={
                        remove.isPending && remove.variables === role._id
                      }
                      onClick={async () => {
                        if (
                          await confirm(
                            `Xóa vai trò ${role.name}?`,
                            "Vai trò sẽ được xóa khỏi danh sách.",
                          )
                        ) {
                          try {
                            await remove.mutateAsync(role._id);
                            setSelectedId("");
                            setDraft(null);
                          } catch {}
                        }
                      }}
                    >
                      Xóa
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              variant={roleSearch ? "search" : "empty"}
              message={
                roleSearch
                  ? "Không tìm thấy vai trò phù hợp"
                  : "Chưa có vai trò"
              }
            />
          )}
          <Button
            className="mt-4 w-full"
            disabled={busy || dirty}
            onClick={() => {
              setFormRole(null);
              setFormOpen(true);
            }}
          >
            <Plus aria-hidden="true" /> Thêm vai trò
          </Button>
        </aside>
        <div className="min-w-0 space-y-4">
          {loading ? (
            <LoadingState framed label="Đang tải phân quyền…" />
          ) : rolesQuery.error ? (
            <ErrorState
              framed
              message={errorMessage(rolesQuery.error)}
              retry={() => void rolesQuery.refetch()}
            />
          ) : permissionsQuery.error ? (
            <ErrorState
              framed
              message={errorMessage(permissionsQuery.error)}
              retry={() => void permissionsQuery.refetch()}
            />
          ) : !selected ? (
            <EmptyState
              framed
              message="Chọn hoặc tạo vai trò để cấu hình quyền"
            />
          ) : (
            <>
              <div className="role-summary border-2 bg-card p-4 shadow-paper-yellow">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-extrabold">{selected.name}</h2>
                    <p className="text-sm text-muted-foreground">
                      {selected.description}
                    </p>
                    <p className="mt-1 text-sm font-bold">
                      Đã chọn {selectedPermissions.length} quyền
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={busy || !permissions.length}
                      onClick={() =>
                        toggle(
                          permissions.map((p) => p._id),
                          true,
                        )
                      }
                    >
                      Chọn tất cả
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={busy || !permissions.length}
                      onClick={() =>
                        toggle(
                          permissions.map((p) => p._id),
                          false,
                        )
                      }
                    >
                      Bỏ tất cả
                    </Button>
                    <Button
                      size="sm"
                      disabled={!dirty || busy}
                      loading={checking || pending.isPending}
                      onClick={() => void save()}
                    >
                      Lưu phân quyền
                    </Button>
                  </div>
                </div>
                {selected._id === ADMIN_ROLE_ID && (
                  <p className="mt-3 border-2 bg-yellow/30 p-3 text-sm">
                    Vai trò admin được hệ thống cho phép truy cập không phụ
                    thuộc danh sách quyền bên dưới.
                  </p>
                )}
                {missing.length > 0 && (
                  <p
                    role="status"
                    className="mt-3 border-2 bg-yellow/30 p-3 text-sm"
                  >
                    Có {missing.length} quyền đã gán không còn trong danh mục.
                    Các quyền này sẽ được giữ khi lưu.
                  </p>
                )}
                <Input
                  className="mt-4 max-w-md bg-white text-sm"
                  aria-label="Tìm quyền"
                  placeholder="Tìm tên quyền, module, phương thức hoặc API…"
                  value={permissionSearch}
                  onChange={(event) => setPermissionSearch(event.target.value)}
                />
              </div>
              {!permissions.length ? (
                <EmptyState framed message="Chưa có quyền trong danh mục" />
              ) : !visibleGroups.length ? (
                <EmptyState
                  framed
                  variant="search"
                  message="Không tìm thấy quyền phù hợp"
                />
              ) : (
                visibleGroups.map(([groupName, all, visible]) => {
                  const count = all.filter((item) =>
                    selectedPermissions.includes(item._id),
                  ).length;
                  return (
                    <div
                      key={groupName}
                      className="border-2 bg-card shadow-paper-mint"
                    >
                      <div className="flex items-center justify-between gap-3 border-b-2 bg-muted p-4">
                        <label className="flex items-center gap-3 font-bold">
                          <Checkbox
                            checked={
                              count === all.length
                                ? true
                                : count
                                  ? "indeterminate"
                                  : false
                            }
                            disabled={busy}
                            onCheckedChange={(checked) =>
                              toggle(
                                all.map((p) => p._id),
                                checked === true,
                              )
                            }
                            aria-label={`Chọn tất cả quyền ${groupName}`}
                          />
                          {groupName}
                        </label>
                        <span className="text-xs">
                          {count}/{all.length} quyền
                        </span>
                      </div>
                      <div className="grid gap-3 p-4 md:grid-cols-2">
                        {visible.map((permission) => (
                          <label
                            key={permission._id}
                            className="flex min-w-0 items-start gap-3 border-2 p-3"
                          >
                            <Checkbox
                              checked={selectedPermissions.includes(
                                permission._id,
                              )}
                              disabled={busy}
                              onCheckedChange={(checked) =>
                                toggle([permission._id], checked === true)
                              }
                            />
                            <span className="min-w-0">
                              <span className="block font-semibold">
                                {permission.name}
                              </span>
                              <span className="block break-all text-xs text-muted-foreground">
                                {permission.method} {permission.apiPath}
                              </span>
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  );
                })
              )}
            </>
          )}
        </div>
      </div>
      <Dialog
        open={formOpen}
        onOpenChange={(open) => {
          if (!create.isPending && !update.isPending) setFormOpen(open);
        }}
      >
        <DialogContent className="admin-dialog max-h-[90dvh] overflow-auto">
          <DialogHeader>
            <DialogTitle>
              {formRole ? "Sửa vai trò" : "Thêm vai trò"}
            </DialogTitle>
            <DialogDescription>
              Nhập thông tin vai trò. Quyền được cấu hình tại danh sách phân
              quyền.
            </DialogDescription>
          </DialogHeader>
          <EntityForm<z.infer<typeof roleSchema>>
            key={formRole?._id ?? "new"}
            schema={roleSchema}
            fields={
              formRole && formRole.isActive === undefined
                ? roleFields.slice(0, 2)
                : roleFields
            }
            initial={{
              name: formRole?.name ?? "",
              description: formRole?.description ?? "",
              isActive:
                formRole?.isActive === false || formRole?.isActive === "false"
                  ? "false"
                  : "true",
              permissions: (formRole?.permissions ?? [])
                .map(idOf)
                .filter(Boolean),
            }}
            pending={create.isPending || update.isPending}
            onSubmit={async (values) => {
              try {
                if (formRole) {
                  const data =
                    formRole.isActive === undefined
                      ? {
                          name: values.name,
                          description: values.description,
                          permissions: values.permissions,
                        }
                      : values;
                  await update.mutateAsync({ id: formRole._id, data });
                } else {
                  const response = await create.mutateAsync(values);
                  const role = (
                    response as Awaited<
                      ReturnType<typeof roleService.createRole>
                    >
                  ).data.data;
                  setSelectedId(role._id);
                }
                setFormOpen(false);
              } catch {}
            }}
          />
        </DialogContent>
      </Dialog>
    </section>
  );
}
