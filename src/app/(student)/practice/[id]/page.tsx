import { PracticeView } from "@/features/exercises/components/practice-view";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <PracticeView id={(await params).id.replace(/^:/, "")} />;
}
