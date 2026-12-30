import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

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
    const payload = jwt.verify(token, getJwtSecret());
    return payload;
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

export function auth() {
  return requireAuth();
}
