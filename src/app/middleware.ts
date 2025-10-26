import { NextRequest, NextResponse } from 'next/server';

import { userTokenField } from '@/config/constants';

// Configuration for each role
const ROLE_CONFIG = {
  buyer: {
    protectedPaths: ['/buyer'],
    loginPath: '/buyer/auth/login',
  },
  seller: {
    protectedPaths: ['/seller'],
    loginPath: '/seller/auth/login',
  },
  admin: {
    protectedPaths: ['/admin'],
    loginPath: '/admin/auth/login',
  },
  // Shared protected routes (accessible by any authenticated user)
  shared: {
    protectedPaths: ['/profile', '/change-password'],
    loginPath: '/auth/login', // Default login page
  },
} as const;


export default async function middleware(request: NextRequest) {
  request.headers.set('x-pathname', request.nextUrl.pathname);
  const userToken = await getUserToken(request);

  const pathname = request.nextUrl.pathname;

  // Check if the current path is protected
  const protectedRoute = getProtectedRoute(pathname);

  if (protectedRoute && !userToken) {
    const loginUrl = protectedRoute.loginPath;
    const res = NextResponse.redirect(new URL(loginUrl, request.url));

    // Only set redirect cookie if pathname is valid
    // Avoid setting redirect for root, auth pages, or empty paths
    const shouldSetRedirect =
      pathname &&
      pathname !== '/' &&
      pathname.length > 1 &&
      !pathname.startsWith('//') &&
      !pathname.includes('/auth/');

    if (shouldSetRedirect) {
      console.log('Setting redirect cookie:', pathname);
      res.cookies.set('redirect', pathname);
    }

    return res;
  }

  const response = NextResponse.next();

  if (userToken) {
    response.cookies.set(userTokenField, userToken);
  }

  return response;
}

export const config = {
  matcher: [
    // Skip all internal paths (_next)
    '/((?!api|sitemap|_next/|assets|.*\\.ico|.*\\.txt|.*\\.js|.*\\.xml|.*\\.svg|.*\\.png).*)',
  ],
};

/**
 * Checks if the pathname matches any protected route and returns the config
 */
function getProtectedRoute(pathname: string): { loginPath: string } | null {
  // Check each role configuration
  for (const [role, config] of Object.entries(ROLE_CONFIG)) {
    const isProtected = config.protectedPaths.some((path) =>
      pathname.startsWith(path),
    );

    if (isProtected) {
      return { loginPath: config.loginPath };
    }
  }

  return null;
}

async function getUserToken(request: NextRequest): Promise<string | undefined> {
  const currentUserToken = request.cookies.get(userTokenField)?.value;
  if (currentUserToken) return currentUserToken;
  return undefined;
}
