// middleware.ts (at project root)
import { NextResponse } from 'next/server'

export function middleware(req) {
  const token = req.cookies.get('token')?.value

  console.log(token,'token')
  // Protected routes
  const protectedRoutes = ['/Dashboard', '/profile', '/settings']

  if (protectedRoutes.some((route) => req.nextUrl.pathname.startsWith(route))) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', req.url))
    }
  }

  return NextResponse.next()
}

// Run middleware on these routes
export const config = {
  matcher: ['/dashboard/:path*', '/profile/:path*', '/settings/:path*'],
}
