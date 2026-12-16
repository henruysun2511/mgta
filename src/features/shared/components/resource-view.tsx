"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { DefaultValues, FieldValues } from "react-hook-form";
import type { z } from "zod";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { Entity, ListParams, Page } from "@/types/domain";
import { DataTable, type Column } from "@/components/common/data-table";
import { EntityForm, type Field } from "@/components/common/entity-form";
import { Pager } from "@/components/common/pagination";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/common/states";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useConfirm } from "@/components/common/confirm-dialog";
import { errorMessage } from "@/lib/api-error";
import { useOperation, useResourceQuery } from "../queries/use-resource-query";
export interface RowAction<T> {
  label: string;
  href?: (row: T) => string;
  run?: (row: T) => void | Promise<void>;
}
export interface ResourceDefinition<T extends Entity, V extends FieldValues> {
  key: string;
  title: string;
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
}
export function ResourceView<T extends Entity, V extends FieldValues>({
  definition: resource,
  actions = [],
  children,
}: {
  definition: ResourceDefinition<T, V>;
  actions?: RowAction<T>[];
  children?: ReactNode;
}) {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<ListParams>({});
  const [editing, setEditing] = useState<T | null>(null);
  const [open, setOpen] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const confirm = useConfirm();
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
  async function edit(row: T) {
    setLoadingDetail(true);
    try {
      setEditing(resource.detail ? await resource.detail(row) : row);
      setOpen(true);
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setLoadingDetail(false);
    }
  }
  const columns: Column<T>[] = [
    ...resource.columns,
    {
      key: "actions",
      title: "Thao tác",
      render: (row) => (
        <div className="flex flex-wrap items-center gap-2">
          {resource.update && (
            <Button
              aria-label="Chỉnh sửa"
              variant="outline"
              size="sm"
              disabled={loadingDetail}
              onClick={() => void edit(row)}
            >
              <Pencil className="size-4" />
              Sửa
            </Button>
          )}
          {actions.map((action) =>
            action.href ? (
              <Button key={action.label} variant="outline" size="sm" asChild>
                <Link href={action.href(row)}>{action.label}</Link>
              </Button>
            ) : (
              <Button
                key={action.label}
                variant="outline"
                size="sm"
                onClick={() => void action.run?.(row)}
              >
                {action.label}
              </Button>
            ),
          )}
          {resource.remove && (
            <Button
              aria-label="Xóa"
              variant="outline"
              size="sm"
              disabled={deletion.isPending}
              onClick={async () => {
                if (
                  await confirm(
                    "Xác nhận xóa?",
                    "Thao tác sẽ cập nhật dữ liệu trên máy chủ.",
                  )
                ) {
                  await deletion.mutateAsync(row._id).catch(() => {});
                  if (query.data?.items.length === 1 && page > 1)
                    setPage(page - 1);
                }
              }}
            >
              <Trash2 className="size-4" />
              Xóa
            </Button>
          )}
        </div>
      ),
    },
  ];
  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">{resource.title}</h1>
        {resource.create && (
          <Button
            onClick={() => {
              setEditing(null);
              setOpen(true);
            }}
          >
            <Plus className="size-4" />
            Thêm mới
          </Button>
        )}
      </div>
      {resource.filters?.length ? (
        <div className="flex flex-wrap gap-3 rounded-xl border bg-card p-4">
          {resource.filters.map((field) => (
            <label
              key={field.name}
              className="min-w-40 flex-1 space-y-1 text-sm"
            >
              <span>{field.label}</span>
              {field.kind === "select" ? (
                <select
                  className="w-full rounded-md border bg-background p-2"
                  value={String(filters[field.name] ?? "")}
                  onChange={(event) => {
                    setFilters((previous) => ({
                      ...previous,
                      [field.name]: event.target.value || undefined,
                    }));
                    setPage(1);
                  }}
                >
                  <option value="">Tất cả</option>
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.kind || "text"}
                  className="w-full rounded-md border bg-background p-2"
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
            </label>
          ))}
          <Button
            variant="outline"
            onClick={() => {
              setFilters({});
              setPage(1);
            }}
          >
            Đặt lại
          </Button>
        </div>
      ) : null}
      {query.isPending ? (
        <LoadingState />
      ) : query.error ? (
        <ErrorState
          message={errorMessage(query.error)}
          retry={() => void query.refetch()}
        />
      ) : query.data ? (
        <>
          <DataTable
            rows={query.data.items}
            columns={columns}
            caption={resource.title}
          />
          <Pager
            page={page}
            limit={limit}
            pagination={query.data.pagination}
            onChange={(next, size) => {
              setPage(next);
              setLimit(size);
            }}
          />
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
        <DialogContent className="max-h-[90dvh] overflow-auto sm:max-w-3xl">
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
