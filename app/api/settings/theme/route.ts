import { revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { parseThemeId } from '@/lib/theme';
import { THEME_CACHE_TAG, setSiteTheme } from '@/lib/services/theme.service';

export async function PUT(request: Request) {
    try {
        requireAuth();
    } catch {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json().catch(() => null);
    const theme = parseThemeId(body?.theme);
    if (!theme) {
        return NextResponse.json({ error: 'Unknown theme' }, { status: 400 });
    }

    await setSiteTheme(theme);
    revalidateTag(THEME_CACHE_TAG);
    return NextResponse.json({ theme });
}
