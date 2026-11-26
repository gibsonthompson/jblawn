import { NextResponse, type NextRequest } from 'next/server'
import { ADMIN_COOKIE, verifySessionToken } from './lib/admin-session'

// Admin pages and admin APIs need a valid signed admin session (set by /api/admin/auth after the PIN).
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (pathname === '/admin/login' || pathname === '/api/admin/auth') return NextResponse.next()

  const ok = await verifySessionToken(req.cookies.get(ADMIN_COOKIE)?.value)
  if (ok) return NextResponse.next()

  if (pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'Admin sign-in required' }, { status: 401 })
  }
  const login = req.nextUrl.clone()
  login.pathname = '/admin/login'
  login.search = ''
  return NextResponse.redirect(login)
}

export const config = {
  matcher: ['/admin', '/admin/:path*', '/api/admin/:path*'],
}
