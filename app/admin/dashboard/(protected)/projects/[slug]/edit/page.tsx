import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectForm from "@/components/admin/ProjectForm";
import { requireAdminPage } from "@/lib/auth";
import { getCategoryNames } from "@/lib/services/category.service";
import { projectService } from "@/lib/services/project.service";

export const metadata: Metadata = { title: "Edit project" };

export default async function EditProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  await requireAdminPage();
  const [project, categories] = await Promise.all([
    projectService.getProjectBySlug(decodeURIComponent(params.slug)),
    getCategoryNames(),
  ]);
  if (!project) notFound();

  return (
    <ProjectForm
      categories={categories}
      project={{
        id: project.id,
        title: project.title,
        slug: project.slug,
        description: project.description,
        images: project.images.join("\n"),
        links: project.links.join("\n"),
        category: project.category?.name ?? "",
      }}
    />
  );
}
