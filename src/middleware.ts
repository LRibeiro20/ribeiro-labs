import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  // Only intercept /api/* and /api-proxy/* routes.
  if (request.nextUrl.pathname.startsWith('/api/') || request.nextUrl.pathname.startsWith('/api-proxy/')) {

    // Block browser requests initiated by another origin.
    const origin = request.headers.get('origin');
    if (origin && origin !== request.nextUrl.origin) {
      return NextResponse.json({ error: 'Forbidden: cross-origin request' }, { status: 403 });
    }

    const fetchSite = request.headers.get('sec-fetch-site');
    if (fetchSite && fetchSite !== 'same-origin') {
      return NextResponse.json({ error: 'Forbidden: cross-origin request' }, { status: 403 });
    }

    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  // Match both standard API routes and proxied API routes (like FastAPI WebSocket proxy)
  matcher: ['/api/:path*', '/api-proxy/:path*'],
};
