import type { Metadata } from "next";
import { ExerciseAdminDetail } from "@/features/exercises/components/exercises-admin-view";
export const metadata: Metadata = { title: "Chi tiết bài tập" };
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <ExerciseAdminDetail id={(await params).id.replace(/^:/, "")} />;
}
