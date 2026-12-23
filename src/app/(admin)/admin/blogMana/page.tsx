import type { Metadata } from "next";
import { BlogsAdminView } from "@/features/blogs/components/blogs-admin-view";
export const metadata: Metadata = { title: "Bài viết" };
export default function Page() {
  return <BlogsAdminView />;
}
