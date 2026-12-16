import { BlogArticle } from "@/features/blogs/components/blog-article";
import { getPublicBlog } from "@/features/blogs/services/public-blog.service";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  try {
    const blog = await getPublicBlog((await params).id);
    return {
      title: blog.title,
      openGraph: { title: blog.title, images: blog.images?.slice(0, 1) },
    };
  } catch {
    return { title: "B?i vi?t" };
  }
}
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <BlogArticle id={(await params).id} />;
}
