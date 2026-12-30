import { blogService } from '@/lib/services/blog.service';
import { jsonError, unauthorized, writeError } from '@/lib/api-errors';
import { currentUser, isSignedIn } from '@/lib/auth';
import { parsePost } from '@/lib/content-input';
import { NextResponse } from 'next/server';

// The answer depends on who asks, so it must never be prerendered at build time.
export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const posts = await blogService.getAllPosts({ includeDrafts: isSignedIn() });
        return NextResponse.json(posts, { status: 200 });
    } catch (error) {
        console.error('Error fetching posts:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const user = await currentUser();
    if (!user) return unauthorized();

    const { data, error } = parsePost(await request.json().catch(() => null));
    if (error !== undefined) return jsonError(error, 400);

    try {
        return NextResponse.json(await blogService.createPost(data, user.id), { status: 201 });
    } catch (error) {
        return writeError(error, 'post');
    }
}
