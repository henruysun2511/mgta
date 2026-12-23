"use client";
import { z } from "zod";
import type { Account, Blog } from "@/types/domain";
import {
  ResourceView,
  type ResourceDefinition,
} from "@/features/shared/components/resource-view";
import { useOperation } from "@/features/shared/queries/use-resource-query";
import { useConfirm } from "@/components/common/confirm-dialog";
import { displayDate } from "@/lib/date";
import accounts from "@/features/accounts/services/account.service";
import blogs from "@/features/blogs/services/blog.service";
import { PermissionTabs } from "@/features/shared/components/permission-tabs";
import { AdminPageHeader } from "@/components/common/admin-page-header";
const empty = z.object({});
export function RecycleView() {
  const confirm = useConfirm();
  const restoreAccount = useOperation(
    (id: string) => accounts.restoreAccount({ ids: [id] }),
    "Đã khôi phục tài khoản",
  );
  const restoreBlog = useOperation(
    (id: string) => blogs.restoreBlog({ ids: [id] }),
    "Đã khôi phục bài viết",
  );
  const accountDefinition: ResourceDefinition<
    Account,
    Record<string, never>
  > = {
    key: "deleted-accounts",
    api: "admin/account/delete",
    title: "Tài khoản đã xóa",
    description: "Tài khoản đã chuyển vào thùng rác.",
    schema: empty,
    fields: [],
    initial: () => ({}),
    columns: [
      { key: "name", title: "Tài khoản", render: (row) => row.username },
      {
        key: "date",
        title: "Ngày xóa",
        render: (row) => displayDate(row.deletedBy?.at(-1)?.deletedAt),
      },
    ],
    load: async (params) =>
      (await accounts.getDeletedAccounts(params)).data.data,
    remove: accounts.permanentDeleteAccount,
  };
  const blogDefinition: ResourceDefinition<Blog, Record<string, never>> = {
    key: "deleted-blogs",
    api: "admin/blog/delete",
    title: "Bài viết đã xóa",
    description: "Bài viết đã chuyển vào thùng rác.",
    schema: empty,
    fields: [],
    initial: () => ({}),
    columns: [
      { key: "title", title: "Bài viết", render: (row) => row.title },
      {
        key: "date",
        title: "Ngày xóa",
        render: (row) => displayDate(row.deletedBy?.at(-1)?.deletedAt),
      },
    ],
    load: async (params) =>
      (await blogs.getDeletedBlogs(params)).data.data.deletedBlogs,
    remove: blogs.permanentDeleteBlog,
  };
  return (
    <section className="space-y-5">
      <AdminPageHeader
        title="Thùng rác"
        description="Khôi phục hoặc xóa vĩnh viễn tài khoản và bài viết."
      />
      <PermissionTabs
        tabs={[
          {
            value: "accounts",
            label: "Tài khoản",
            needs: "GET admin/account/accounts-deleted",
            content: (
              <ResourceView
                definition={accountDefinition}
                headingLevel="h2"
                actions={[
                  {
                    label: "Khôi phục",
                    needs: ["PATCH admin/account/restore"],
                    run: async (row) => {
                      if (await confirm(`Khôi phục ${row.username}?`))
                        await restoreAccount
                          .mutateAsync(row._id)
                          .catch(() => {});
                    },
                  },
                ]}
              />
            ),
          },
          {
            value: "blogs",
            label: "Bài viết",
            needs: "GET admin/blog/deletedBlogs",
            content: (
              <ResourceView
                definition={blogDefinition}
                headingLevel="h2"
                actions={[
                  {
                    label: "Khôi phục",
                    needs: ["PATCH admin/blog/restore"],
                    run: async (row) => {
                      if (await confirm(`Khôi phục bài ${row.title}?`))
                        await restoreBlog.mutateAsync(row._id).catch(() => {});
                    },
                  },
                ]}
              />
            ),
          },
        ]}
      />
    </section>
  );
}
