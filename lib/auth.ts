import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import jwt from 'jsonwebtoken';
import { getUserById } from './services/user.service';

// No fallback: this repo is public, so a default secret would let anyone forge a login.
export function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET is not set');
  return secret;
}

export function requireAuth() {
  const cookieStore = cookies();
  const token = cookieStore.get('token')?.value;
  if (!token) {
    throw new Error('Unauthorized');
  }

  try {
    return jwt.verify(token, getJwtSecret()) as { userId: number; email: string };
  } catch (e) {
    throw new Error('Unauthorized');
  }
}

export function isSignedIn() {
  try {
    requireAuth();
    return true;
  } catch {
    return false;
  }
}

// The signed-in user's row, or null if signed out or the account was deleted.
// Cached per request, because the layout and the page both ask.
export const currentUser = cache(async () => {
  try {
    return await getUserById(requireAuth().userId);
  } catch (e) {
    if (e instanceof Error && e.message === 'Unauthorized') return null;
    throw e;
  }
});

// For admin pages. Call it in every page, not only in the layout: Next does not run
// the layout again when moving between pages, so its check alone can be skipped.
export async function requireAdminPage() {
  return (await currentUser()) ?? redirect('/admin/login');
}

export function auth() {
  return requireAuth();
}
