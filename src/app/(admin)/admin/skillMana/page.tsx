import type { Metadata } from "next";
import { SkillsView } from "@/features/skills/components/skills-view";
export const metadata: Metadata = { title: "Kỹ năng" };
export default function Page() {
  return <SkillsView />;
}
