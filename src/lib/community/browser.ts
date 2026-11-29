"use client";

import { createBrowserClient } from "@supabase/ssr";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/lib/community/config";

let client: ReturnType<typeof createBrowserClient> | null = null;

/** Browser client, used only for signing in and out. It can't read any community table. */
export function browserAuth() {
  client ??= createBrowserClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  return client.auth;
}
