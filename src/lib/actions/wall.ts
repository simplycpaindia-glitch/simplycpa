"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { COMMUNITY_READY, authClient, contentHash, currentMember, db, type CommunityUser } from "@/lib/community/server";
import { getTrustLevel, getViewerWallState, WALL_TAG } from "@/lib/community/queries";
import {
  BLOCKED_ATTEMPTS_BEFORE_COOLDOWN,
  GUIDELINES_VERSION,
  HELPLINE_TEXT,
  JOURNAL_TAGS,
  POSTS_PER_24H,
  REPORT_REASONS,
  REPORTS_PER_24H,
  REPORTS_TO_HIDE,
  STUDY_HOURS_MAX,
  STUDY_HOURS_MIN,
  type JournalTagValue,
} from "@/lib/community/constants";
import { checkPost, checkUsername, cleanPostText, normaliseUsername, type Issue } from "@/lib/community/moderation";
import { safeCallbackPath } from "@/lib/community/config";

/**
 * Study-wall writes. Each one checks the signed-in member first, and any database
 * trouble comes back as a friendly message rather than an error page.
 */
const DAY_MS = 24 * 3_600_000;
const UNAVAILABLE = "The study wall is having trouble right now. Please try again in a few minutes.";

type Gate = { ok: true; user: CommunityUser } | { ok: false; error: string; needsProfile?: boolean; requiresAuth?: boolean };

async function gate(): Promise<Gate> {
  if (!COMMUNITY_READY) return { ok: false, error: "The study wall isn't open yet." };
  const user = await currentMember();
  if (!user) return { ok: false, requiresAuth: true, error: "Please sign in first." };
  if (!user.isProfileComplete) return { ok: false, needsProfile: true, error: "Please finish setting up your profile first." };
  if (user.isBanned) return { ok: false, error: "Your account can't post or react because it was suspended for breaking the community guidelines." };
  return { ok: true, user };
}

async function safely<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    console.error("study wall:", err instanceof Error ? err.message : err);
    return fallback;
  }
}

// ── The visitor's own state, loaded by the page after it renders ──

export type WallViewer =
  | { signedIn: false; unavailable?: boolean }
  | {
      signedIn: true;
      username: string | null;
      isProfileComplete: boolean;
      needsGuidelinesReaccept: boolean;
      isBanned: boolean;
      isStaff: boolean;
      postsLeft: number;
      helpfulIds: string[];
      ownIds: string[];
      pending: Awaited<ReturnType<typeof getViewerWallState>>["pending"];
      stats: Awaited<ReturnType<typeof getViewerWallState>>["stats"] | null;
    };

export async function getWallViewer(postIds: string[]): Promise<WallViewer> {
  if (!COMMUNITY_READY) return { signedIn: false };
  return safely<WallViewer>(async () => {
    const user = await currentMember();
    if (!user) return { signedIn: false };
    const state = user.isProfileComplete ? await getViewerWallState(user.id, Array.isArray(postIds) ? postIds : []) : null;
    return {
      signedIn: true,
      username: user.username,
      isProfileComplete: user.isProfileComplete,
      needsGuidelinesReaccept: user.needsGuidelinesReaccept,
      isBanned: user.isBanned,
      isStaff: user.isStaff,
      postsLeft: state?.postsLeft ?? 0,
      helpfulIds: state?.helpfulIds ?? [],
      ownIds: state?.ownIds ?? [],
      pending: state?.pending ?? [],
      stats: state?.stats ?? null,
    };
  }, { signedIn: false, unavailable: true });
}

// ── Posts ──

export type CreatePostResult =
  | { ok: true; status: "PUBLISHED" | "HELD_FOR_REVIEW"; heldReasons: string[]; helpline?: string; postsLeft: number }
  | { ok: false; error: string; issues?: Issue[]; helpline?: string; needsProfile?: boolean; requiresAuth?: boolean };

export async function createWallPost(input: { body: string; tag: string; studyHours?: number | null }): Promise<CreatePostResult> {
  const g = await gate();
  if (!g.ok) return g;
  const user = g.user;

  const tag: JournalTagValue = (JOURNAL_TAGS as readonly string[]).includes(input.tag) ? (input.tag as JournalTagValue) : "GENERAL";
  if (typeof input.body !== "string" || input.body.length > 20_000) return { ok: false, error: "That post is too long." };

  let studyHours: number | null = null;
  if (input.studyHours !== undefined && input.studyHours !== null) {
    const h = Number(input.studyHours);
    if (!Number.isFinite(h) || h < STUDY_HOURS_MIN || h > STUDY_HOURS_MAX) {
      return { ok: false, error: `Hours must be between ${STUDY_HOURS_MIN} and ${STUDY_HOURS_MAX}.` };
    }
    studyHours = Math.round(h * 2) / 2;
  }

  return safely<CreatePostResult>(async () => {
    const sb = db();
    const now = Date.now();
    const since24h = new Date(now - DAY_MS).toISOString();

    // Repeated rejected attempts pause posting for a day (stops people probing the filters).
    const { count: blockedRecently } = await sb
      .from("wall_blocked_attempts")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .gte("created_at", since24h);
    if ((blockedRecently ?? 0) >= BLOCKED_ATTEMPTS_BEFORE_COOLDOWN) {
      return { ok: false, error: "Posting is paused for 24 hours because several posts were rejected by our checks. Please read the community guidelines." };
    }

    const result = checkPost(input.body);
    const helpline = result.showHelpline ? HELPLINE_TEXT : undefined;
    const hash = contentHash(result.text);

    const blocked: Issue[] = [...result.blocked];
    if (!blocked.length) {
      const [own, others] = await Promise.all([
        sb.from("wall_posts").select("id").eq("user_id", user.id).eq("content_hash", hash).gte("created_at", new Date(now - 30 * DAY_MS).toISOString()).limit(1),
        sb.from("wall_posts").select("id").eq("content_hash", hash).neq("user_id", user.id).gte("created_at", since24h).limit(1),
      ]);
      if (own.data?.length) blocked.push({ code: "DUPLICATE", message: "You've already posted this. Share something new from your week." });
      else if (others.data?.length) blocked.push({ code: "COPIED", message: "This text has already been posted by someone else. Please write in your own words." });
    }

    if (blocked.length) {
      await sb.from("wall_blocked_attempts").insert({ user_id: user.id, reasons: blocked.map((b) => b.code), excerpt: result.text.slice(0, 200) });
      return { ok: false, error: "Your post wasn't published.", issues: blocked, helpline };
    }

    const status = result.held.length ? "HELD_FOR_REVIEW" : "PUBLISHED";
    const { data, error } = await sb.rpc("insert_wall_post", {
      p_user: user.id,
      p_body: result.text,
      p_tag: tag,
      p_status: status,
      p_flags: result.held.map((h) => h.code),
      p_hash: hash,
      p_hours: studyHours,
      p_limit: POSTS_PER_24H,
    });
    if (error) throw new Error(error.message);
    const out = data as { limited: boolean; next_at?: string; posts_left?: number };
    if (out.limited) {
      const mins = Math.max(1, Math.ceil((new Date(out.next_at!).getTime() - now) / 60_000));
      const wait = mins >= 60 ? `${Math.ceil(mins / 60)} hour${Math.ceil(mins / 60) === 1 ? "" : "s"}` : `${mins} minute${mins === 1 ? "" : "s"}`;
      return { ok: false, error: `You've reached the limit of ${POSTS_PER_24H} posts in 24 hours. You can post again in about ${wait}.` };
    }

    updateTag(WALL_TAG);
    return { ok: true, status, heldReasons: result.held.map((h) => h.message), helpline, postsLeft: out.posts_left ?? 0 };
  }, { ok: false, error: UNAVAILABLE });
}

/** Authors can permanently delete their own posts; staff remove posts in moderation. */
export async function deleteOwnWallPost(postId: string) {
  if (!COMMUNITY_READY) return { ok: false as const, error: "Not available." };
  return safely(async () => {
    const user = await currentMember();
    if (!user) return { ok: false as const, error: "Please sign in." };
    const { data } = await db().from("wall_posts").delete().eq("id", String(postId)).eq("user_id", user.id).select("id");
    if (!data?.length) return { ok: false as const, error: "Post not found." };
    updateTag(WALL_TAG);
    return { ok: true as const };
  }, { ok: false as const, error: UNAVAILABLE });
}

export async function toggleHelpful(postId: string) {
  const g = await gate();
  if (!g.ok) return { ok: false as const, error: g.error, requiresAuth: g.requiresAuth, needsProfile: g.needsProfile };
  return safely(async () => {
    const sb = db();
    const { data: post } = await sb.from("wall_posts").select("id, user_id, status").eq("id", String(postId)).maybeSingle<{ id: string; user_id: string; status: string }>();
    if (!post || post.status !== "PUBLISHED") return { ok: false as const, error: "Post not found." };
    if (post.user_id === g.user.id) return { ok: false as const, error: "You can't mark your own post as helpful." };
    const { data: removed } = await sb.from("wall_reactions").delete().eq("post_id", post.id).eq("user_id", g.user.id).select("post_id");
    const helpful = !removed?.length;
    if (helpful) await sb.from("wall_reactions").upsert({ post_id: post.id, user_id: g.user.id }, { ignoreDuplicates: true });
    updateTag(WALL_TAG);
    return { ok: true as const, helpful };
  }, { ok: false as const, error: UNAVAILABLE });
}

export async function reportWallPost(input: { postId: string; reason: string; details?: string }) {
  const g = await gate();
  if (!g.ok) return { ok: false as const, error: g.error, requiresAuth: g.requiresAuth, needsProfile: g.needsProfile };
  if (!(REPORT_REASONS as readonly string[]).includes(input.reason)) return { ok: false as const, error: "Choose a reason." };
  const details = input.details ? cleanPostText(input.details).slice(0, 500) : null;

  return safely(async () => {
    const sb = db();
    const { data: post } = await sb.from("wall_posts").select("id, user_id, status").eq("id", String(input.postId)).maybeSingle<{ id: string; user_id: string; status: string }>();
    if (!post || post.status === "REMOVED") return { ok: false as const, error: "Post not found." };
    if (post.user_id === g.user.id) return { ok: false as const, error: "You can't report your own post. Delete it instead." };

    const { count } = await sb
      .from("wall_reports")
      .select("id", { count: "exact", head: true })
      .eq("reporter_id", g.user.id)
      .gte("created_at", new Date(Date.now() - DAY_MS).toISOString());
    if ((count ?? 0) >= REPORTS_PER_24H) return { ok: false as const, error: "You've sent a lot of reports today. Thank you, our moderators will catch up." };

    const { error } = await sb.from("wall_reports").insert({ post_id: post.id, reporter_id: g.user.id, reason: input.reason, details });
    if (error) return { ok: true as const, alreadyReported: true };

    // Only reports from established members count towards hiding, so a batch of new
    // accounts can't take a post down. Every report still reaches moderators.
    if (post.status === "PUBLISHED") {
      const { data: reporters } = await sb.from("wall_reports").select("reporter_id").eq("post_id", post.id).is("resolved_at", null).returns<{ reporter_id: string }[]>();
      const levels = await Promise.all((reporters ?? []).map((r) => getTrustLevel(r.reporter_id)));
      if (levels.filter((l) => l !== "NEW").length >= REPORTS_TO_HIDE) {
        await sb.from("wall_posts").update({ status: "HIDDEN_BY_REPORTS" }).eq("id", post.id).eq("status", "PUBLISHED");
        updateTag(WALL_TAG);
      }
    }
    return { ok: true as const, alreadyReported: false };
  }, { ok: false as const, error: UNAVAILABLE });
}

// ── Profile and account ──

export type ProfileFormState = { error?: string; field?: string } | undefined;

/** One-time set-up: username, 18+ confirmation, guidelines, optional emails. */
export async function completeProfile(_prev: ProfileFormState, formData: FormData): Promise<ProfileFormState> {
  const callbackUrl = safeCallbackPath(formData.get("callbackUrl"), "/what-i-studied");
  if (!COMMUNITY_READY) return { error: "The study wall isn't open yet." };
  const current = await currentMember().catch(() => null);
  if (!current) redirect(`/login?callbackUrl=${encodeURIComponent("/welcome")}`);

  let username = current.username;
  if (!username) {
    const raw = String(formData.get("username") ?? "");
    const problem = checkUsername(raw);
    if (problem) return { error: problem, field: "username" };
    username = normaliseUsername(raw);
  }
  if (formData.get("ageConfirmed") !== "on") return { error: "You must be 18 or older to post on SimplyCPA.", field: "ageConfirmed" };
  if (formData.get("guidelinesAccepted") !== "on") return { error: "Please accept the community guidelines to continue.", field: "guidelinesAccepted" };
  const marketingOptIn = formData.get("marketingOptIn") === "on";

  const now = new Date().toISOString();
  const { error } = await db()
    .from("profiles")
    .update({
      username,
      age_confirmed_at: now,
      guidelines_accepted_at: now,
      guidelines_version: GUIDELINES_VERSION,
      marketing_opt_in: marketingOptIn,
      marketing_opt_in_at: marketingOptIn ? now : null,
    })
    .eq("id", current.id);
  if (error) {
    if (error.code === "23505") return { error: "That username is taken. Please choose another.", field: "username" };
    return { error: UNAVAILABLE };
  }
  updateTag(WALL_TAG);
  redirect(callbackUrl);
}

export async function setMarketingOptIn(optIn: boolean) {
  if (!COMMUNITY_READY) return { ok: false as const, error: "Not available." };
  return safely(async () => {
    const user = await currentMember();
    if (!user) return { ok: false as const, error: "Please sign in." };
    await db()
      .from("profiles")
      .update({ marketing_opt_in: !!optIn, marketing_opt_in_at: optIn ? new Date().toISOString() : null })
      .eq("id", user.id);
    return { ok: true as const };
  }, { ok: false as const, error: UNAVAILABLE });
}

export type DeleteAccountState = { error?: string } | undefined;

/** Permanently deletes the account and everything attached (posts, reactions, reports, comments). */
export async function deleteMyAccount(_prev: DeleteAccountState, formData: FormData): Promise<DeleteAccountState> {
  if (String(formData.get("confirm") ?? "").trim() !== "DELETE") return { error: "Type DELETE in capital letters to confirm." };
  if (!COMMUNITY_READY) return { error: "Not available." };
  const me = await currentMember().catch(() => null);
  if (!me) redirect("/login?callbackUrl=/account");
  if (me.isStaff) return { error: "Staff accounts can't be deleted here. Ask another administrator." };
  const { error } = await db().auth.admin.deleteUser(me.id);
  if (error) return { error: UNAVAILABLE };
  updateTag(WALL_TAG);
  await signOutQuietly();
  redirect("/?account=deleted");
}

async function signOutQuietly() {
  try {
    await (await authClient()).auth.signOut();
  } catch {}
}

export async function signOut() {
  await signOutQuietly();
  redirect("/what-i-studied");
}
