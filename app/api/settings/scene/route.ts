import { revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { jsonError, unauthorized } from '@/lib/api-errors';
import { isSignedIn } from '@/lib/auth';
import { parseSceneId } from '@/lib/scene';
import { SCENE_CACHE_TAG, setSiteScene } from '@/lib/services/theme.service';

export async function PUT(request: Request) {
    if (!isSignedIn()) return unauthorized();

    const body = await request.json().catch(() => null);
    const scene = parseSceneId(body?.scene);
    if (!scene) return jsonError('Unknown scene', 400);

    const setting = { scene, auto: body.auto === true };
    await setSiteScene(setting);
    revalidateTag(SCENE_CACHE_TAG);
    return NextResponse.json(setting);
}
