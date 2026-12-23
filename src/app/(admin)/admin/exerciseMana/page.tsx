import type { Metadata } from "next";
import { ExercisesAdminView } from "@/features/exercises/components/exercises-admin-view";
export const metadata: Metadata = { title: "Bài tập" };
export default function Page() {
  return <ExercisesAdminView />;
}
