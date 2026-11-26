import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createClient } from '@supabase/supabase-js'
import { ADMIN_COOKIE, SESSION_DAYS, createSessionToken, verifySessionToken, safeEqual, pinLength } from '../../../../lib/admin-session'

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', process.env.SUPABASE_SERVICE_ROLE_KEY || '', { auth: { persistSession: false } })
const APP = 'jblawn'

const MAX_FAILURES = 8          // per IP
const WINDOW_MINUTES = 15

function clientIp(request: Request) {
  const fwd = request.headers.get('x-forwarded-for') || ''
  return fwd.split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown'
}

async function recentFailures(ip: string) {
  const since = new Date(Date.now() - WINDOW_MINUTES * 60 * 1000).toISOString()
  const { count, error } = await supabase
    .from('admin_pin_attempts')
    .select('*', { count: 'exact', head: true })
    .eq('app', APP)
    .eq('ip', ip)
    .gte('attempted_at', since)
  if (error) return 0
  return count || 0
}

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))

// GET: is this browser signed in, and how many digits is the PIN
export async function GET() {
  const authed = await verifySessionToken(cookies().get(ADMIN_COOKIE)?.value)
  return NextResponse.json({ authed, length: pinLength(), configured: Boolean(process.env.JB_ADMIN_PIN) })
}

// POST { pin }: sign in
export async function POST(request: Request) {
  const expected = process.env.JB_ADMIN_PIN
  if (!expected) {
    return NextResponse.json({ error: 'Admin PIN is not configured on the server.' }, { status: 503 })
  }

  const ip = clientIp(request)
  if (await recentFailures(ip) >= MAX_FAILURES) {
    return NextResponse.json({ error: 'Too many attempts. Try again in 15 minutes.' }, { status: 429 })
  }

  let pin = ''
  try {
    const body = await request.json()
    pin = String(body?.pin ?? '').replace(/\D/g, '')
  } catch {}

  if (!pin || !safeEqual(pin, expected)) {
    await supabase.from('admin_pin_attempts').insert({ app: APP, ip })
    await sleep(800)
    return NextResponse.json({ error: 'Incorrect PIN' }, { status: 401 })
  }

  const token = await createSessionToken()
  if (!token) return NextResponse.json({ error: 'Admin session is not configured on the server.' }, { status: 503 })

  await supabase.from('admin_pin_attempts').delete().eq('app', APP).eq('ip', ip)

  const res = NextResponse.json({ authed: true })
  res.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  })
  return res
}

// DELETE: sign out
export async function DELETE() {
  const res = NextResponse.json({ authed: false })
  res.cookies.set(ADMIN_COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 })
  return res
}
