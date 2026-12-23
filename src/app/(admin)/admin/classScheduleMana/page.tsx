import type { Metadata } from "next";
import { ScheduleTabs } from "@/features/shared/components/admin-tabs";
export const metadata: Metadata = { title: "Lịch và ca học" };
export default function Page() {
  return <ScheduleTabs />;
}
