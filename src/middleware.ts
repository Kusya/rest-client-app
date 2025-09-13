import type { NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { createClient } from './utils/supabase/middleware';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

export async function middleware(request: NextRequest) {
  const intlResponse = intlMiddleware(request);

  if (intlResponse && intlResponse.status !== 200) {
    return intlResponse;
  }

  const authResponse = await createClient(request);

  if (authResponse.headers.get('Location')) {
    return authResponse;
  }
  return intlMiddleware(request);
}

export const config = {
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
};
