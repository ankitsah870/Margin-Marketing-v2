import "server-only";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: unknown): value is string {
  return typeof value === "string" && value.length <= 254 && EMAIL_RE.test(value);
}

export type JoinResult = { founding: boolean; spotsLeft: number };

/** Supabase settings. The secret key only ever lives on the server. */
function supabase() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  // New-style secret keys (sb_secret_...) go only in the apikey header; legacy JWT keys also need Bearer.
  const headers: Record<string, string> = { apikey: key, "Content-Type": "application/json" };
  if (!key.startsWith("sb_")) headers.Authorization = `Bearer ${key}`;
  return { url, headers };
}

/**
 * Adds an email to the Founding 100 (idempotent per email) via the database function
 * public.join_founding_100, which only the service role can call.
 * Returns null when Supabase isn't configured (local development without keys).
 */
export async function joinFounding(email: string, source?: string): Promise<JoinResult | null> {
  const sb = supabase();
  if (!sb) {
    console.info(`[founding-100] ${email} (${source ?? "unknown"}). Supabase not configured; not stored.`);
    return null;
  }
  const res = await fetch(`${sb.url}/rest/v1/rpc/join_founding_100`, {
    method: "POST",
    headers: sb.headers,
    body: JSON.stringify({ p_email: email, p_source: source ?? null }),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`join_founding_100 failed with ${res.status}: ${await res.text()}`);
  }
  const data = (await res.json()) as { founding: boolean; spots_left: number };
  return { founding: data.founding, spotsLeft: data.spots_left };
}

/** Spots left in the Founding 100, cached for a minute. Null when unknown. */
export async function getSpotsLeft(): Promise<number | null> {
  const sb = supabase();
  if (!sb) return null;
  try {
    const res = await fetch(`${sb.url}/rest/v1/rpc/founding_spots_left`, {
      method: "POST",
      headers: sb.headers,
      body: "{}",
      next: { revalidate: 60, tags: ["founding-spots"] },
    });
    if (!res.ok) return null;
    const value = (await res.json()) as number;
    return typeof value === "number" ? value : null;
  } catch {
    return null;
  }
}

/**
 * Cloudflare Turnstile: confirms the form was sent by a person, so a script can't fill the 100 spots.
 * Skipped when no secret is set (local development). Fails closed if Cloudflare can't be reached.
 */
export async function isHuman(token: unknown, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (typeof token !== "string" || !token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip !== "local") body.set("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body, cache: "no-store" });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

/** Small in-memory limiter: enough to blunt casual abuse on a single instance. */
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

export function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > MAX_HITS;
}
