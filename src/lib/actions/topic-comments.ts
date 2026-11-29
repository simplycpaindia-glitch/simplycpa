"use server";

import { updateTag } from "next/cache";
import { COMMUNITY_READY, currentMember, db } from "@/lib/community/server";
import { commentsTag, getTopicComments, type TopicComment } from "@/lib/community/queries";
import { COMMENT_KINDS, COMMENT_MAX_CHARS, COMMENT_MIN_CHARS, COMMENTS_PER_24H } from "@/lib/community/constants";
import { checkPost, type Issue } from "@/lib/community/moderation";
import { prisma } from "@/lib/prisma";

/**
 * Topic discussions. Topic pages are static; the discussion box loads through these
 * actions after the page is on screen, so if Supabase is slow or down only the box says
 * so, and the study material is unaffected.
 */
const UNAVAILABLE = "Discussions are having trouble right now. Please try again in a few minutes.";
const TOPIC_ID = /^[a-z0-9-]{3,120}$/;

export type DiscussionViewer =
  | { signedIn: false }
  | { signedIn: true; canPost: boolean; needsProfile: boolean; isBanned: boolean; isStaff: boolean; ownIds: string[]; upvotedIds: string[] };

export type DiscussionState =
  | { available: false; reason: "off" | "error" }
  | { available: true; comments: TopicComment[]; viewer: DiscussionViewer };

export async function loadDiscussion(topicId: string): Promise<DiscussionState> {
  if (!COMMUNITY_READY) return { available: false, reason: "off" };
  if (!TOPIC_ID.test(String(topicId))) return { available: false, reason: "error" };
  try {
    const [comments, user] = await Promise.all([getTopicComments(topicId), currentMember()]);
    if (!user) return { available: true, comments, viewer: { signedIn: false } };
    const ids = comments.map((c) => c.id);
    const sb = db();
    const [own, up] = ids.length
      ? await Promise.all([
          sb.from("topic_comments").select("id").eq("user_id", user.id).in("id", ids).returns<{ id: string }[]>(),
          sb.from("comment_upvotes").select("comment_id").eq("user_id", user.id).in("comment_id", ids).returns<{ comment_id: string }[]>(),
        ])
      : [{ data: [] as { id: string }[] }, { data: [] as { comment_id: string }[] }];
    return {
      available: true,
      comments,
      viewer: {
        signedIn: true,
        canPost: user.isProfileComplete && !user.isBanned,
        needsProfile: !user.isProfileComplete,
        isBanned: user.isBanned,
        isStaff: user.isStaff,
        ownIds: (own.data ?? []).map((r) => r.id),
        upvotedIds: (up.data ?? []).map((r) => r.comment_id),
      },
    };
  } catch (err) {
    console.error("discussion:", err instanceof Error ? err.message : err);
    return { available: false, reason: "error" };
  }
}

export type PostCommentResult =
  | { ok: true; held: boolean; message: string }
  | { ok: false; error: string; issues?: Issue[] };

export async function postTopicComment(input: { topicId: string; kind: string; body: string }): Promise<PostCommentResult> {
  if (!COMMUNITY_READY) return { ok: false, error: "Discussions aren't open yet." };
  if (!TOPIC_ID.test(String(input.topicId))) return { ok: false, error: "Topic not found." };
  // Topics live in the content files (in memory), so this check costs nothing.
  const topic = await prisma.topic.findUnique({ where: { id: input.topicId }, select: { id: true } });
  if (!topic) return { ok: false, error: "Topic not found." };
  const kind = (COMMENT_KINDS as readonly string[]).includes(input.kind) ? input.kind : "QUESTION";
  if (typeof input.body !== "string" || input.body.length > 20_000) return { ok: false, error: "That comment is too long." };

  try {
    const user = await currentMember();
    if (!user) return { ok: false, error: "Please sign in to join the discussion." };
    if (!user.isProfileComplete) return { ok: false, error: "Please finish setting up your profile first." };
    if (user.isBanned) return { ok: false, error: "Your account was suspended for breaking the community guidelines." };

    const result = checkPost(input.body, { minChars: COMMENT_MIN_CHARS, maxChars: COMMENT_MAX_CHARS });
    if (result.blocked.length) return { ok: false, error: "Your comment wasn't posted.", issues: result.blocked };
    const held = result.held.length > 0;

    const { data, error } = await db().rpc("insert_topic_comment", {
      p_user: user.id,
      p_topic: input.topicId,
      p_kind: kind,
      p_body: result.text,
      p_status: held ? "HELD_FOR_REVIEW" : "PUBLISHED",
      p_flags: result.held.map((h) => h.code),
      p_limit: COMMENTS_PER_24H,
    });
    if (error) throw new Error(error.message);
    if ((data as { limited: boolean }).limited) {
      return { ok: false, error: `You've reached the limit of ${COMMENTS_PER_24H} comments in 24 hours. Please try again later.` };
    }
    updateTag(commentsTag(input.topicId));
    return {
      ok: true,
      held,
      message: held ? `Saved, and waiting for a quick review before it appears. ${result.held.map((h) => h.message).join(" ")}` : "Posted.",
    };
  } catch (err) {
    console.error("discussion:", err instanceof Error ? err.message : err);
    return { ok: false, error: UNAVAILABLE };
  }
}

/** Authors delete their own comments; staff can delete any. */
export async function deleteTopicComment(commentId: string) {
  if (!COMMUNITY_READY) return { ok: false as const };
  try {
    const user = await currentMember();
    if (!user) return { ok: false as const };
    const sb = db();
    const { data: c } = await sb.from("topic_comments").select("id, user_id, topic_id").eq("id", String(commentId)).maybeSingle<{ id: string; user_id: string; topic_id: string }>();
    if (!c || (c.user_id !== user.id && !user.isStaff)) return { ok: false as const };
    await sb.from("topic_comments").delete().eq("id", c.id);
    updateTag(commentsTag(c.topic_id));
    return { ok: true as const };
  } catch {
    return { ok: false as const };
  }
}

export async function toggleCommentUpvote(commentId: string) {
  if (!COMMUNITY_READY) return { ok: false as const };
  try {
    const user = await currentMember();
    if (!user || !user.isProfileComplete || user.isBanned) return { ok: false as const };
    const sb = db();
    const { data: c } = await sb.from("topic_comments").select("id, topic_id, status").eq("id", String(commentId)).maybeSingle<{ id: string; topic_id: string; status: string }>();
    if (!c || c.status !== "PUBLISHED") return { ok: false as const };
    const { data: removed } = await sb.from("comment_upvotes").delete().eq("comment_id", c.id).eq("user_id", user.id).select("comment_id");
    const upvoted = !removed?.length;
    if (upvoted) await sb.from("comment_upvotes").upsert({ comment_id: c.id, user_id: user.id }, { ignoreDuplicates: true });
    updateTag(commentsTag(c.topic_id));
    return { ok: true as const, upvoted };
  } catch {
    return { ok: false as const };
  }
}
