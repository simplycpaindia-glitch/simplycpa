"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BadgeCheck, Clock, Flag, Heart, Trash2 } from "lucide-react";
import { Avatar } from "@/components/community/Avatar";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { deleteOwnWallPost, reportWallPost, toggleHelpful } from "@/lib/actions/wall";
import { OFFICIAL_USERNAMES, REPORT_REASONS, REPORT_REASON_LABEL, TAG_LABEL, type ReportReasonValue } from "@/lib/community/constants";
import type { FeedPost } from "@/lib/community/queries";
import { timeAgo } from "@/lib/community/time";

const COLLAPSE_CHARS = 600;
const COLLAPSE_LINES = 10;

export type PostViewer = { signedIn: boolean; canInteract: boolean; foundHelpful: boolean; isOwn: boolean };

export function PostCard({ post, viewer, onDeleted }: { post: FeedPost; viewer: PostViewer; onDeleted?: () => void }) {
  const router = useRouter();
  const [expanded, setExpanded] = useState(false);
  // Optimistic local change, layered over what the server says (which arrives after load).
  const [override, setOverride] = useState<{ count: number; mine: boolean } | null>(null);
  const helpful = override ?? { count: post.helpfulCount, mine: viewer.foundHelpful };
  const setHelpful = setOverride;
  const [deleted, setDeleted] = useState(false);
  const [reporting, setReporting] = useState(false);
  const [reason, setReason] = useState<ReportReasonValue | "">("");
  const [details, setDetails] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const long = post.body.length > COLLAPSE_CHARS || post.body.split("\n").length > COLLAPSE_LINES;
  const shown = !long || expanded ? post.body : `${post.body.slice(0, COLLAPSE_CHARS).trimEnd()}…`;

  function requireAccount() {
    if (!viewer.signedIn) {
      router.push(`/login?callbackUrl=${encodeURIComponent("/what-i-studied")}`);
      return false;
    }
    if (!viewer.canInteract) {
      router.push(`/welcome?callbackUrl=${encodeURIComponent("/what-i-studied")}`);
      return false;
    }
    return true;
  }

  function onHelpful() {
    if (!requireAccount()) return;
    const next = { count: helpful.count + (helpful.mine ? -1 : 1), mine: !helpful.mine };
    setHelpful(next); // optimistic
    startTransition(async () => {
      const res = await toggleHelpful(post.id);
      if (!res.ok) {
        setHelpful(helpful);
        setNotice(res.error);
      }
    });
  }

  function onReport() {
    if (!reason) return;
    startTransition(async () => {
      const res = await reportWallPost({ postId: post.id, reason, details });
      setReporting(false);
      setReason("");
      setDetails("");
      setNotice(res.ok ? (res.alreadyReported ? "You've already reported this post." : "Thanks — a moderator will review it.") : res.error);
    });
  }

  function onDelete() {
    if (!window.confirm("Delete this post permanently? This can't be undone.")) return;
    startTransition(async () => {
      const res = await deleteOwnWallPost(post.id);
      if (!res.ok) setNotice(res.error);
      else {
        setDeleted(true);
        onDeleted?.();
      }
    });
  }

  if (deleted) return null;
  const isOwn = viewer.isOwn;

  return (
    <article className="rounded-xl border border-ink-950/10 bg-paper-50 p-4 shadow-[0_1px_2px_rgba(11,16,28,0.04)]">
      <header className="flex items-start gap-3">
        <Link href={`/what-i-studied/u/${post.username}`} aria-label={`@${post.username}'s posts`}>
          <Avatar username={post.username} />
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            <Link href={`/what-i-studied/u/${post.username}`} className="font-semibold text-ink-950 hover:underline">
              @{post.username}
            </Link>
            {OFFICIAL_USERNAMES.includes(post.username) && (
              <Badge tone="dark" className="gap-1">
                <BadgeCheck className="h-3 w-3" aria-hidden />
                Official
              </Badge>
            )}
            <span className="text-ink-400">·</span>
            <time dateTime={post.createdAt} title={new Date(post.createdAt).toLocaleString("en-IN")} className="text-ink-400" suppressHydrationWarning>
              {timeAgo(post.createdAt)}
            </time>
            {post.tag !== "GENERAL" && <Badge tone="gold">{TAG_LABEL[post.tag]}</Badge>}
            {post.studyHours !== null && (
              <Badge tone="neutral">
                <Clock className="mr-1 h-3 w-3" aria-hidden />
                {post.studyHours} h studied
              </Badge>
            )}
            {isOwn && post.status !== "PUBLISHED" && (
              <Badge tone="amber">{post.status === "HELD_FOR_REVIEW" ? "Waiting for review — only you can see this" : "Hidden after reports — under review"}</Badge>
            )}
          </div>
          <p className="mt-2 whitespace-pre-wrap break-words text-[15px] leading-relaxed text-ink-950">{shown}</p>
          {long && (
            <button type="button" onClick={() => setExpanded((v) => !v)} className="mt-1 text-sm font-medium text-gold-700 hover:underline">
              {expanded ? "Show less" : "Show more"}
            </button>
          )}
        </div>
      </header>

      <footer className="mt-3 flex items-center gap-1 border-t border-ink-950/5 pt-2 text-sm">
        <button
          type="button"
          onClick={onHelpful}
          disabled={pending || isOwn || post.status !== "PUBLISHED"}
          aria-pressed={helpful.mine}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 transition-colors disabled:cursor-default",
            helpful.mine ? "text-signal-red" : "text-ink-400 hover:bg-ink-950/5 hover:text-ink-950",
          )}
        >
          <Heart className={cn("h-4 w-4", helpful.mine && "fill-current")} aria-hidden />
          Helpful{helpful.count > 0 && <span className="tabular-nums">· {helpful.count}</span>}
        </button>

        <div className="ml-auto flex items-center gap-1">
          {isOwn ? (
            <button type="button" onClick={onDelete} disabled={pending} className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-ink-400 hover:bg-ink-950/5 hover:text-signal-red">
              <Trash2 className="h-4 w-4" aria-hidden /> Delete
            </button>
          ) : (
            <button
              type="button"
              onClick={() => requireAccount() && setReporting((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-ink-400 hover:bg-ink-950/5 hover:text-ink-950"
            >
              <Flag className="h-4 w-4" aria-hidden /> Report
            </button>
          )}
        </div>
      </footer>

      {reporting && (
        <div className="mt-3 rounded-lg border border-ink-950/10 bg-paper-100/60 p-3">
          <p className="text-sm font-medium text-ink-950">Why are you reporting this post?</p>
          <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
            {REPORT_REASONS.map((r) => (
              <label key={r} className="flex items-center gap-2 text-sm text-ink-800">
                <input type="radio" name={`reason-${post.id}`} value={r} checked={reason === r} onChange={() => setReason(r)} />
                {REPORT_REASON_LABEL[r]}
              </label>
            ))}
          </div>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            maxLength={500}
            rows={2}
            placeholder="Anything else a moderator should know? (optional, only staff see this)"
            className="mt-2 w-full rounded-md border border-ink-950/15 bg-paper-50 px-2.5 py-1.5 text-sm outline-none focus:border-ink-950/40"
          />
          <div className="mt-2 flex justify-end gap-2">
            <button type="button" onClick={() => setReporting(false)} className="px-3 py-1.5 text-sm text-ink-400 hover:text-ink-950">
              Cancel
            </button>
            <button
              type="button"
              onClick={onReport}
              disabled={!reason || pending}
              className="rounded-md bg-ink-950 px-3 py-1.5 text-sm font-medium text-paper-50 disabled:opacity-50"
            >
              Send report
            </button>
          </div>
        </div>
      )}

      {notice && <p className="mt-2 text-xs text-ink-400">{notice}</p>}
    </article>
  );
}
