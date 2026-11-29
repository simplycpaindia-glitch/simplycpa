"use client";

import { useCallback, useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { ThumbsUp, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/community/Avatar";
import { deleteTopicComment, loadDiscussion, postTopicComment, toggleCommentUpvote, type DiscussionState } from "@/lib/actions/topic-comments";
import { checkPost, type Issue } from "@/lib/community/moderation";
import { timeAgo } from "@/lib/community/time";
import {
  COMMENT_KIND_LABEL,
  COMMENT_KINDS,
  COMMENT_MAX_CHARS,
  COMMENT_MIN_CHARS,
  type CommentKindValue,
} from "@/lib/community/constants";

/**
 * A topic's discussion. The topic page itself is static; this loads after it opens, so
 * if the discussion service is slow or down only this box is affected.
 */
export function TopicDiscussion({ topicId, path }: { topicId: string; path: string }) {
  const [state, setState] = useState<DiscussionState | null>(null);

  const load = useCallback(() => {
    loadDiscussion(topicId)
      .then(setState)
      .catch(() => setState({ available: false, reason: "error" }));
  }, [topicId]);

  useEffect(() => {
    load();
  }, [load]);

  if (!state) return <p className="text-sm text-ink-400">Loading the discussion…</p>;
  if (!state.available) {
    return (
      <p className="rounded-xl border border-ink-950/10 bg-paper-100/60 p-4 text-sm text-ink-400">
        {state.reason === "off"
          ? "Discussions are opening soon."
          : "The discussion couldn't load just now. The study material, revision and questions on this page all work as usual. Please try again in a few minutes."}
      </p>
    );
  }

  const { viewer } = state;
  const login = `/login?callbackUrl=${encodeURIComponent(`${path}#discussion`)}`;
  const welcome = `/welcome?callbackUrl=${encodeURIComponent(`${path}#discussion`)}`;

  return (
    <div className="max-w-3xl">
      {!viewer.signedIn ? (
        <div className="mb-8 rounded-xl border border-ink-950/10 p-4 text-sm text-ink-400">
          <Button href={login} size="sm" variant="outline">Sign in</Button>{" "}
          to ask a question or share a tip. Reading is open to everyone.
        </div>
      ) : viewer.isBanned ? (
        <p className="mb-8 rounded-xl border border-signal-red/20 bg-signal-red/5 p-4 text-sm text-ink-800">
          Your account was suspended for breaking the <Link href="/community-guidelines" className="underline">community guidelines</Link>.
        </p>
      ) : viewer.needsProfile ? (
        <div className="mb-8 rounded-xl border border-ink-950/10 p-4 text-sm text-ink-400">
          <Button href={welcome} size="sm" variant="outline">Choose a username</Button>{" "}
          to join the discussion. Your email stays private.
        </div>
      ) : (
        <CommentForm topicId={topicId} onPosted={load} />
      )}

      <CommentList state={state} onChange={load} />
    </div>
  );
}

function CommentForm({ topicId, onPosted }: { topicId: string; onPosted: () => void }) {
  const [body, setBody] = useState("");
  const [kind, setKind] = useState<CommentKindValue>("QUESTION");
  const [issues, setIssues] = useState<Issue[]>([]);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const live = useMemo(() => checkPost(body, { minChars: COMMENT_MIN_CHARS, maxChars: COMMENT_MAX_CHARS }), [body]);
  const length = [...body].length;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    if (live.blocked.length) {
      setIssues(live.blocked);
      return;
    }
    startTransition(async () => {
      const res = await postTopicComment({ topicId, kind, body });
      if (!res.ok) {
        setIssues(res.issues ?? []);
        setMessage({ ok: false, text: res.error });
        return;
      }
      setBody("");
      setIssues([]);
      setMessage({ ok: true, text: res.message });
      onPosted();
    });
  }

  return (
    <form onSubmit={submit} className="mb-8 rounded-xl border border-ink-950/10 p-4">
      <div className="mb-3 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Type of comment">
        {COMMENT_KINDS.map((k) => (
          <button
            key={k}
            type="button"
            role="radio"
            aria-checked={kind === k}
            onClick={() => setKind(k)}
            className={cn("rounded-full px-3 py-1 text-xs font-medium", kind === k ? "bg-ink-950 text-paper-50" : "bg-paper-100 text-ink-400")}
          >
            {COMMENT_KIND_LABEL[k]}
          </button>
        ))}
      </div>
      <label htmlFor="comment-body" className="sr-only">Your comment</label>
      <textarea
        id="comment-body"
        value={body}
        onChange={(e) => {
          setBody(e.target.value);
          setIssues([]);
        }}
        placeholder="Ask a question, share a tip, or explain something that helped you…"
        rows={3}
        maxLength={COMMENT_MAX_CHARS + 200}
        className="w-full resize-y rounded-lg border border-ink-950/10 p-3 text-sm outline-none focus:border-ink-950/30"
      />
      {issues.length > 0 && (
        <ul role="alert" className="mt-2 space-y-1 rounded-lg bg-signal-red/10 px-3 py-2 text-sm text-signal-red">
          {issues.map((i) => <li key={i.code}>{i.message}</li>)}
        </ul>
      )}
      {message && !issues.length && (
        <p role="status" className={cn("mt-2 rounded-lg px-3 py-2 text-sm", message.ok ? "bg-signal-green/10 text-signal-green" : "bg-signal-red/10 text-signal-red")}>
          {message.text}
        </p>
      )}
      <div className="mt-2 flex items-center justify-between gap-3">
        <p className="text-xs text-ink-400">
          No links, contact details or real exam questions ·{" "}
          <Link href="/community-guidelines" className="underline">Guidelines</Link>
        </p>
        <div className="flex items-center gap-3">
          <span className={cn("text-xs tabular-nums", length > COMMENT_MAX_CHARS ? "text-signal-red" : "text-ink-400")}>
            {length}/{COMMENT_MAX_CHARS}
          </span>
          <Button size="sm" type="submit" disabled={pending || !body.trim()}>
            {pending ? "Posting…" : "Post"}
          </Button>
        </div>
      </div>
    </form>
  );
}

function CommentList({ state, onChange }: { state: Extract<DiscussionState, { available: true }>; onChange: () => void }) {
  const { comments, viewer } = state;
  const sorted = [...comments].sort((a, b) => {
    if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
    return b.upvotes - a.upvotes || a.createdAt.localeCompare(b.createdAt);
  });
  if (sorted.length === 0) return <p className="py-6 text-sm text-ink-400">No discussion yet. Be the first to ask something.</p>;
  return (
    <div className="flex flex-col divide-y divide-ink-950/10">
      {sorted.map((c) => (
        <CommentRow
          key={c.id}
          comment={c}
          canVote={viewer.signedIn && viewer.canPost}
          upvoted={viewer.signedIn && viewer.upvotedIds.includes(c.id)}
          canDelete={viewer.signedIn && (viewer.isStaff || viewer.ownIds.includes(c.id))}
          onChange={onChange}
        />
      ))}
    </div>
  );
}

function CommentRow({
  comment,
  canVote,
  upvoted,
  canDelete,
  onChange,
}: {
  comment: Extract<DiscussionState, { available: true }>["comments"][number];
  canVote: boolean;
  upvoted: boolean;
  canDelete: boolean;
  onChange: () => void;
}) {
  const [pending, startTransition] = useTransition();
  return (
    <div className="flex gap-3 py-4">
      <Avatar username={comment.username} size="sm" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-400">
          <Link href={`/what-i-studied/u/${comment.username}`} className="font-medium text-ink-950 hover:underline">@{comment.username}</Link>
          <Badge tone="neutral">{COMMENT_KIND_LABEL[comment.kind]}</Badge>
          {comment.isPinned && <Badge tone="gold">Pinned</Badge>}
          <time dateTime={comment.createdAt}>{timeAgo(comment.createdAt)}</time>
        </div>
        <p className="mt-1.5 whitespace-pre-wrap break-words text-sm leading-relaxed text-ink-800">{comment.body}</p>
        <div className="mt-2 flex items-center gap-3">
          <button
            type="button"
            disabled={pending || !canVote}
            aria-pressed={upvoted}
            onClick={() => startTransition(async () => {
              await toggleCommentUpvote(comment.id);
              onChange();
            })}
            className={cn("flex items-center gap-1 text-xs disabled:cursor-default", upvoted ? "text-gold-700" : "text-ink-400 hover:text-ink-800")}
          >
            <ThumbsUp className="size-3.5" /> {comment.upvotes}
          </button>
          {canDelete && (
            <button
              type="button"
              disabled={pending}
              onClick={() => {
                if (!window.confirm("Delete this comment?")) return;
                startTransition(async () => {
                  await deleteTopicComment(comment.id);
                  onChange();
                });
              }}
              className="flex items-center gap-1 text-xs text-ink-400 hover:text-signal-red"
            >
              <Trash2 className="size-3.5" /> Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
