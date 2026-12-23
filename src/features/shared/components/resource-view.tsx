"use client";
import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import type { DefaultValues, FieldValues } from "react-hook-form";
import type { z } from "zod";
import { Plus, Pencil, RotateCcw, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { Entity, ListParams, Page } from "@/types/domain";
import { DataTable, type Column } from "@/components/common/data-table";
import { AdminPageHeader } from "@/components/common/admin-page-header";
import { EntityForm, type Field } from "@/components/common/entity-form";
import { Pager } from "@/components/common/pagination";
import { EmptyState, ErrorState } from "@/components/common/states";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectDropdown } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useConfirm } from "@/components/common/confirm-dialog";
import { errorMessage } from "@/lib/api-error";
import { usePermissions } from "@/features/auth/queries/use-permissions";
import { useOperation, useResourceQuery } from "../queries/use-resource-query";
export interface RowAction<T> {
  label: string;
  href?: (row: T) => string;
  run?: (row: T) => void | Promise<void>;
  /** Phải có đủ các quyền này mới hiện nút */
  needs?: string[];
}
export interface ResourceDefinition<T extends Entity, V extends FieldValues> {
  key: string;
  /** Đường dẫn API, để biết ai được thêm (POST api), sửa (PATCH api/:id), xóa (DELETE api/:id) */
  api: string;
  title: string;
  description?: string;
  schema: z.ZodType<V, V>;
  fields: Field[];
  columns: Column<T>[];
  load: (params: ListParams) => Promise<Page<T>>;
  initial: (row?: T) => DefaultValues<V>;
  create?: (values: V) => Promise<unknown>;
  update?: (id: string, values: V) => Promise<unknown>;
  remove?: (id: string) => Promise<unknown>;
  detail?: (row: T) => Promise<T>;
  filters?: Field[];
  fixedParams?: ListParams;
  /** Dòng chỉ được xem, không thao tác được */
  locked?: (row: T) => boolean;
}
export function ResourceView<T extends Entity, V extends FieldValues>({
  definition: resource,
  actions = [],
  children,
  hideTitle = false,
  headingLevel = "h1",
}: {
  definition: ResourceDefinition<T, V>;
  actions?: RowAction<T>[];
  children?: ReactNode;
  hideTitle?: boolean;
  headingLevel?: "h1" | "h2";
}) {
  const [page, setPage] = useState(1);
  const filterId = useId();
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<ListParams>({});
  const [editing, setEditing] = useState<T | null>(null);
  const [open, setOpen] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const confirm = useConfirm();
  const { can } = usePermissions();
  const canUpdate = resource.update && can(`PATCH ${resource.api}/:id`);
  const canRemove = resource.remove && can(`DELETE ${resource.api}/:id`);
  const allowedActions = actions.filter(
    (action) => action.needs?.every((need) => can(need)) ?? true,
  );
  const query = useResourceQuery(
    resource.key,
    { ...filters, ...resource.fixedParams, page, limit },
    resource.load,
  );
  const mutation = useOperation(async (values: V) => {
    if (editing) {
      if (!resource.update) throw new Error("Không hỗ trợ cập nhật");
      return resource.update(editing._id, values);
    }
    if (!resource.create) throw new Error("Không hỗ trợ tạo mới");
    return resource.create(values);
  });
  const deletion = useOperation(
    async (id: string) => resource.remove?.(id),
    "Đã xóa bản ghi",
  );
  const createButton =
    resource.create && can(`POST ${resource.api}`) ? (
      <Button
        onClick={() => {
          setEditing(null);
          setOpen(true);
        }}
      >
        <Plus className="size-4" />
        Thêm mới
      </Button>
    ) : null;
  async function edit(row: T) {
    setActiveAction(`edit:${row._id}`);
    setLoadingDetail(true);
    try {
      setEditing(resource.detail ? await resource.detail(row) : row);
      setOpen(true);
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setLoadingDetail(false);
      setActiveAction(null);
    }
  }
  const actionColumn: Column<T> = {
    key: "actions",
    title: "Thao tác",
    render: (row) =>
      resource.locked?.(row) ? (
        "—"
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          {canUpdate && (
            <Button
              aria-label="Chỉnh sửa"
              variant="outline"
              size="sm"
              disabled={loadingDetail}
              loading={activeAction === `edit:${row._id}`}
              onClick={() => void edit(row)}
            >
              <Pencil className="size-4" />
              Sửa
            </Button>
          )}
          {allowedActions.map((action) =>
            action.href ? (
              <Button key={action.label} variant="outline" size="sm" asChild>
                <Link href={action.href(row)}>{action.label}</Link>
              </Button>
            ) : (
              <Button
                key={action.label}
                variant="outline"
                size="sm"
                loading={activeAction === `${action.label}:${row._id}`}
                disabled={Boolean(activeAction)}
                onClick={async () => {
                  setActiveAction(`${action.label}:${row._id}`);
                  try {
                    await action.run?.(row);
                  } finally {
                    setActiveAction(null);
                  }
                }}
              >
                {action.label}
              </Button>
            ),
          )}
          {canRemove && (
            <Button
              aria-label="Xóa"
              variant="outline"
              size="sm"
              disabled={deletion.isPending}
              loading={deletion.isPending && deletion.variables === row._id}
              onClick={async () => {
                if (
                  await confirm(
                    "Xác nhận xóa?",
                    "Thao tác sẽ cập nhật dữ liệu trên máy chủ.",
                  )
                ) {
                  try {
                    await deletion.mutateAsync(row._id);
                    if (query.data?.items.length === 1 && page > 1)
                      setPage(page - 1);
                  } catch {
                    /* The mutation reports the error. */
                  }
                }
              }}
            >
              <Trash2 className="size-4" />
              Xóa
            </Button>
          )}
        </div>
      ),
  };
  const columns =
    canUpdate || canRemove || allowedActions.length
      ? [...resource.columns, actionColumn]
      : resource.columns;
  return (
    <section className="space-y-5">
      {hideTitle ? (
        createButton && <div className="flex justify-end">{createButton}</div>
      ) : headingLevel === "h2" ? (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-extrabold">{resource.title}</h2>
          {createButton}
        </div>
      ) : (
        <AdminPageHeader
          title={resource.title}
          description={resource.description}
          action={createButton}
        />
      )}
      {resource.filters?.length ? (
        <div
          className="admin-filters flex flex-wrap"
          role="group"
          aria-label={`Bộ lọc ${resource.title}`}
        >
          {resource.filters.map((field) => (
            <div
              key={field.name}
              className="min-w-[155px] flex-1 space-y-1 text-xs"
            >
              <label
                htmlFor={`${filterId}-${field.name}`}
                className="block font-bold text-muted-foreground"
              >
                {field.label}
              </label>
              {field.kind === "select" ? (
                <SelectDropdown
                  id={`${filterId}-${field.name}`}
                  value={String(filters[field.name] ?? "")}
                  onValueChange={(value) => {
                    setFilters((previous) => ({
                      ...previous,
                      [field.name]: value || undefined,
                    }));
                    setPage(1);
                  }}
                  className="h-9 text-xs"
                  options={[
                    { value: "", label: "Tất cả" },
                    ...(field.options ?? []),
                  ]}
                />
              ) : (
                <Input
                  id={`${filterId}-${field.name}`}
                  type={field.kind || "text"}
                  className="h-9 bg-white px-2.5 text-xs"
                  value={String(filters[field.name] ?? "")}
                  onChange={(event) => {
                    setFilters((previous) => ({
                      ...previous,
                      [field.name]: event.target.value || undefined,
                    }));
                    setPage(1);
                  }}
                />
              )}
            </div>
          ))}
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              setFilters({});
              setPage(1);
            }}
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Đặt lại
          </Button>
        </div>
      ) : null}
      {query.error ? (
        <ErrorState
          message={errorMessage(query.error)}
          retry={() => void query.refetch()}
        />
      ) : query.data || query.isPending ? (
        <>
          <DataTable
            rows={query.data?.items ?? []}
            columns={columns}
            caption={resource.title}
            loading={query.isPending}
            emptyState={
              Object.values(filters).some(Boolean) ? (
                <div className="pb-5 text-center">
                  <EmptyState
                    variant="search"
                    message="Không tìm thấy dữ liệu phù hợp"
                  />
                  <Button
                    variant="outline"
                    onClick={() => {
                      setFilters({});
                      setPage(1);
                    }}
                  >
                    Xóa bộ lọc
                  </Button>
                </div>
              ) : undefined
            }
          />
          {query.data && (
            <Pager
              page={page}
              limit={limit}
              pagination={query.data.pagination}
              onChange={(next, size) => {
                setPage(next);
                setLimit(size);
              }}
            />
          )}
          {query.isFetching && !query.isPending && (
            <p role="status" className="text-sm text-muted-foreground">
              Đang cập nhật dữ liệu…
            </p>
          )}
        </>
      ) : (
        <EmptyState />
      )}
      {children}
      <Dialog
        open={open}
        onOpenChange={(value) => {
          if (!mutation.isPending) setOpen(value);
        }}
      >
        <DialogContent className="admin-dialog max-h-[90dvh] overflow-auto sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Cập nhật" : "Thêm mới"} · {resource.title}
            </DialogTitle>
            <DialogDescription>
              Nhập thông tin và lưu thay đổi.
            </DialogDescription>
          </DialogHeader>
          <EntityForm
            key={editing?._id ?? "create"}
            schema={resource.schema}
            fields={resource.fields}
            initial={resource.initial(editing ?? undefined)}
            pending={mutation.isPending}
            onSubmit={async (values) => {
              try {
                await mutation.mutateAsync(values);
                setOpen(false);
              } catch {
                /* mutation presents the server error and preserves the form */
              }
            }}
          />
        </DialogContent>
      </Dialog>
    </section>
  );
}
