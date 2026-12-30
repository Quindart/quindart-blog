import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostForm from "@/components/admin/PostForm";
import { requireAdminPage } from "@/lib/auth";
import { blogService } from "@/lib/services/blog.service";
import { getCategoryNames } from "@/lib/services/category.service";

export const metadata: Metadata = { title: "Edit post" };

export default async function EditPostPage({
  params,
}: {
  params: { slug: string };
}) {
  await requireAdminPage();
  const [post, categories] = await Promise.all([
    blogService.getPostBySlug(decodeURIComponent(params.slug), {
      includeDrafts: true,
    }),
    getCategoryNames(),
  ]);
  if (!post) notFound();

  return (
    <PostForm
      categories={categories}
      post={{
        title: post.title,
        slug: post.slug,
        content: post.content,
        excerpt: post.excerpt ?? "",
        featuredImage: post.featuredImage ?? "",
        status: post.status,
        category: post.category?.name ?? "",
        metaTitle: post.seo?.metaTitle ?? "",
        metaDescription: post.seo?.metaDescription ?? "",
        keywords: post.seo?.keywords.join(", ") ?? "",
      }}
    />
  );
}
