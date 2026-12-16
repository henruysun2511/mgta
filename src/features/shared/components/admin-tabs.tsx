"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RolesView } from "@/features/roles/components/roles-view";
import { PermissionsView } from "@/features/permissions/components/permissions-view";
import { SessionsView } from "@/features/class-sessions/components/sessions-view";
import { SchedulesView } from "@/features/class-schedules/components/schedules-view";
export function PermissionsTabs() {
  return (
    <Tabs defaultValue="roles">
      <TabsList>
        <TabsTrigger value="roles">Vai trò</TabsTrigger>
        <TabsTrigger value="permissions">Quyền truy cập</TabsTrigger>
      </TabsList>
      <TabsContent value="roles">
        <RolesView />
      </TabsContent>
      <TabsContent value="permissions">
        <PermissionsView />
      </TabsContent>
    </Tabs>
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
