import "server-only";
import { unstable_cache } from "next/cache";
import { db } from "@/lib/community/server";
import { computeStats, type StudyStats } from "@/lib/community/streaks";
import {
  COMMENT_KINDS,
  FEED_PAGE_SIZE,
  TRUST,
  type TrustLevel,
  JOURNAL_TAGS,
  POSTS_PER_24H,
  type CommentKindValue,
  type JournalTagValue,
} from "@/lib/community/constants";

/**
 * Reads for the study wall and topic comments. The public parts are cached (tags "wall"
 * and "comments:<topic>"), so a busy page doesn't turn into a busy database: Supabase is
 * asked at most about once a minute per page, and writes clear the cache straight away.
 */
const DAY_MS = 24 * 3_600_000;
export const WALL_TAG = "wall";
export const commentsTag = (topicId: string) => `comments:${topicId}`;

export type FeedPost = {
  id: string;
  body: string;
  tag: JournalTagValue;
  status: "PUBLISHED" | "HELD_FOR_REVIEW" | "HIDDEN_BY_REPORTS" | "REMOVED";
  username: string;
  createdAt: string;
  helpfulCount: number;
  studyHours: number | null;
};

export function parseTag(value: unknown): JournalTagValue | null {
  return typeof value === "string" && (JOURNAL_TAGS as readonly string[]).includes(value) ? (value as JournalTagValue) : null;
}

type PostRow = {
  id: string;
  body: string;
  tag: string;
  status: FeedPost["status"];
  created_at: string;
  study_hours: number | null;
  profiles: { username: string | null } | null;
  wall_reactions: { count: number }[];
};

function toFeedPost(r: PostRow): FeedPost {
  return {
    id: r.id,
    body: r.body,
    tag: parseTag(r.tag) ?? "GENERAL",
    status: r.status,
    username: r.profiles?.username ?? "member",
    createdAt: r.created_at,
    helpfulCount: r.wall_reactions?.[0]?.count ?? 0,
    studyHours: r.study_hours === null ? null : Number(r.study_hours),
  };
}

// Posts reach members directly (user_id) and indirectly through reactions and reports, so
// each join names the direct link; without it Supabase can't tell which one is meant.
const POST_SELECT = "id, body, tag, status, created_at, study_hours, profiles!wall_posts_user_id_fkey!inner(username, is_banned), wall_reactions(count)";

/** One page of published posts, newest first. `cursor` is the created_at of the last post shown. */
export const getFeedPage = unstable_cache(
  async (tag: JournalTagValue | null, cursor: string | null, username: string | null) => {
    let q = db()
      .from("wall_posts")
      .select(POST_SELECT)
      .eq("status", "PUBLISHED")
      .eq("profiles.is_banned", false)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(FEED_PAGE_SIZE + 1);
    if (tag) q = q.eq("tag", tag);
    if (username) q = q.eq("profiles.username", username);
    if (cursor) q = q.lt("created_at", cursor);
    const { data, error } = await q.returns<PostRow[]>();
    if (error) throw new Error(error.message);
    const rows = data ?? [];
    const page = rows.slice(0, FEED_PAGE_SIZE).map(toFeedPost);
    return { posts: page, nextCursor: rows.length > FEED_PAGE_SIZE ? page[page.length - 1]!.createdAt : null };
  },
  ["wall-feed"],
  { tags: [WALL_TAG], revalidate: 60 },
);

export type MemberProfile = { username: string; joined: string; postCount: number; helpfulReceived: number; stats: StudyStats; trusted: boolean };

export const getMemberProfile = unstable_cache(
  async (username: string): Promise<MemberProfile | null> => {
    const sb = db();
    const { data: user } = await sb
      .from("profiles")
      .select("id, username, created_at, is_banned")
      .eq("username", username)
      .maybeSingle<{ id: string; username: string; created_at: string; is_banned: boolean }>();
    if (!user || user.is_banned) return null;
    const { data: posts } = await sb
      .from("wall_posts")
      .select("created_at, study_hours, wall_reactions(count)")
      .eq("user_id", user.id)
      .eq("status", "PUBLISHED")
      .returns<{ created_at: string; study_hours: number | null; wall_reactions: { count: number }[] }[]>();
    const list = posts ?? [];
    const helpfulReceived = list.reduce((s, p) => s + (p.wall_reactions?.[0]?.count ?? 0), 0);
    const stats = computeStats(list.map((p) => ({ createdAt: new Date(p.created_at), studyHours: p.study_hours === null ? null : Number(p.study_hours) })));
    const trust = await getTrustLevel(user.id);
    return { username: user.username, joined: user.created_at, postCount: list.length, helpfulReceived, stats, trusted: trust === "TRUSTED" };
  },
  ["wall-member"],
  { tags: [WALL_TAG], revalidate: 300 },
);

// ── Trust levels ──
/**
 * Earned automatically from behaviour. Thresholds are published on the guidelines page.
 *   NEW      — everyone starts here.
 *   MEMBER   — account ≥ 3 days old, ≥ 2 published posts, nothing removed in 30 days.
 *   TRUSTED  — account ≥ 30 days old, ≥ 15 published posts, ≥ 10 "helpful" received,
 *              nothing removed in 90 days.
 * Only reports from MEMBER or TRUSTED accounts count towards auto-hiding a post.
 */
export { TRUST_LABEL, type TrustLevel } from "@/lib/community/constants";

export async function getTrustLevel(userId: string): Promise<TrustLevel> {
  const sb = db();
  const { data: user } = await sb.from("profiles").select("created_at, is_banned").eq("id", userId).maybeSingle<{ created_at: string; is_banned: boolean }>();
  if (!user || user.is_banned) return "NEW";
  const ageDays = (Date.now() - new Date(user.created_at).getTime()) / DAY_MS;
  if (ageDays < TRUST.MEMBER.minAgeDays) return "NEW";

  const since = (days: number) => new Date(Date.now() - days * DAY_MS).toISOString();
  const count = async (build: (q: ReturnType<typeof base>) => ReturnType<typeof base>) => (await build(base())).count ?? 0;
  const base = () => sb.from("wall_posts").select("id", { count: "exact", head: true }).eq("user_id", userId);
  const [published, removed30, removed90] = await Promise.all([
    count((q) => q.eq("status", "PUBLISHED")),
    count((q) => q.eq("status", "REMOVED").gte("reviewed_at", since(TRUST.MEMBER.cleanDays))),
    count((q) => q.eq("status", "REMOVED").gte("reviewed_at", since(TRUST.TRUSTED.cleanDays))),
  ]);
  if (published < TRUST.MEMBER.minPublished || removed30 > 0) return "NEW";
  if (ageDays >= TRUST.TRUSTED.minAgeDays && published >= TRUST.TRUSTED.minPublished && removed90 === 0) {
    const { data } = await sb
      .from("wall_posts")
      .select("wall_reactions(count)")
      .eq("user_id", userId)
      .eq("status", "PUBLISHED")
      .returns<{ wall_reactions: { count: number }[] }[]>();
    const helpful = (data ?? []).reduce((s, p) => s + (p.wall_reactions?.[0]?.count ?? 0), 0);
    if (helpful >= TRUST.TRUSTED.minHelpful) return "TRUSTED";
  }
  return "MEMBER";
}

// ── The signed-in member's own view (never cached) ──
export async function getViewerWallState(userId: string, postIds: string[]) {
  const sb = db();
  const since24h = new Date(Date.now() - DAY_MS).toISOString();
  const ids = postIds.filter((id) => /^[0-9a-f-]{36}$/i.test(id)).slice(0, 50);
  const [reacted, recent, pending, own, mine] = await Promise.all([
    ids.length
      ? sb.from("wall_reactions").select("post_id").eq("user_id", userId).in("post_id", ids).returns<{ post_id: string }[]>()
      : Promise.resolve({ data: [] as { post_id: string }[] }),
    sb.from("wall_posts").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("created_at", since24h),
    sb
      .from("wall_posts")
      .select(POST_SELECT)
      .eq("user_id", userId)
      .in("status", ["HELD_FOR_REVIEW", "HIDDEN_BY_REPORTS"])
      .order("created_at", { ascending: false })
      .limit(5)
      .returns<PostRow[]>(),
    ids.length ? sb.from("wall_posts").select("id").eq("user_id", userId).in("id", ids).returns<{ id: string }[]>() : Promise.resolve({ data: [] as { id: string }[] }),
    sb.from("wall_posts").select("created_at, study_hours").eq("user_id", userId).eq("status", "PUBLISHED").returns<{ created_at: string; study_hours: number | null }[]>(),
  ]);
  return {
    helpfulIds: (reacted.data ?? []).map((r) => r.post_id),
    ownIds: (own.data ?? []).map((r) => r.id),
    postsLeft: Math.max(0, POSTS_PER_24H - (recent.count ?? 0)),
    pending: (pending.data ?? []).map(toFeedPost),
    stats: computeStats((mine.data ?? []).map((p) => ({ createdAt: new Date(p.created_at), studyHours: p.study_hours === null ? null : Number(p.study_hours) }))),
  };
}

// ── Topic comments ──
export type TopicComment = {
  id: string;
  kind: CommentKindValue;
  body: string;
  username: string;
  createdAt: string;
  isPinned: boolean;
  upvotes: number;
};

export function getTopicComments(topicId: string): Promise<TopicComment[]> {
  return unstable_cache(
    async () => {
      const { data, error } = await db()
        .from("topic_comments")
        .select("id, kind, body, created_at, is_pinned, profiles!topic_comments_user_id_fkey!inner(username, is_banned), comment_upvotes(count)")
        .eq("topic_id", topicId)
        .eq("status", "PUBLISHED")
        .eq("profiles.is_banned", false)
        .order("created_at", { ascending: true })
        .limit(200)
        .returns<
          { id: string; kind: string; body: string; created_at: string; is_pinned: boolean; profiles: { username: string | null }; comment_upvotes: { count: number }[] }[]
        >();
      if (error) throw new Error(error.message);
      return (data ?? []).map((c) => ({
        id: c.id,
        kind: (COMMENT_KINDS as readonly string[]).includes(c.kind) ? (c.kind as CommentKindValue) : "QUESTION",
        body: c.body,
        username: c.profiles?.username ?? "member",
        createdAt: c.created_at,
        isPinned: c.is_pinned,
        upvotes: c.comment_upvotes?.[0]?.count ?? 0,
      }));
    },
    ["topic-comments", topicId],
    { tags: [commentsTag(topicId)], revalidate: 300 },
  )();
}
