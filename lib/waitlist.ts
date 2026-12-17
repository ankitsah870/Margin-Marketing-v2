import "server-only";
export { getEmailValidationError, isValidEmail } from "./email";
import { REQUEST_TIMEOUT_MS } from "./guard";

export type JoinResult = { founding: boolean; spotsLeft: number };

/** Supabase settings. The secret key only ever lives on the server. */
function supabase() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  const headers: Record<string, string> = { apikey: key, "Content-Type": "application/json" };
  if (!key.startsWith("sb_")) headers.Authorization = `Bearer ${key}`;
  return { url, headers };
}

/**
 * Adds an email to the launch waitlist via public.join_founding_100 (service role only).
 * Returns null when Supabase isn't configured (local development without keys).
 */
export async function joinFounding(email: string, source?: string): Promise<JoinResult | null> {
  const sb = supabase();
  if (!sb) {
    console.info(`[waitlist] ${email} (${source ?? "unknown"}). Supabase not configured; not stored.`);
    return null;
  }
  const res = await fetch(`${sb.url}/rest/v1/rpc/join_founding_100`, {
    method: "POST",
    headers: sb.headers,
    body: JSON.stringify({ p_email: email, p_source: source ?? null }),
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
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
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const value = (await res.json()) as number;
    return typeof value === "number" ? value : null;
  } catch {
    return null;
  }
}
