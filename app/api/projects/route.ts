import { NextRequest, NextResponse } from 'next/server';
import { jsonError, unauthorized, writeError } from '@/lib/api-errors';
import { currentUser, isSignedIn } from '@/lib/auth';
import { parseProject } from '@/lib/content-input';
import { projectService } from '@/lib/services/project.service';

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const slug = searchParams.get('slug');

        if (slug) {
            const project = await projectService.getProjectBySlug(slug);
            if (!project) {
                return NextResponse.json({ error: 'Dự án không tìm thấy' }, { status: 404 });
            }
            return NextResponse.json(project);
        }

        const projects = await projectService.getAllProjects();
        return NextResponse.json(projects);
    } catch (error) {
        return NextResponse.json({ error: 'Lỗi khi lấy dữ liệu dự án' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    const user = await currentUser();
    if (!user) return unauthorized();

    const { data, error } = parseProject(await request.json().catch(() => null));
    if (error !== undefined) return jsonError(error, 400);

    try {
        return NextResponse.json(await projectService.createProject(data, user.id), { status: 201 });
    } catch (error) {
        return writeError(error, 'project');
    }
}

export async function PUT(request: NextRequest) {
    if (!isSignedIn()) return unauthorized();

    const body = await request.json().catch(() => null);
    const id = Number(body?.id);
    if (!Number.isInteger(id)) return jsonError('Missing project id', 400);
    const { data, error } = parseProject(body);
    if (error !== undefined) return jsonError(error, 400);

    try {
        return NextResponse.json(await projectService.updateProject(id, data));
    } catch (error) {
        return writeError(error, 'project');
    }
}

export async function DELETE(request: NextRequest) {
    if (!isSignedIn()) return unauthorized();

    const id = Number(request.nextUrl.searchParams.get('id') || NaN);
    if (!Number.isInteger(id)) return jsonError('Missing project id', 400);

    try {
        await projectService.deleteProject(id);
        return NextResponse.json({ message: 'Project deleted' });
    } catch (error) {
        return writeError(error, 'project');
    }
}
