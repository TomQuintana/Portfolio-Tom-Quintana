import { NextResponse, type NextRequest } from 'next/server';

const LOCALES = ['es', 'en'];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const hasLocale = LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return NextResponse.next();

  // Sin prefijo = español: reescribe internamente a /es
  const url = req.nextUrl.clone();
  url.pathname = `/es${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ['/((?!_next|api|images|favicon.ico|.*\\..*).*)'],
};
