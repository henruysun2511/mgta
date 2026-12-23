import type { Metadata } from "next";
import { PermissionsTabs } from "@/features/shared/components/admin-tabs";
export const metadata: Metadata = { title: "Vai trò và quyền" };
export default function Page() {
  return <PermissionsTabs />;
}
