import Link from "next/link";
import { notFound } from "next/navigation";
import { sanitizeContent } from "@/lib/sanitize-content";
import { getPublicBlog, PublicApiError } from "../services/public-blog.service";
import { ImageGallery } from "@/components/common/image-gallery";
import { displayDate } from "@/lib/date";
import { ErrorState } from "@/components/common/states";
export async function BlogArticle({ id }: { id: string }) {
  let blog;
  try {
    blog = await getPublicBlog(id);
  } catch (error) {
    if (error instanceof PublicApiError && error.status === 404) notFound();
    return (
      <ErrorState message="Chưa thể tải bài viết. Vui lòng thử lại sau." />
    );
  }
  if (!blog) notFound();
  const tags = Array.from(
    blog.content?.matchAll(/<h4[^>]*>(.*?)<\/h4>/g) ?? [],
  ).map((match) => match[1].replace(/<[^>]*>/g, ""));
  return (
    <article className="mx-auto max-w-4xl space-y-7 px-5 py-12">
      <Link href="/blog" className="text-primary underline">
        ← Blog học tập
      </Link>
      <p className="text-sm text-muted-foreground">
        Nguyễn Thu Trà · {displayDate(blog.publishedAt)}
      </p>
      <h1 className="text-3xl font-bold md:text-5xl">{blog.title}</h1>
      <div
        className="rich-content"
        dangerouslySetInnerHTML={{
          __html: sanitizeContent(blog.content ?? ""),
        }}
      />
      <ImageGallery images={blog.images ?? []} title={blog.title} />
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span
              key={`${tag}-${index}`}
              className="rounded-full bg-secondary px-3 py-1 text-sm"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
