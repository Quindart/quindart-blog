import type { Metadata } from "next";
import PostForm from "@/components/admin/PostForm";
import { requireAdminPage } from "@/lib/auth";
import { getCategoryNames } from "@/lib/services/category.service";

export const metadata: Metadata = { title: "New post" };

export default async function NewPostPage() {
  await requireAdminPage();
  return <PostForm categories={await getCategoryNames()} />;
}
