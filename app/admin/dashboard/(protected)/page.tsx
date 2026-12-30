import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  FilePen,
  FileText,
  FolderKanban,
  Plus,
  Users,
} from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import StatusBadge from "@/components/admin/StatusBadge";
import Thumbnail from "@/components/admin/Thumbnail";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { postRow, projectRow } from "@/lib/admin-rows";
import { requireAdminPage } from "@/lib/auth";
import { blogService } from "@/lib/services/blog.service";
import { projectService } from "@/lib/services/project.service";
import { getAllUsers } from "@/lib/services/user.service";

export const metadata: Metadata = { title: "Dashboard" };

function RecentList({
  title,
  href,
  empty,
  rows,
}: {
  title: string;
  href: string;
  empty: string;
  rows: ReturnType<typeof postRow>[];
}) {
  return (
    <Card className="min-w-0 rounded-2xl shadow-none">
      <div className="flex items-center justify-between border-b py-3 pl-5 pr-3">
        <h2 className="font-display font-semibold">{title}</h2>
        <Button variant="ghost" size="sm" asChild>
          <Link href={href}>
            View all <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
      {rows.length ? (
        <ul className="divide-y">
          {rows.map((row) => (
            <li key={row.id}>
              <Link
                href={row.editHref}
                className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-muted/50"
              >
                <Thumbnail src={row.image} title={row.title} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">
                    {row.title}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {row.date}
                    {row.category && ` · ${row.category}`}
                  </span>
                </span>
                {row.status && <StatusBadge status={row.status} />}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="px-5 py-12 text-center text-sm text-muted-foreground">
          {empty}
        </p>
      )}
    </Card>
  );
}

export default async function DashboardPage() {
  const user = await requireAdminPage();
  const [posts, projects, users] = await Promise.all([
    blogService.getAllPosts({ includeDrafts: true }),
    projectService.getAllProjects(),
    getAllUsers(),
  ]);
  const published = posts.filter((post) => post.status === "published").length;

  const stats = [
    {
      label: "Published",
      value: published,
      icon: FileText,
      href: "posts",
    },
    {
      label: "Drafts",
      value: posts.length - published,
      icon: FilePen,
      href: "posts",
    },
    {
      label: "Projects",
      value: projects.length,
      icon: FolderKanban,
      href: "projects",
    },
    { label: "Users", value: users.length, icon: Users, href: "users" },
  ];

  return (
    <>
      <PageHeader title="Dashboard" description={`Welcome back, ${user.name}.`}>
        <Button variant="outline" asChild>
          <Link href="/admin/dashboard/projects/new">
            <Plus aria-hidden="true" /> New project
          </Link>
        </Button>
        <Button asChild>
          <Link href="/admin/dashboard/posts/new">
            <Plus aria-hidden="true" /> New post
          </Link>
        </Button>
      </PageHeader>

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, href }) => (
          <Link
            key={label}
            href={`/admin/dashboard/${href}`}
            className="group rounded-2xl border bg-card p-5 transition-colors hover:border-foreground/40"
          >
            <span className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
              {label}
              <Icon size={18} aria-hidden="true" className="shrink-0" />
            </span>
            <span className="mt-4 block font-display text-4xl font-semibold tabular-nums tracking-tight">
              {value}
            </span>
          </Link>
        ))}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <RecentList
          title="Recent posts"
          href="/admin/dashboard/posts"
          empty="No posts yet."
          rows={posts.slice(0, 5).map(postRow)}
        />
        <RecentList
          title="Recent projects"
          href="/admin/dashboard/projects"
          empty="No projects yet."
          rows={projects.slice(0, 5).map(projectRow)}
        />
      </div>
    </>
  );
}
