import { NextResponse, type NextRequest } from "next/server";
import { authClient, COMMUNITY_READY } from "@/lib/community/server";
import { safeCallbackPath } from "@/lib/community/config";

/** Google sign-in returns here: swap the one-time code for a session, then continue. */
export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const next = safeCallbackPath(url.searchParams.get("next"), "/what-i-studied");
  const code = url.searchParams.get("code");
  if (!COMMUNITY_READY || !code) {
    return NextResponse.redirect(new URL(`/login?error=signin&callbackUrl=${encodeURIComponent(next)}`, url.origin));
  }
  try {
    const { error } = await (await authClient()).auth.exchangeCodeForSession(code);
    if (error) throw error;
  } catch {
    return NextResponse.redirect(new URL(`/login?error=signin&callbackUrl=${encodeURIComponent(next)}`, url.origin));
  }
  // New members pick a username first; /welcome sends finished profiles straight on.
  return NextResponse.redirect(new URL(`/welcome?callbackUrl=${encodeURIComponent(next)}`, url.origin));
}
