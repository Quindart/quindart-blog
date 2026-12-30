import { Project } from "@/lib/prisma/generated";

export interface UseProject {
    projects: Project[] | null;
    project: Project | null;
    loading: boolean;
    error: string | null;
    fetchProjects: () => Promise<void>;
    fetchProjectBySlug: (slug: string) => Promise<void>;
}