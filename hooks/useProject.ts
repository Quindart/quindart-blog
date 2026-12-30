import { Project } from '@/lib/prisma/generated';
import { UseProject } from '@/types/Project';
import { useState, useCallback } from 'react';


export const useProject = (): UseProject => {
    const [projects, setProjects] = useState<Project[] | null>(null);
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // Lấy tất cả dự án
    const fetchProjects = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('/api/projects');
            if (!response.ok) {
                throw new Error('Lỗi khi lấy danh sách dự án');
            }
            const data = await response.json();
            setProjects(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Lỗi không xác định');
        } finally {
            setLoading(false);
        }
    }, []);

    // Lấy dự án theo slug
    const fetchProjectBySlug = useCallback(async (slug: string) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`/api/projects?slug=${encodeURIComponent(slug)}`);
            if (!response.ok) {
                throw new Error('Lỗi khi lấy dự án');
            }
            const data = await response.json();
            setProject(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Lỗi không xác định');
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        projects,
        project,
        loading,
        error,
        fetchProjects,
        fetchProjectBySlug,
    };
};