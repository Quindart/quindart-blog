import { RotateCw } from "lucide-react";
import type { Project } from "@/lib/prisma/generated";
import CardProject from "@/components/ui/CardProject";

export default function ListProject({
  projects,
  loading,
  error,
  onRetry,
  query,
}: {
  projects: Project[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  query: string;
}) {
  if (loading)
    return (
      <div role="status" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="animate-pulse">
            <div className="aspect-[4/3] rounded-3xl bg-neutral-200/70" />
            <div className="mt-5 h-5 w-2/3 rounded-full bg-neutral-200/70" />
            <div className="mt-3 h-4 w-full rounded-full bg-neutral-100" />
          </div>
        ))}
        <span className="sr-only">Đang tải dự án…</span>
      </div>
    );

  if (error)
    return (
      <div className="rounded-3xl border border-dashed border-neutral-300 p-12 text-center text-sm text-neutral-500">
        <p>Chưa thể tải danh sách dự án lúc này.</p>
        <button
          type="button"
          onClick={onRetry}
          className="btn btn-ghost mt-5 px-5 py-2.5"
        >
          Thử lại <RotateCw size={15} aria-hidden="true" />
        </button>
      </div>
    );

  if (!projects.length)
    return (
      <p className="rounded-3xl border border-dashed border-neutral-300 p-12 text-center text-sm text-neutral-500">
        {query
          ? `Không tìm thấy dự án nào khớp với “${query}”.`
          : "Các dự án đang được cập nhật."}
      </p>
    );

  return (
    <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, i) => (
        <CardProject key={project.id} project={project} index={i} />
      ))}
    </div>
  );
}
