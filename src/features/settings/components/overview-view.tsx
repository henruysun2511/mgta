"use client";
import Link from "next/link";
import type { z } from "zod";
import { useGetSetting } from "../queries/use-setting-query";
import service from "../services/setting.service";
import { settingSchema } from "@/features/settings/schemas/settings.schema";
import { useOperation } from "@/features/shared/queries/use-resource-query";
import { EntityForm } from "@/components/common/entity-form";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/common/states";
import { errorMessage } from "@/lib/api-error";
import { adminNavigation } from "@/config/navigation";
import { usePermissions } from "@/features/auth/queries/use-permissions";
import { AdminPageHeader } from "@/components/common/admin-page-header";
export function OverviewView() {
  const { can } = usePermissions();
  const query = useGetSetting();
  const save = useOperation((values: z.infer<typeof settingSchema>) =>
    service.updateSetting(values),
  );
  return (
    <section className="space-y-8">
      <AdminPageHeader
        title="Tổng quan"
        description="Theo dõi nhanh và truy cập các khu vực quản trị MGTA."
      />
      <div className="grid gap-3 sm:grid-cols-3">
        {adminNavigation
          .slice(1)
          .filter((item) => can(...item.permissions))
          .map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-2 bg-card p-5 font-semibold shadow-paper-mint hover:bg-secondary"
            >
              {item.label} →
            </Link>
          ))}
      </div>
      {can("PATCH admin/setting") && (
        <h2 className="text-xl font-bold">Cài đặt website</h2>
      )}
      {!can("PATCH admin/setting") ? null : query.isPending ? (
        <LoadingState />
      ) : query.error ? (
        <ErrorState
          message={errorMessage(query.error)}
          retry={() => void query.refetch()}
        />
      ) : query.data ? (
        <div className="max-w-2xl border-2 bg-card p-6 shadow-paper-pink">
          <EntityForm
            key={query.dataUpdatedAt}
            schema={settingSchema}
            fields={[
              { name: "webName", label: "Tên website", required: true },
              { name: "logo", label: "Logo", kind: "image", required: true },
              { name: "phone", label: "Số điện thoại" },
              { name: "hotline", label: "Hotline" },
              { name: "email", label: "Email" },
              { name: "fb", label: "Facebook" },
            ]}
            initial={{
              webName: query.data.webName,
              logo: query.data.logo,
              phone: query.data.phone ?? "",
              hotline: query.data.hotline ?? "",
              email: query.data.email ?? "",
              fb: query.data.fb ?? "",
            }}
            pending={save.isPending}
            onSubmit={async (values) => {
              await save.mutateAsync(values).catch(() => {});
            }}
          />
        </div>
      ) : (
        <EmptyState />
      )}
    </section>
  );
}
