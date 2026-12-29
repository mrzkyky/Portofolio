import createMiddleware from 'next-intl/middleware';
import { NextRequest } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  // Ensure Indonesian (id) is always the default when no NEXT_LOCALE cookie is set,
  // regardless of the browser's Accept-Language header.
  const hasLocaleCookie = request.cookies.has('NEXT_LOCALE');
  if (!hasLocaleCookie) {
    const headers = new Headers(request.headers);
    headers.set('accept-language', 'id');
    const modifiedRequest = new NextRequest(request.url, {
      headers,
    });
    return intlMiddleware(modifiedRequest);
  }

  return intlMiddleware(request);
}

export const config = {
  // Match all pathnames except for
  // - /api, /_next, /_vercel
  // - files with an extension (e.g. favicon.ico, images, etc.)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
