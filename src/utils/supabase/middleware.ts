import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { ROUTES } from '@/config/routes';
import { routing } from '@/i18n/routing';

export async function createClient(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANONYMOUS_KEY
  ) {
    return response;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANONYMOUS_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { session },
  } = await supabase.auth.getSession();

  const pathname = request.nextUrl.pathname;

  let currentLocale: string | undefined;
  let pathWithoutLocale = pathname;

  for (const locale of routing.locales) {
    if (pathname.startsWith(`/${locale}/`)) {
      currentLocale = locale;
      pathWithoutLocale = pathname.replace(`/${locale}`, '');
      break;
    } else if (pathname === `/${locale}`) {
      currentLocale = locale;
      pathWithoutLocale = '/';
      break;
    }
  }

  const isPrivateRoute =
    pathWithoutLocale.startsWith(ROUTES.restfulClient) ||
    pathWithoutLocale.startsWith(ROUTES.history) ||
    pathWithoutLocale.startsWith(ROUTES.variables);

  if (!session && isPrivateRoute) {
    const url = new URL(ROUTES.signIn, request.url);
    if (currentLocale) {
      url.pathname = `/${currentLocale}${ROUTES.signIn}`;
    } else {
      url.pathname = `/${routing.defaultLocale}${ROUTES.signIn}`;
    }
    return NextResponse.redirect(url);
  }

  if (
    session &&
    (pathWithoutLocale === ROUTES.signIn || pathWithoutLocale === ROUTES.signUp)
  ) {
    const url = new URL(ROUTES.restfulClient, request.url);
    if (currentLocale) {
      url.pathname = `/${currentLocale}${ROUTES.restfulClient}`;
    } else {
      url.pathname = `/${routing.defaultLocale}${ROUTES.restfulClient}`;
    }
    return NextResponse.redirect(url);
  }

  return response;
}
