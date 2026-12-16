import { BlogList } from "@/features/blogs/components/blog-list";
export const metadata = { title: "Blog học tập" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  return <BlogList params={params} />;
}
