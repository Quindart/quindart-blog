import type { ProjectInput } from '../content-input';
import type { Prisma } from '../prisma/generated';
import { prisma } from '../prisma/prisma';
import { connectCategory } from './category.service';
import { publicAuthor } from './user.service';

const include = {
    seo: true,
    author: publicAuthor,
    category: true,
} satisfies Prisma.ProjectInclude;

export type ProjectDetail = Prisma.ProjectGetPayload<{ include: typeof include }>;

export class ProjectService {
    async createProject({ category, ...project }: ProjectInput, authorId: number): Promise<ProjectDetail> {
        return prisma.project.create({
            data: {
                ...project,
                author: { connect: { id: authorId } },
                category: category ? connectCategory(category) : undefined,
            },
            include,
        });
    }

    async getAllProjects(): Promise<ProjectDetail[]> {
        return prisma.project.findMany({ orderBy: { createdAt: 'desc' }, include });
    }

    async getProjectBySlug(slug: string): Promise<ProjectDetail | null> {
        return prisma.project.findUnique({ where: { slug }, include });
    }

    async updateProject(id: number, { category, ...project }: ProjectInput): Promise<ProjectDetail> {
        return prisma.project.update({
            where: { id },
            data: {
                ...project,
                category: category ? connectCategory(category) : { disconnect: true },
            },
            include,
        });
    }

    async deleteProject(id: number): Promise<void> {
        // The database would keep the SEO row and only clear its projectId.
        await prisma.$transaction([
            prisma.sEO.deleteMany({ where: { projectId: id } }),
            prisma.project.delete({ where: { id } }),
        ]);
    }
}

export const projectService = new ProjectService();
