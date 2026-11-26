import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createClient } from '@supabase/supabase-js'
import { ADMIN_COOKIE, verifySessionToken } from '../../../lib/admin-session'

/* eslint-disable @typescript-eslint/no-explicit-any */
// Server side of lib/admin-db.ts.
// Signed-in admin: full access to the JB Lawn tables below.
// Everyone else: only the public review widget (approved reviews, display fields only).

const supabase: any = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', process.env.SUPABASE_SERVICE_ROLE_KEY || '', {
  auth: { persistSession: false, autoRefreshToken: false },
})

const ADMIN_TABLES = new Set([
  'jb_contacts', 'jb_invoices', 'jb_jobs', 'jb_leads', 'jb_payments', 'jb_quotes',
  'jb_reviews', 'jb_services', 'jb_settings', 'jb_sms_templates', 'jb_sms_log',
])
const PUBLIC_REVIEW_COLUMNS = ['reviewer_name', 'reviewer_location', 'rating', 'review_text', 'created_at']

const FILTER_OPS = new Set(['eq', 'neq', 'gt', 'gte', 'lt', 'lte', 'in', 'is', 'like', 'ilike', 'not'])
const ACTIONS = new Set(['select', 'insert', 'update', 'upsert', 'delete'])
const COLUMN_RE = /^[a-z_][a-z0-9_]*$/
const SELECT_RE = /^[\w\s,*().:!-]{1,800}$/

const bad = (message: string, status = 400) => NextResponse.json({ error: { message } }, { status })

function applyFilters(query: any, filters: any[]) {
  for (const f of filters) {
    if (f.op === 'in') query = query.in(f.column, Array.isArray(f.value) ? f.value : [f.value])
    else if (f.op === 'not') query = query.not(f.column, f.notOp, f.value)
    else query = query[f.op](f.column, f.value)
  }
  return query
}

function applyShape(query: any, q: any) {
  for (const o of q.order) query = query.order(o.column, { ascending: o.ascending !== false, nullsFirst: o.nullsFirst })
  if (q.range) query = query.range(Number(q.range[0]), Number(q.range[1]))
  else if (q.limit) query = query.limit(Math.min(Number(q.limit) || 1000, 5000))
  if (q.single === 'single') query = query.single()
  if (q.single === 'maybe') query = query.maybeSingle()
  return query
}

export async function POST(request: Request) {
  let q: any
  try { q = await request.json() } catch { return bad('Invalid request') }

  if (!ADMIN_TABLES.has(q?.table)) return bad('Table not available')
  if (!ACTIONS.has(q.action)) return bad('Action not allowed')
  q.filters = Array.isArray(q.filters) ? q.filters : []
  q.order = Array.isArray(q.order) ? q.order : []
  for (const f of q.filters) {
    if (!FILTER_OPS.has(f?.op) || !COLUMN_RE.test(f?.column || '')) return bad('Filter not allowed')
    if (f.op === 'not' && !FILTER_OPS.has(f.notOp)) return bad('Filter not allowed')
  }
  for (const o of q.order) if (!COLUMN_RE.test(o?.column || '')) return bad('Order not allowed')
  const select = typeof q.select === 'string' && SELECT_RE.test(q.select) ? q.select : '*'
  const countOpts = q.options?.count ? { count: q.options.count, head: Boolean(q.options.head) } : undefined

  const isAdmin = await verifySessionToken(cookies().get(ADMIN_COOKIE)?.value)

  // Public: the homepage review widget only
  if (!isAdmin) {
    if (q.table !== 'jb_reviews' || q.action !== 'select') return bad('Admin sign-in required', 401)
    const cols = select.split(',').map((c: string) => c.trim()).filter((c: string) => PUBLIC_REVIEW_COLUMNS.includes(c))
    let query = supabase.from('jb_reviews').select(cols.length ? cols.join(', ') : PUBLIC_REVIEW_COLUMNS.join(', ')).eq('review_left', true)
    query = applyShape(query, { ...q, limit: Math.min(Number(q.limit) || 6, 24), range: null, single: null })
    const { data, error } = await query
    if (error) return NextResponse.json({ data: null, error: { message: error.message } })
    return NextResponse.json({ data, error: null, count: null })
  }

  let query: any
  if (q.action === 'select') {
    query = applyFilters(supabase.from(q.table).select(select, countOpts), q.filters)
  } else if (q.action === 'insert') {
    query = supabase.from(q.table).insert(q.values)
  } else if (q.action === 'upsert') {
    query = supabase.from(q.table).upsert(q.values, { onConflict: q.options?.onConflict, ignoreDuplicates: Boolean(q.options?.ignoreDuplicates) })
  } else if (q.action === 'update') {
    if (!q.filters.length) return bad('A filter is required to update')
    query = applyFilters(supabase.from(q.table).update(q.values), q.filters)
  } else {
    if (!q.filters.length) return bad('A filter is required to delete')
    query = applyFilters(supabase.from(q.table).delete(), q.filters)
  }
  if (q.action !== 'select' && q.returning) query = query.select(select)
  query = applyShape(query, q)

  const { data, error, count } = await query
  if (error) return NextResponse.json({ data: null, error: { message: error.message, code: error.code } })
  return NextResponse.json({ data, error: null, count: count ?? null })
}
