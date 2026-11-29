import "server-only";
import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { COMMUNITY_ENABLED, SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/lib/community/config";
import { GUIDELINES_VERSION } from "@/lib/community/constants";
import { fingerprintSource } from "@/lib/community/moderation";

/**
 * The only place the site talks to Supabase. Only the study wall, topic comments and
 * their sign-in/moderation pages import this file; every other page is built from files.
 *
 * Every request has a short timeout, so a slow or paused database makes the community
 * features fail fast with a friendly message instead of hanging the server.
 */
const TIMEOUT_MS = 6000;
const timedFetch: typeof fetch = (input, init) =>
  fetch(input, { ...init, signal: init?.signal ?? AbortSignal.timeout(TIMEOUT_MS) });

const SECRET_KEY = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

/** True when the server can read and write community data. */
export const COMMUNITY_READY = COMMUNITY_ENABLED && !!SECRET_KEY;

let adminClient: SupabaseClient | null = null;

/** Server-only client with full access. Never send it, or its key, to the browser. */
export function db(): SupabaseClient {
  if (!COMMUNITY_READY) throw new Error("Community is not configured");
  adminClient ??= createClient(SUPABASE_URL, SECRET_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: timedFetch },
    // No automatic retries: with them a down database would hold a page for 4× the timeout.
    // Fail once, quickly, and show the "short break" message instead.
    db: { retry: false },
  });
  return adminClient;
}

/** Client bound to the visitor's sign-in cookies (for sign-in state only, not data). */
export async function authClient() {
  const store = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Called from a Server Component, where cookies are read-only; the proxy refreshes them.
        }
      },
    },
    global: { fetch: timedFetch },
  });
}

/** The signed-in visitor (verified), or null. Never throws. */
export async function currentAuthUser(): Promise<{ id: string; email: string } | null> {
  if (!COMMUNITY_READY) return null;
  try {
    const sb = await authClient();
    const { data } = await sb.auth.getClaims();
    const claims = data?.claims;
    if (!claims?.sub) return null;
    return { id: claims.sub, email: typeof claims.email === "string" ? claims.email : "" };
  } catch {
    return null;
  }
}

export type Role = "STUDENT" | "MODERATOR" | "ADMIN";

export type CommunityUser = {
  id: string;
  email: string;
  username: string | null;
  role: Role;
  isStaff: boolean;
  isBanned: boolean;
  marketingOptIn: boolean;
  /** Has a username, confirmed 18+, and accepted the current guidelines. */
  isProfileComplete: boolean;
  needsGuidelinesReaccept: boolean;
  createdAt: string;
};

type ProfileRow = {
  id: string;
  username: string | null;
  role: Role;
  age_confirmed_at: string | null;
  guidelines_accepted_at: string | null;
  guidelines_version: string | null;
  marketing_opt_in: boolean;
  is_banned: boolean;
  created_at: string;
};

/** The signed-in member with their profile (created on first visit). Null if signed out. */
export async function currentMember(): Promise<CommunityUser | null> {
  const user = await currentAuthUser();
  if (!user) return null;
  const sb = db();
  let { data } = await sb.from("profiles").select("*").eq("id", user.id).maybeSingle<ProfileRow>();
  if (!data) {
    await sb.from("profiles").upsert({ id: user.id }, { onConflict: "id", ignoreDuplicates: true });
    ({ data } = await sb.from("profiles").select("*").eq("id", user.id).maybeSingle<ProfileRow>());
  }
  if (!data) return null;
  const accepted = !!data.guidelines_accepted_at && data.guidelines_version === GUIDELINES_VERSION;
  return {
    id: data.id,
    email: user.email,
    username: data.username,
    role: data.role,
    isStaff: data.role === "ADMIN" || data.role === "MODERATOR",
    isBanned: data.is_banned,
    marketingOptIn: data.marketing_opt_in,
    isProfileComplete: !!data.username && !!data.age_confirmed_at && accepted,
    needsGuidelinesReaccept: !!data.username && !accepted,
    createdAt: data.created_at,
  };
}

/** Hash of the post's letters and digits, used to reject copy-pasted duplicates. */
export function contentHash(text: string): string {
  return createHash("sha256").update(fingerprintSource(text)).digest("hex");
}

/** Records a moderator action. Failures are logged, never thrown. */
export async function logModeration(entry: { actorId: string; action: string; entityType: string; entityId: string; note?: string | null }) {
  const { error } = await db().from("moderation_log").insert({
    actor_id: entry.actorId,
    action: entry.action,
    entity_type: entry.entityType,
    entity_id: entry.entityId,
    note: entry.note ?? null,
  });
  if (error) console.error("moderation log failed", error.message);
}
