"use client";
import type { ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePermissions } from "@/features/auth/queries/use-permissions";
/** Chỉ hiện các tab mà người dùng có quyền xem */
export function PermissionTabs({
  tabs,
}: {
  tabs: { value: string; label: string; needs: string; content: ReactNode }[];
}) {
  const { can } = usePermissions();
  const allowed = tabs.filter((tab) => can(tab.needs));
  return (
    <Tabs defaultValue={allowed[0]?.value}>
      <TabsList>
        {allowed.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {allowed.map((tab) => (
        <TabsContent key={tab.value} value={tab.value}>
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
