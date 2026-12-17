"use client";
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useProject } from "@/hooks/useProject";
import PageHero from "@/components/shared/PageHero";
import ListProject from "@/components/containers/project/listProject";

export default function ProjectPage() {
  const { projects, loading, error, fetchProjects } = useProject();
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const filtered = useMemo(
    () =>
      (projects ?? [])
        .filter((p) => p.title.toLowerCase().includes(filter.toLowerCase()))
        .sort(
          (a, b) =>
            new Date(`${b.createdAt}`).getTime() -
            new Date(`${a.createdAt}`).getTime(),
        ),
    [projects, filter],
  );

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Dự án"
        title={
          <>
            Ý tưởng thành{" "}
            <em className="accent-serif text-neutral-500">hiện thực.</em>
          </>
        }
        description="Những sản phẩm mình đã tham gia xây dựng — từ giao diện, dữ liệu đến trải nghiệm người dùng."
      >
        <label className="relative block max-w-md">
          <span className="sr-only">Tìm dự án theo tên</span>
          <Search
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-neutral-400"
          />
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Tìm dự án theo tên…"
            className="w-full rounded-full border border-neutral-300 bg-white/80 py-3.5 pl-12 pr-5 text-sm text-neutral-950 shadow-sm backdrop-blur transition-[border-color,box-shadow] duration-300 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none focus:ring-4 focus:ring-neutral-950/10"
          />
        </label>
      </PageHero>
      <div className="container-page pb-24 lg:pb-32">
        <ListProject
          projects={filtered}
          loading={loading || (projects === null && !error)}
          error={error}
          onRetry={fetchProjects}
          query={filter}
        />
      </div>
    </main>
  );
}
