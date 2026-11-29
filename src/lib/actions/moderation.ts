"use server";

import { revalidatePath, updateTag } from "next/cache";
import { currentMember, db, logModeration } from "@/lib/community/server";
import { commentsTag, WALL_TAG } from "@/lib/community/queries";
import { cleanPostText } from "@/lib/community/moderation";

/** Moderator actions for the study wall and topic comments. Staff only. */
async function requireStaff() {
  const user = await currentMember();
  if (!user?.isStaff) throw new Error("Forbidden");
  return user;
}

function refresh() {
  updateTag(WALL_TAG);
  revalidatePath("/admin/moderation");
}

async function closeReports(postId: string) {
  await db().from("wall_reports").update({ resolved_at: new Date().toISOString() }).eq("post_id", postId).is("resolved_at", null);
}

/** Publish a held or report-hidden post and close its open reports. */
export async function approveWallPost(postId: string) {
  const staff = await requireStaff();
  await db().from("wall_posts").update({ status: "PUBLISHED", reviewed_at: new Date().toISOString(), reviewed_by: staff.id }).eq("id", postId);
  await closeReports(postId);
  await logModeration({ actorId: staff.id, action: "wall.approve", entityType: "wall_post", entityId: postId });
  refresh();
}

export async function removeWallPost(postId: string, note?: string) {
  const staff = await requireStaff();
  await db().from("wall_posts").update({ status: "REMOVED", reviewed_at: new Date().toISOString(), reviewed_by: staff.id }).eq("id", postId);
  await closeReports(postId);
  await logModeration({ actorId: staff.id, action: "wall.remove", entityType: "wall_post", entityId: postId, note: note ? cleanPostText(note).slice(0, 500) : null });
  refresh();
}

/** Close reports without changing the post (the reports were mistaken). */
export async function dismissWallReports(postId: string) {
  const staff = await requireStaff();
  await closeReports(postId);
  await db().from("wall_posts").update({ status: "PUBLISHED", reviewed_at: new Date().toISOString(), reviewed_by: staff.id }).eq("id", postId).eq("status", "HIDDEN_BY_REPORTS");
  await logModeration({ actorId: staff.id, action: "wall.dismiss_reports", entityType: "wall_post", entityId: postId });
  refresh();
}

/** Suspend a member from posting, reacting and commenting, and take down their visible posts. */
export async function suspendMember(userId: string, reason: string) {
  const staff = await requireStaff();
  const sb = db();
  const { data: target } = await sb.from("profiles").select("role").eq("id", userId).maybeSingle<{ role: string }>();
  if (!target) throw new Error("Member not found");
  if (target.role !== "STUDENT") throw new Error("Staff accounts can't be suspended here.");
  const cleanReason = cleanPostText(reason || "Broke the community guidelines").slice(0, 300);
  const now = new Date().toISOString();
  await sb.from("profiles").update({ is_banned: true, banned_at: now, banned_reason: cleanReason }).eq("id", userId);
  await sb.from("wall_posts").update({ status: "REMOVED", reviewed_at: now, reviewed_by: staff.id }).eq("user_id", userId).neq("status", "REMOVED");
  await sb.from("topic_comments").update({ status: "REMOVED" }).eq("user_id", userId).neq("status", "REMOVED");
  await logModeration({ actorId: staff.id, action: "member.suspend", entityType: "profile", entityId: userId, note: cleanReason });
  refresh();
}

export async function liftSuspension(userId: string) {
  const staff = await requireStaff();
  await db().from("profiles").update({ is_banned: false, banned_at: null, banned_reason: null }).eq("id", userId);
  await logModeration({ actorId: staff.id, action: "member.unsuspend", entityType: "profile", entityId: userId });
  refresh();
}

export async function moderateComment(commentId: string, action: "approve" | "remove" | "pin" | "unpin") {
  const staff = await requireStaff();
  const sb = db();
  const { data: c } = await sb.from("topic_comments").select("topic_id").eq("id", commentId).maybeSingle<{ topic_id: string }>();
  if (!c) return;
  const patch =
    action === "approve" ? { status: "PUBLISHED" } : action === "remove" ? { status: "REMOVED" } : { is_pinned: action === "pin" };
  await sb.from("topic_comments").update(patch).eq("id", commentId);
  await logModeration({ actorId: staff.id, action: `comment.${action}`, entityType: "topic_comment", entityId: commentId });
  updateTag(commentsTag(c.topic_id));
  revalidatePath("/admin/moderation");
}
