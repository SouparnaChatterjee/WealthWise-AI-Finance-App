import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow everything for now - completely disable authentication
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-user-id', 'temp-user-id');
  requestHeaders.set('x-user-email', 'test@example.com');

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: ['/api/:path*'],
};
