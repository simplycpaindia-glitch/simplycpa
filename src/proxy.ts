import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { COMMUNITY_ENABLED, SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/lib/community/config";

/**
 * Keeps study-wall sign-ins fresh on the few pages whose server code reads the signed-in
 * member (account, profile set-up, moderation). It runs nowhere else, so the rest of the
 * site never waits on Supabase.
 */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const hasSession = request.cookies.getAll().some((c) => c.name.startsWith("sb-"));
  if (!COMMUNITY_ENABLED || !hasSession) return response;

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  try {
    await supabase.auth.getClaims();
  } catch {
    // Supabase unreachable: carry on; the page shows its own "unavailable" message.
  }
  return response;
}

export const config = {
  matcher: ["/account", "/welcome", "/admin/:path*"],
};
