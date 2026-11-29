"use client";

import { useTransition } from "react";
import {
  approveWallPost,
  dismissWallReports,
  liftSuspension,
  moderateComment,
  removeWallPost,
  suspendMember,
} from "@/lib/actions/moderation";

const btn = "rounded-md px-2.5 py-1 text-xs font-medium disabled:opacity-50";

export function PostModerationButtons({ postId, authorId, status, hasReports }: { postId: string; authorId: string; status: string; hasReports: boolean }) {
  const [pending, start] = useTransition();
  return (
    <div className="flex flex-wrap gap-2">
      {status !== "PUBLISHED" && (
        <button type="button" disabled={pending} onClick={() => start(() => approveWallPost(postId))} className={`${btn} bg-signal-green text-paper-50`}>
          Approve &amp; publish
        </button>
      )}
      {status === "PUBLISHED" && hasReports && (
        <button type="button" disabled={pending} onClick={() => start(() => dismissWallReports(postId))} className={`${btn} bg-paper-200 text-ink-800`}>
          Dismiss reports
        </button>
      )}
      {status !== "REMOVED" && (
        <button
          type="button"
          disabled={pending}
          onClick={() => {
            const note = window.prompt("Reason for removal (optional, kept in the moderation log):") ?? undefined;
            start(() => removeWallPost(postId, note));
          }}
          className={`${btn} bg-signal-red text-paper-50`}
        >
          Remove
        </button>
      )}
      <SuspendButton userId={authorId} />
    </div>
  );
}

export function SuspendButton({ userId }: { userId: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        const reason = window.prompt("Suspend this member? Their posts and comments will be taken down. Reason:");
        if (reason !== null) start(() => suspendMember(userId, reason));
      }}
      className={`${btn} border border-signal-red/40 text-signal-red`}
    >
      Suspend author
    </button>
  );
}

export function LiftSuspensionButton({ userId }: { userId: string }) {
  const [pending, start] = useTransition();
  return (
    <button type="button" disabled={pending} onClick={() => start(() => liftSuspension(userId))} className={`${btn} bg-paper-200 text-ink-800`}>
      Lift suspension
    </button>
  );
}

export function CommentModerationButtons({ commentId, status, isPinned }: { commentId: string; status: string; isPinned: boolean }) {
  const [pending, start] = useTransition();
  return (
    <div className="flex flex-wrap gap-2">
      {status !== "PUBLISHED" && (
        <button type="button" disabled={pending} onClick={() => start(() => moderateComment(commentId, "approve"))} className={`${btn} bg-signal-green text-paper-50`}>
          Approve
        </button>
      )}
      {status === "PUBLISHED" && (
        <button type="button" disabled={pending} onClick={() => start(() => moderateComment(commentId, isPinned ? "unpin" : "pin"))} className={`${btn} bg-paper-200 text-ink-800`}>
          {isPinned ? "Unpin" : "Pin"}
        </button>
      )}
      {status !== "REMOVED" && (
        <button type="button" disabled={pending} onClick={() => start(() => moderateComment(commentId, "remove"))} className={`${btn} bg-signal-red text-paper-50`}>
          Remove
        </button>
      )}
    </div>
  );
}
