import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/community/Avatar";
import { WallClient } from "@/components/community/WallClient";
import { CommunityNotice } from "@/components/community/CommunityNotice";
import { formatDate } from "@/lib/utils";
import { COMMUNITY_READY } from "@/lib/community/server";
import { getFeedPage, getMemberProfile, TRUST_LABEL } from "@/lib/community/queries";
import { normaliseUsername } from "@/lib/community/moderation";
import { OFFICIAL_USERNAMES } from "@/lib/community/constants";

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-ink-950/10 bg-paper-50 p-3">
      <dt className="text-xs text-ink-400">{label}</dt>
      <dd className="mt-1 font-display text-xl font-medium text-ink-950">{value}</dd>
    </div>
  );
}

export async function generateMetadata({ params }: PageProps<"/what-i-studied/u/[username]">): Promise<Metadata> {
  const { username } = await params;
  const name = normaliseUsername(decodeURIComponent(username));
  return {
    title: `@${name} — What I Studied This Week`,
    // Members' study logs shouldn't surface in search results by name.
    robots: { index: false, follow: true },
    alternates: { canonical: `/what-i-studied/u/${name}` },
  };
}

export default async function MemberPage({ params, searchParams }: PageProps<"/what-i-studied/u/[username]">) {
  const { username: raw } = await params;
  const { cursor: rawCursor } = await searchParams;
  const username = normaliseUsername(decodeURIComponent(raw));
  if (!/^[a-z0-9_]{3,20}$/.test(username)) notFound();
  const cursor = typeof rawCursor === "string" && !Number.isNaN(Date.parse(rawCursor)) ? rawCursor : null;

  let data: { profile: Awaited<ReturnType<typeof getMemberProfile>>; feed: Awaited<ReturnType<typeof getFeedPage>> } | null = null;
  if (COMMUNITY_READY) {
    try {
      const [profile, feed] = await Promise.all([getMemberProfile(username), getFeedPage(null, cursor, username)]);
      data = { profile, feed };
    } catch (err) {
      console.error("member page:", err instanceof Error ? err.message : err);
    }
  }
  if (data && !data.profile) notFound();

  return (
    <div className="bg-paper-100/50">
      <Container className="max-w-4xl py-10 sm:py-14">
        <Link href="/what-i-studied" className="text-sm text-ink-400 hover:text-ink-950">
          ← What I Studied This Week
        </Link>
        {!data || !data.profile ? (
          <CommunityNotice kind={COMMUNITY_READY ? "error" : "off"} className="mt-6" />
        ) : (
          <>
            <div className="mt-6 flex items-center gap-4 rounded-xl border border-ink-950/10 bg-paper-50 p-5">
              <Avatar username={data.profile.username} size="lg" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-2xl font-medium text-ink-950">@{data.profile.username}</h1>
                  {OFFICIAL_USERNAMES.includes(data.profile.username) ? (
                    <Badge tone="dark">Official</Badge>
                  ) : (
                    data.profile.trusted && <Badge tone="green">{TRUST_LABEL.TRUSTED}</Badge>
                  )}
                </div>
                {OFFICIAL_USERNAMES.includes(data.profile.username) && (
                  <p className="mt-1 text-sm text-ink-800">
                    SimplyCPA&apos;s own account: short explainers of key CPA concepts. Not a candidate&apos;s study log.
                  </p>
                )}
                <p className="mt-1 text-sm text-ink-400">
                  Joined {formatDate(data.profile.joined)} · {data.profile.postCount} post{data.profile.postCount === 1 ? "" : "s"} ·{" "}
                  {data.profile.helpfulReceived} found helpful
                </p>
              </div>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Stat label="Current streak" value={`${data.profile.stats.currentStreak} week${data.profile.stats.currentStreak === 1 ? "" : "s"}`} />
              <Stat label="Longest streak" value={`${data.profile.stats.longestStreak} week${data.profile.stats.longestStreak === 1 ? "" : "s"}`} />
              <Stat label="Weeks active" value={String(data.profile.stats.weeksActive)} />
              <Stat label="Hours logged" value={`${data.profile.stats.totalHours} h`} />
            </dl>

            <WallClient posts={data.feed.posts} callbackPath={`/what-i-studied/u/${username}`} emptyText="No posts yet." showComposer={false} />
            {data.feed.nextCursor && (
              <p className="mt-4">
                <Link href={`/what-i-studied/u/${username}?cursor=${encodeURIComponent(data.feed.nextCursor)}`} className="text-sm font-medium text-ink-800 hover:underline">
                  Older posts →
                </Link>
              </p>
            )}
          </>
        )}
      </Container>
    </div>
  );
}
