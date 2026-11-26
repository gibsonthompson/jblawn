// Browser stand-in for the Supabase client used by the admin pages (and the public reviews widget).
// Each query is sent to /api/db, which runs it on the server with the service key after checking the
// signed admin session. Live updates (channel) are replaced by a light 20-second refresh.

/* eslint-disable @typescript-eslint/no-explicit-any */
import type { SupabaseClient } from '@supabase/supabase-js'

const FILTER_OPS = ['eq', 'neq', 'gt', 'gte', 'lt', 'lte', 'in', 'is', 'like', 'ilike']

class Query {
  q: any
  constructor(table: string) {
    this.q = { table, action: 'select', select: '*', filters: [], order: [], limit: null, range: null, single: null, values: null, options: {}, returning: false }
  }
  select(columns = '*', options: any = {}) {
    this.q.select = columns || '*'
    this.q.returning = true
    if (options.count) this.q.options.count = options.count
    if (options.head) this.q.options.head = true
    return this
  }
  insert(values: any, options: any = {}) { this.q.action = 'insert'; this.q.values = values; this.q.options = { ...this.q.options, ...options }; return this }
  update(values: any) { this.q.action = 'update'; this.q.values = values; return this }
  upsert(values: any, options: any = {}) { this.q.action = 'upsert'; this.q.values = values; this.q.options = { ...this.q.options, ...options }; return this }
  delete() { this.q.action = 'delete'; return this }
  not(column: string, op: string, value: any) { this.q.filters.push({ op: 'not', column, notOp: op, value }); return this }
  match(obj: Record<string, any>) { Object.entries(obj || {}).forEach(([c, v]) => this.q.filters.push({ op: 'eq', column: c, value: v })); return this }
  order(column: string, opts: any = {}) { this.q.order.push({ column, ascending: opts.ascending !== false, nullsFirst: opts.nullsFirst }); return this }
  limit(n: number) { this.q.limit = n; return this }
  range(from: number, to: number) { this.q.range = [from, to]; return this }
  single() { this.q.single = 'single'; return this }
  maybeSingle() { this.q.single = 'maybe'; return this }
  then(resolve: any, reject?: any) { return this._run().then(resolve, reject) }
  catch(reject: any) { return this._run().catch(reject) }

  async _run(): Promise<any> {
    try {
      const res = await fetch('/api/db', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify(this.q),
      })
      const body = await res.json().catch(() => ({}))
      if (res.status === 401 && typeof window !== 'undefined' && window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        window.location.href = '/admin/login'
      }
      if (!res.ok) return { data: null, error: body.error || { message: `Request failed (${res.status})` }, count: null, status: res.status }
      return { data: body.data ?? null, error: body.error ?? null, count: body.count ?? null, status: res.status }
    } catch (e: any) {
      return { data: null, error: { message: e?.message || 'Network error' }, count: null, status: 0 }
    }
  }
  [key: string]: any
}
FILTER_OPS.forEach(op => {
  (Query.prototype as any)[op] = function (column: string, value: any) { this.q.filters.push({ op, column, value }); return this }
})

// Polling replacement for realtime channels: .channel(name).on(event, filter, cb).subscribe()
class PollChannel {
  callbacks: Array<() => void> = []
  timer: any = null
  on(_event: string, _filter: any, cb: () => void) { this.callbacks.push(cb); return this }
  subscribe() {
    if (typeof window !== 'undefined' && !this.timer) {
      this.timer = setInterval(() => {
        if (document.visibilityState === 'visible') this.callbacks.forEach(cb => { try { cb() } catch {} })
      }, 20000)
    }
    return this
  }
  unsubscribe() { if (this.timer) clearInterval(this.timer); this.timer = null }
}

const bridge: any = {
  from: (table: string) => new Query(table),
  channel: () => new PollChannel(),
  removeChannel: (ch: PollChannel) => { ch?.unsubscribe?.() },
}

// Same type the pages were written against, so no page code changes
export const db = bridge as unknown as SupabaseClient | null
