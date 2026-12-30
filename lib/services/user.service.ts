import { prisma } from "../prisma/prisma";
import bcrypt from 'bcryptjs';

// Never select password here: these rows are sent to the browser.
const safeUser = { id: true, email: true, name: true, createdAt: true, updatedAt: true };

// For the author of a public post or project.
export const publicAuthor = { select: { id: true, name: true } };

export async function getAllUsers() {
    return prisma.user.findMany({ select: safeUser });
}

export async function getUserById(id: number) {
    return prisma.user.findUnique({ where: { id }, select: safeUser });
}

export async function createUser(data: { name: string; email: string; password: string }) {
    const salt = await bcrypt.genSalt(12);
    const hashed = await bcrypt.hash(data.password, salt);
    return prisma.user.create({ data: { ...data, password: hashed }, select: safeUser });
}

export async function updateUser(id: number, data: { name?: string; email?: string; password?: string }) {
    if (data.password) {
        const salt = await bcrypt.genSalt(12);
        data.password = await bcrypt.hash(data.password, salt);
    }
    return prisma.user.update({ where: { id }, data, select: safeUser });
}

export async function deleteUser(id: number) {
    return prisma.user.delete({ where: { id }, select: safeUser });
}
