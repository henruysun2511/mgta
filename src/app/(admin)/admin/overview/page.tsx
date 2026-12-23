import type { Metadata } from "next";
import { OverviewView } from "@/features/settings/components/overview-view";
export const metadata: Metadata = { title: "Tổng quan" };
export default function Page() {
  return <OverviewView />;
}
