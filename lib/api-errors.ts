import { NextResponse } from 'next/server';

export const jsonError = (error: string, status: number) => NextResponse.json({ error }, { status });

export const unauthorized = () => jsonError('Unauthorized', 401);

// Turns a failed Prisma write into an answer the admin form can show.
export function writeError(error: any, name: 'post' | 'project') {
    if (error?.code === 'P2025') return jsonError(`This ${name} no longer exists`, 404);
    if (error?.code === 'P2002') {
        return error.meta?.modelName === 'Category'
            ? jsonError('This category is too similar to an existing one', 409)
            : jsonError(`Another ${name} already uses this slug`, 409);
    }
    console.error(`Error saving ${name}:`, error);
    return jsonError(`Could not save the ${name}`, 500);
}
