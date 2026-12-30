import { slugify } from '../content-input';
import { prisma } from '../prisma/prisma';

export async function getCategoryNames() {
    const categories = await prisma.category.findMany({ select: { name: true }, orderBy: { name: 'asc' } });
    return categories.map((category) => category.name);
}

// Prisma input that links a category by name and creates it the first time the name is used.
export function connectCategory(name: string) {
    return { connectOrCreate: { where: { name }, create: { name, slug: slugify(name) || name } } };
}
