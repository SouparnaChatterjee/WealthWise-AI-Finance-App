import { NextResponse } from 'next/server';
import { authConfig } from '@/lib/auth/config';

export async function POST() {
  const response = NextResponse.json({ message: 'Logged out successfully' });
  
  response.cookies.set(authConfig.cookie.name, '', {
    ...authConfig.cookie.options,
    maxAge: 0,
  });

  return response;
}