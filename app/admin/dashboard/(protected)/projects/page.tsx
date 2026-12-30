import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import ContentTable from "@/components/admin/ContentTable";
import PageHeader from "@/components/admin/PageHeader";
import { Button } from "@/components/ui/button";
import { projectRow } from "@/lib/admin-rows";
import { requireAdminPage } from "@/lib/auth";
import { projectService } from "@/lib/services/project.service";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage() {
  await requireAdminPage();
  const projects = await projectService.getAllProjects();
  const newHref = "/admin/dashboard/projects/new";
  return (
    <>
      <PageHeader
        title="Projects"
        description="The work shown on the projects page."
      >
        <Button asChild>
          <Link href={newHref}>
            <Plus aria-hidden="true" /> New project
          </Link>
        </Button>
      </PageHeader>
      <ContentTable
        kind="project"
        rows={projects.map(projectRow)}
        newHref={newHref}
      />
    </>
  );
}
