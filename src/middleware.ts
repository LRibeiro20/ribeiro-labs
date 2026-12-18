import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifySession } from '@/lib/session';

export async function middleware(request: NextRequest) {
  // Only intercept /api/* and /api-proxy/* routes
  if (request.nextUrl.pathname.startsWith('/api/') || request.nextUrl.pathname.startsWith('/api-proxy/')) {
    
    // Block browser requests initiated by another origin. Requests without these
    // browser headers still need the signed Turnstile session checked below.
    const origin = request.headers.get('origin');
    if (origin && origin !== request.nextUrl.origin) {
      return NextResponse.json({ error: 'Forbidden: cross-origin request' }, { status: 403 });
    }

    const fetchSite = request.headers.get('sec-fetch-site');
    if (fetchSite && fetchSite !== 'same-origin') {
      return NextResponse.json({ error: 'Forbidden: cross-origin request' }, { status: 403 });
    }

    // The verification endpoint must be reachable before the clearance cookie exists.
    // Its handler still validates the token directly with Cloudflare.
    if (request.nextUrl.pathname === '/api/verify-turnstile') {
      return NextResponse.next();
    }

    const sessionCookie = request.cookies.get('cf_clearance_custom');
    
    if (!sessionCookie) {
      return NextResponse.json({ error: 'Forbidden: Turnstile challenge not solved' }, { status: 403 });
    }

    const sessionSecret = process.env.SESSION_SECRET || 'default-secret-for-dev-only-change-me';
    const payloadRaw = await verifySession(sessionCookie.value, sessionSecret);

    if (!payloadRaw) {
      return NextResponse.json({ error: 'Forbidden: Invalid or tampered clearance session' }, { status: 403 });
    }

    try {
      // payloadRaw is base64 encoded JSON
      const payloadString = atob(payloadRaw);
      const payload = JSON.parse(payloadString);
      
      if (Date.now() > payload.expiresAt) {
        return NextResponse.json({ error: 'Forbidden: Clearance session expired' }, { status: 403 });
      }
    } catch (e) {
      return NextResponse.json({ error: 'Forbidden: Malformed clearance session' }, { status: 403 });
    }

    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  // Match both standard API routes and proxied API routes (like FastAPI WebSocket proxy)
  matcher: ['/api/:path*', '/api-proxy/:path*'],
};
