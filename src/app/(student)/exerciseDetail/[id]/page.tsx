import { ExerciseDetail } from "@/features/exercises/components/exercise-detail";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <ExerciseDetail id={(await params).id.replace(/^:/, "")} />;
}
