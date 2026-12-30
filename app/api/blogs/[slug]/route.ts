import { blogService } from '@/lib/services/blog.service';
import { jsonError, unauthorized, writeError } from '@/lib/api-errors';
import { isSignedIn } from '@/lib/auth';
import { parsePost } from '@/lib/content-input';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

type Context = { params: { slug: string } };

export async function GET(request: Request, { params }: Context) {
    try {
        const post = await blogService.getPostBySlug(params.slug, { includeDrafts: isSignedIn() });
        if (!post) {
            return NextResponse.json({ error: 'Post not found' }, { status: 404 });
        }
        return NextResponse.json(post, { status: 200 });
    } catch (error) {
        console.error('Error fetching post:', error);
        return NextResponse.json(
            { error: 'Failed to fetch post' },
            { status: 500 }
        );
    }
}

export async function PUT(request: Request, { params }: Context) {
    if (!isSignedIn()) return unauthorized();

    const { data, error } = parsePost(await request.json().catch(() => null));
    if (error !== undefined) return jsonError(error, 400);

    try {
        return NextResponse.json(await blogService.updatePost(params.slug, data));
    } catch (error) {
        return writeError(error, 'post');
    }
}

export async function DELETE(request: Request, { params }: Context) {
    if (!isSignedIn()) return unauthorized();

    try {
        await blogService.deletePost(params.slug);
        return NextResponse.json({ message: 'Post deleted' });
    } catch (error) {
        return writeError(error, 'post');
    }
}
