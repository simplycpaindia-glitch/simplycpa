/**
 * Community (study wall + topic comments) settings. Safe to import anywhere: only public
 * values. The community is switched off until both are set, and the rest of the site never
 * depends on it.
 *
 * NEXT_PUBLIC_* values are baked in at build time, so set them in Netlify before deploying.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
/** Supabase "publishable" key (or the older "anon" key). Safe in the browser: RLS blocks it from every table. */
export const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const COMMUNITY_ENABLED = !!SUPABASE_URL && !!SUPABASE_PUBLISHABLE_KEY;

/** Show "Continue with Google" only once Google is set up in Supabase (set to "on"). */
export const GOOGLE_SIGNIN_ENABLED = process.env.NEXT_PUBLIC_GOOGLE_SIGNIN === "on";

/** Only same-site relative paths are allowed as post-sign-in destinations. */
export function safeCallbackPath(value: unknown, fallback = "/what-i-studied"): string {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return fallback;
  }
  return value;
}
