import type { ContentRow } from "@/components/admin/ContentTable";
import { formatDate } from "@/lib/format";
import type { PostDetail } from "@/lib/services/blog.service";
import type { ProjectDetail } from "@/lib/services/project.service";

// Only what the tables show, so a list page does not send every article to the browser.
export function postRow(post: PostDetail): ContentRow {
  const slug = encodeURIComponent(post.slug);
  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    image: post.featuredImage,
    category: post.category?.name ?? null,
    date: formatDate(post.createdAt),
    status: post.status,
    editHref: `/admin/dashboard/posts/${slug}/edit`,
    viewHref: `/blog/${slug}`,
    deleteUrl: `/api/blogs/${slug}`,
  };
}

export function projectRow(project: ProjectDetail): ContentRow {
  return {
    id: project.id,
    title: project.title,
    slug: project.slug,
    image: project.images[0] ?? null,
    category: project.category?.name ?? null,
    date: formatDate(project.createdAt),
    editHref: `/admin/dashboard/projects/${encodeURIComponent(project.slug)}/edit`,
    viewHref: "/project",
    deleteUrl: `/api/projects?id=${project.id}`,
  };
}
