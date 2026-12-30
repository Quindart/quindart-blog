import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import ContentTable from "@/components/admin/ContentTable";
import PageHeader from "@/components/admin/PageHeader";
import { Button } from "@/components/ui/button";
import { postRow } from "@/lib/admin-rows";
import { requireAdminPage } from "@/lib/auth";
import { blogService } from "@/lib/services/blog.service";

export const metadata: Metadata = { title: "Posts" };

export default async function PostsPage() {
  await requireAdminPage();
  const posts = await blogService.getAllPosts({ includeDrafts: true });
  const newHref = "/admin/dashboard/posts/new";
  return (
    <>
      <PageHeader title="Posts" description="Everything written for the blog.">
        <Button asChild>
          <Link href={newHref}>
            <Plus aria-hidden="true" /> New post
          </Link>
        </Button>
      </PageHeader>
      <ContentTable kind="post" rows={posts.map(postRow)} newHref={newHref} />
    </>
  );
}
