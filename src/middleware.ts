import { updateSession } from '@/lib/supabase/middleware';
import { NextRequest, NextResponse } from 'next/server';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Refresh auth session
  const response = await updateSession(request);

  // Get the user session
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return response;
  }

  // Check if user is authenticated by looking for auth cookie
  const authCookie = request.cookies.get('sb-auth-token');

  const isPublicRoute = pathname === '/Vida/login' || pathname === '/login';

  // Redirect unauthenticated users to login (except on login page itself)
  if (!authCookie && !isPublicRoute && pathname.startsWith('/Vida')) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = '/Vida/login';
    return NextResponse.redirect(loginUrl);
  }

  // Redirect authenticated users away from login page
  if (authCookie && isPublicRoute) {
    const dashboardUrl = request.nextUrl.clone();
    dashboardUrl.pathname = '/Vida/dashboard';
    return NextResponse.redirect(dashboardUrl);
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public (public files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
};
