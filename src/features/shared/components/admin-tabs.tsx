"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RolesView } from "@/features/roles/components/roles-view";
import { PermissionsView } from "@/features/permissions/components/permissions-view";
import { SessionsView } from "@/features/class-sessions/components/sessions-view";
import { SchedulesView } from "@/features/class-schedules/components/schedules-view";
import { useState } from "react";
import { AdminPageHeader } from "@/components/common/admin-page-header";
export function PermissionsTabs() {
  const [tab, setTab] = useState("roles");
  const [dirty, setDirty] = useState(false);
  return (
    <section className="space-y-5">
      <AdminPageHeader
        title={tab === "roles" ? "Vai trò và phân quyền" : "Quyền truy cập"}
        description={
          tab === "roles"
            ? "Chọn vai trò và quản lý quyền truy cập theo module."
            : "Quản lý danh mục quyền truy cập của hệ thống."
        }
        eyebrow="QUẢN TRỊ · BẢO MẬT"
      />
      <Tabs
        value={tab}
        onValueChange={(next) => {
          if (
            dirty &&
            !window.confirm(
              "Bạn có thay đổi phân quyền chưa lưu. Chuyển tab và bỏ thay đổi?",
            )
          )
            return;
          setDirty(false);
          setTab(next);
        }}
      >
        <TabsList>
          <TabsTrigger value="roles">Vai trò</TabsTrigger>
          <TabsTrigger value="permissions">Quyền truy cập</TabsTrigger>
        </TabsList>
        <TabsContent value="roles">
          <RolesView onDirtyChange={setDirty} />
        </TabsContent>
        <TabsContent value="permissions">
          <PermissionsView />
        </TabsContent>
      </Tabs>
    </section>
  );
}
export function ScheduleTabs() {
  return (
    <Tabs defaultValue="schedules">
      <TabsList>
        <TabsTrigger value="schedules">Lịch học</TabsTrigger>
        <TabsTrigger value="sessions">Ca học</TabsTrigger>
      </TabsList>
      <TabsContent value="schedules">
        <SchedulesView />
      </TabsContent>
      <TabsContent value="sessions">
        <SessionsView />
      </TabsContent>
    </Tabs>
  );
}
