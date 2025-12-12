import { SignJWT, jwtVerify } from 'jose';
import { authConfig } from './config';

export interface TokenPayload {
  userId: string;
  email: string;
  name: string;
}

const secret = new TextEncoder().encode(authConfig.jwt.secret);

export async function createToken(payload: TokenPayload): Promise<string> {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(authConfig.jwt.expiresIn)
    .sign(secret);

  return token;
}

export async function verifyToken(token: string): Promise<TokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as unknown as TokenPayload;
  } catch {
    return null;
  }
}