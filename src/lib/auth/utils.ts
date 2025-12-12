import { cookies } from 'next/headers';
import { verifyToken, TokenPayload } from './session';
import { authConfig } from './config';

export async function getSession(): Promise<TokenPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(authConfig.cookie.name)?.value;

  if (!token) return null;

  return verifyToken(token);
}

export async function getCurrentUser(): Promise<TokenPayload | null> {
  return getSession();
}