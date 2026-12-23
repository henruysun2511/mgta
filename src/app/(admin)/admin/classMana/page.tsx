import type { Metadata } from "next";
import { ClassesView } from "@/features/classes/components/classes-view";
export const metadata: Metadata = { title: "Lớp học" };
export default function Page() {
  return <ClassesView />;
}
