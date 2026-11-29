"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Composer } from "@/components/community/Composer";
import { PostCard } from "@/components/community/PostCard";
import { getWallViewer, type WallViewer } from "@/lib/actions/wall";
import type { FeedPost } from "@/lib/community/queries";

/**
 * The public feed arrives already rendered (cached on the server). This adds the
 * visitor's own bits after the page is on screen: the composer, which posts they found
 * helpful, their own posts waiting for review, and their streak. If that request fails,
 * the feed is still there to read.
 */
export function WallClient({
  posts,
  emptyText,
  showComposer = true,
  sidebar,
  callbackPath,
}: {
  posts: FeedPost[];
  emptyText: string;
  showComposer?: boolean;
  sidebar?: React.ReactNode;
  callbackPath: string;
}) {
  const router = useRouter();
  const [viewer, setViewer] = useState<WallViewer | null>(null);
  const ids = posts.map((p) => p.id).join(",");

  const load = useCallback(() => {
    getWallViewer(ids ? ids.split(",") : [])
      .then(setViewer)
      .catch(() => setViewer({ signedIn: false, unavailable: true }));
  }, [ids]);

  useEffect(() => {
    load();
  }, [load]);

  const refresh = () => {
    router.refresh();
    load();
  };

  const member = viewer?.signedIn ? viewer : null;
  const canInteract = !!member?.isProfileComplete && !member.isBanned;
  const login = `/login?callbackUrl=${encodeURIComponent(callbackPath)}`;
  const welcome = `/welcome?callbackUrl=${encodeURIComponent(callbackPath)}`;
  const visibleIds = new Set(posts.map((p) => p.id));
  const pending = (member?.pending ?? []).filter((p) => !visibleIds.has(p.id));

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
      <div className="flex min-w-0 flex-col gap-4">
        {showComposer &&
          (viewer === null ? (
            <div className="h-28 animate-pulse rounded-xl border border-ink-950/10 bg-paper-50" aria-hidden />
          ) : !member ? (
            <div className="rounded-xl border border-ink-950/10 bg-paper-50 p-5">
              <p className="font-medium text-ink-950">Share your week with other CPA candidates</p>
              <p className="mt-1 text-sm text-ink-400">
                {"unavailable" in viewer && viewer.unavailable
                  ? "Posting is having trouble right now. You can still read the wall."
                  : "Reading is open to everyone. To post, sign in with Google or an email code. No password needed."}
              </p>
              <Button href={login} size="sm" className="mt-4">
                Sign in to post
              </Button>
            </div>
          ) : member.isBanned ? (
            <div className="rounded-xl border border-signal-red/20 bg-signal-red/5 p-5 text-sm text-ink-800">
              Your account can no longer post or react because it was suspended for breaking the{" "}
              <Link href="/community-guidelines" className="underline">community guidelines</Link>. You can still read the wall.
            </div>
          ) : !member.isProfileComplete ? (
            <div className="rounded-xl border border-ink-950/10 bg-paper-50 p-5">
              <p className="font-medium text-ink-950">
                {member.needsGuidelinesReaccept ? "Our community guidelines have been updated" : "One quick step before you post"}
              </p>
              <p className="mt-1 text-sm text-ink-400">
                {member.needsGuidelinesReaccept
                  ? "Please review and accept them to keep posting."
                  : "Pick a public username and confirm you're 18 or older. Your email stays private."}
              </p>
              <Button href={welcome} size="sm" className="mt-4">
                {member.needsGuidelinesReaccept ? "Review guidelines" : "Choose a username"}
              </Button>
            </div>
          ) : (
            <Composer username={member.username!} postsLeft={member.postsLeft} onPosted={refresh} />
          ))}

        {pending.map((p) => (
          <PostCard key={p.id} post={p} viewer={{ signedIn: true, canInteract, foundHelpful: false, isOwn: true }} onDeleted={refresh} />
        ))}

        {posts.length === 0 && pending.length === 0 ? (
          <div className="rounded-xl border border-dashed border-ink-950/15 p-10 text-center text-sm text-ink-400">{emptyText}</div>
        ) : (
          posts.map((p) => (
            <PostCard
              key={p.id}
              post={p}
              viewer={{
                signedIn: !!member,
                canInteract,
                foundHelpful: !!member?.helpfulIds.includes(p.id),
                isOwn: !!member?.ownIds.includes(p.id),
              }}
              onDeleted={refresh}
            />
          ))
        )}
      </div>

      <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
        {member?.stats && member.username && (
          <div className="rounded-xl border border-gold-400/50 bg-gold-500/5 p-5 text-sm">
            <p className="font-semibold text-ink-950">Your study streak</p>
            <p className="mt-2 font-display text-3xl font-medium text-ink-950">
              {member.stats.currentStreak} week{member.stats.currentStreak === 1 ? "" : "s"}
            </p>
            <p className="mt-1 text-ink-400">
              {member.stats.hoursThisWeek > 0 ? `${member.stats.hoursThisWeek} h logged this week · ` : ""}
              {member.stats.totalHours} h in total
            </p>
            <p className="mt-2 text-xs text-ink-400">Post at least once each week (Monday–Sunday, India time) to keep your streak going.</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium">
              <Link href={`/what-i-studied/u/${member.username}`} className="text-gold-700 hover:underline">Your profile →</Link>
              <Link href="/account" className="text-ink-400 hover:underline">Account</Link>
              {member.isStaff && <Link href="/admin/moderation" className="text-ink-400 hover:underline">Moderation</Link>}
            </div>
          </div>
        )}
        {sidebar}
      </aside>
    </div>
  );
}
