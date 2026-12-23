import type { Metadata } from "next";
import { RecycleView } from "@/features/recycle-bin/components/recycle-view";
export const metadata: Metadata = { title: "Thùng rác" };
export default function Page() {
  return <RecycleView />;
}
