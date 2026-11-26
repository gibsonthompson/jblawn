// Signed admin session cookie. Works in both the Edge middleware and Node API routes (Web Crypto only).
// Cookie value: "<expiresAtMs>.<base64url HMAC-SHA256>". The HMAC key includes the PIN,
// so changing JB_ADMIN_PIN signs everyone out.

export const ADMIN_COOKIE = 'jb_admin_session'
export const SESSION_DAYS = 7

function secretMaterial(): string | null {
  const pin = process.env.JB_ADMIN_PIN
  const secret = process.env.JB_ADMIN_SESSION_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!pin || !secret) return null
  return `${secret}:${pin}`
}

async function hmacKey(material: string, usage: KeyUsage[]) {
  return crypto.subtle.importKey('raw', new TextEncoder().encode(material), { name: 'HMAC', hash: 'SHA-256' }, false, usage)
}

function toB64url(bytes: ArrayBuffer): string {
  let s = ''
  new Uint8Array(bytes).forEach(b => { s += String.fromCharCode(b) })
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromB64url(s: string): ArrayBuffer | null {
  try {
    const b = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4))
    const bytes = new Uint8Array(new ArrayBuffer(b.length))
    for (let i = 0; i < b.length; i++) bytes[i] = b.charCodeAt(i)
    return bytes.buffer as ArrayBuffer
  } catch {
    return null
  }
}

export async function createSessionToken(): Promise<string | null> {
  const material = secretMaterial()
  if (!material) return null
  const exp = String(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000)
  const key = await hmacKey(material, ['sign'])
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(exp))
  return `${exp}.${toB64url(sig)}`
}

export async function verifySessionToken(token: string | undefined | null): Promise<boolean> {
  if (!token) return false
  const material = secretMaterial()
  if (!material) return false
  const [exp, sig] = token.split('.')
  if (!exp || !sig || !/^\d+$/.test(exp) || Number(exp) < Date.now()) return false
  const sigBytes = fromB64url(sig)
  if (!sigBytes) return false
  const key = await hmacKey(material, ['verify'])
  return crypto.subtle.verify('HMAC', key, sigBytes, new TextEncoder().encode(exp))
}

// Constant-time string compare for the PIN check.
export function safeEqual(a: string, b: string): boolean {
  const len = Math.max(a.length, b.length)
  let diff = a.length ^ b.length
  for (let i = 0; i < len; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0)
  return diff === 0
}

export function pinLength(): number {
  const pin = process.env.JB_ADMIN_PIN || ''
  return pin.length >= 4 && pin.length <= 10 ? pin.length : 6
}
