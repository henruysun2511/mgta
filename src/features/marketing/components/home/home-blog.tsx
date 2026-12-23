import { Suspense } from "react";
import Link from "next/link";
import { getPublicBlogs } from "@/features/blogs/services/public-blog.service";
import { displayDate } from "@/lib/date";
import {
  EmptyState,
  ErrorState,
  StateSkeleton,
} from "@/components/common/states";
import { CalendarIcon, ClockIcon, NotebookIcon } from "./illustrations";
import styles from "./home.module.css";

const covers = [NotebookIcon, CalendarIcon, ClockIcon];

async function RecentPosts() {
  const posts = await getPublicBlogs({
    page: 1,
    limit: 3,
    sort: "-publishedAt",
  })
    .then(({ items }) => items.slice(0, covers.length))
    .catch(() => null);

  if (!posts?.length) {
    return posts ? (
      <EmptyState message="Chưa có bài viết." />
    ) : (
      <ErrorState message="Chưa thể tải bài viết." />
    );
  }

  return (
    <div className={styles.blogGrid}>
      {posts.map((post, index) => {
        const Cover = covers[index];
        return (
          <Link
            className={styles.post}
            href={`/blogDetail/${post._id}`}
            key={post._id}
          >
            <div className={styles.postCover}>
              <Cover />
            </div>
            <div className={styles.postContent}>
              <small>{displayDate(post.publishedAt)}</small>
              <h3>{post.title}</h3>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function HomeBlog() {
  return (
    <section id="blog" className={styles.compactSection}>
      <div className={styles.container}>
        <h2>Blog học tập</h2>
        <p className={styles.lead}>
          Tài liệu và phương pháp giúp em yêu lại tiếng Anh.
        </p>
        <Suspense fallback={<StateSkeleton />}>
          <RecentPosts />
        </Suspense>
        <Link className={styles.relatedLink} href="/blog">
          Xem tất cả bài viết
        </Link>
      </div>
    </section>
  );
}
