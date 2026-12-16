import { ResultDetail } from "@/features/results/components/result-detail";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <ResultDetail id={(await params).id.replace(/^:/, "")} />;
}
