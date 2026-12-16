import { ExerciseAdminDetail } from "@/features/exercises/components/exercises-admin-view";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <ExerciseAdminDetail id={(await params).id.replace(/^:/, "")} />;
}
