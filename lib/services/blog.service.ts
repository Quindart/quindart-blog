import type { PostInput } from '../content-input';
import type { Prisma } from '../prisma/generated';
import { prisma } from '../prisma/prisma';
import { connectCategory } from './category.service';
import { publicAuthor } from './user.service';

const include = {
    seo: true,
    author: publicAuthor,
    category: true,
} satisfies Prisma.PostInclude;

export type PostDetail = Prisma.PostGetPayload<{ include: typeof include }>;

export class BlogService {
    async createPost({ seo, category, ...post }: PostInput, authorId: number): Promise<PostDetail> {
        return prisma.post.create({
            data: {
                ...post,
                author: { connect: { id: authorId } },
                category: category ? connectCategory(category) : undefined,
                seo: { create: seo },
            },
            include,
        });
    }

    // Lấy tất cả bài viết, mới nhất trước, kể cả bản nháp nếu includeDrafts
    async getAllPosts({ includeDrafts = false } = {}): Promise<PostDetail[]> {
        return prisma.post.findMany({
            where: includeDrafts ? undefined : { status: 'published' },
            orderBy: { createdAt: 'desc' },
            include,
        });
    }

    // Lấy bài viết theo slug, kể cả bản nháp nếu includeDrafts
    async getPostBySlug(slug: string, { includeDrafts = false } = {}): Promise<PostDetail | null> {
        return prisma.post.findUnique({
            where: { slug, status: includeDrafts ? undefined : 'published' },
            include,
        });
    }

    // Cập nhật bài viết
    async updatePost(slug: string, { seo, category, ...post }: PostInput): Promise<PostDetail> {
        return prisma.post.update({
            where: { slug },
            data: {
                ...post,
                category: category ? connectCategory(category) : { disconnect: true },
                seo: { upsert: { create: seo, update: seo } },
            },
            include,
        });
    }

    async deletePost(slug: string): Promise<void> {
        // The database would keep the SEO row and only clear its postId.
        await prisma.$transaction([
            prisma.sEO.deleteMany({ where: { post: { slug } } }),
            prisma.post.delete({ where: { slug } }),
        ]);
    }
}

export const blogService = new BlogService();
