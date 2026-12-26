import NextAuth from 'next-auth';
import type { NextFetchEvent, NextMiddleware, NextRequest } from 'next/server';
import { authConfig } from './auth.config';

// Same NextAuth route protection as the Acme lesson. On Next.js 16 the
// Auth.js proxy also adds Set-Cookie on a session read. Do not let a
// concurrent navigation or server-action response overwrite signOut's
// cleared cookie with an older session. The auth handlers/actions alone
// own session cookie writes; the optimistic proxy only protects routes.
const protect = NextAuth(authConfig).auth as unknown as NextMiddleware;
export default async function proxy(request: NextRequest, event: NextFetchEvent) {
  const response = await protect(request, event);
  if (response instanceof Response) response.headers.delete('set-cookie');
  return response;
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|.*\\.(?:png|webp|svg|ico)$|healthz).*)',
  ],
};
