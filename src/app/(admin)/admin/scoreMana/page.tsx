import type { Metadata } from "next";
import { ResultsAdminView } from "@/features/results/components/results-admin-view";
export const metadata: Metadata = { title: "Điểm số" };
export default function Page() {
  return <ResultsAdminView />;
}
