import type { Metadata } from "next";
import ProjectForm from "@/components/admin/ProjectForm";
import { requireAdminPage } from "@/lib/auth";
import { getCategoryNames } from "@/lib/services/category.service";

export const metadata: Metadata = { title: "New project" };

export default async function NewProjectPage() {
  await requireAdminPage();
  return <ProjectForm categories={await getCategoryNames()} />;
}
