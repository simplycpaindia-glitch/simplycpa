import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { WallClient } from "@/components/community/WallClient";
import { CommunityNotice } from "@/components/community/CommunityNotice";
import { cn } from "@/lib/utils";
import { COMMUNITY_READY } from "@/lib/community/server";
import { getFeedPage, parseTag, type FeedPost } from "@/lib/community/queries";
import { JOURNAL_TAGS, POST_MAX_CHARS, POSTS_PER_24H, REPORTS_TO_HIDE, TAG_LABEL } from "@/lib/community/constants";

export async function generateMetadata({ searchParams }: PageProps<"/what-i-studied">): Promise<Metadata> {
  const { cursor } = await searchParams;
  return {
    title: "What I Studied This Week — CPA Study Wall",
    description:
      "A text-only wall where CPA candidates share what they studied this week, what clicked, what didn't, and lessons from their exams.",
    alternates: { canonical: "/what-i-studied" },
    // Paginated pages are for readers, not search results.
    robots: cursor ? { index: false, follow: true } : undefined,
  };
}

export default async function WhatIStudiedPage({ searchParams }: PageProps<"/what-i-studied">) {
  const params = await searchParams;
  const tag = parseTag(params.tag);
  const cursor = typeof params.cursor === "string" && !Number.isNaN(Date.parse(params.cursor)) ? params.cursor : null;

  let feed: { posts: FeedPost[]; nextCursor: string | null } | null = null;
  if (COMMUNITY_READY) {
    try {
      feed = await getFeedPage(tag, cursor, null);
    } catch (err) {
      console.error("study wall feed:", err instanceof Error ? err.message : err);
    }
  }

  const qs = (next: Record<string, string | null>) => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries({ tag, ...next })) if (v) p.set(k, v);
    const s = p.toString();
    return s ? `/what-i-studied?${s}` : "/what-i-studied";
  };

  return (
    <div className="bg-paper-100/50">
      <Container className="py-10 sm:py-14">
        <header className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-700">Study wall</p>
          <h1 className="mt-2 font-display text-3xl font-medium text-ink-950 sm:text-4xl">What I Studied This Week</h1>
          <p className="mt-3 leading-relaxed text-ink-400">
            Share what you covered, what finally clicked, what tripped you up, and, after your exam, what you&apos;d tell
            the next candidate. Text only, kind words, no exam questions.
          </p>
        </header>

        {!COMMUNITY_READY ? (
          <CommunityNotice kind="off" className="mt-8" />
        ) : !feed ? (
          <CommunityNotice kind="error" className="mt-8" />
        ) : (
          <>
            <nav aria-label="Filter by topic" className="mt-8 flex flex-wrap gap-1.5">
              <FilterChip href={qs({ tag: null, cursor: null })} active={!tag} label="All" />
              {JOURNAL_TAGS.map((t) => (
                <FilterChip key={t} href={qs({ tag: t, cursor: null })} active={tag === t} label={TAG_LABEL[t]} />
              ))}
            </nav>
            <WallClient
              posts={feed.posts}
              callbackPath="/what-i-studied"
              emptyText={`${tag ? `No ${TAG_LABEL[tag]} posts yet.` : "No posts yet."} Be the first to share what you studied this week.`}
              sidebar={<Sidebar />}
            />
            <div className="mt-6 flex justify-between lg:mr-[304px]">
              {cursor ? (
                <Link href={qs({ cursor: null })} className="text-sm font-medium text-ink-800 hover:underline">
                  ← Newest posts
                </Link>
              ) : (
                <span />
              )}
              {feed.nextCursor && (
                <Link href={qs({ cursor: feed.nextCursor })} className="text-sm font-medium text-ink-800 hover:underline">
                  Older posts →
                </Link>
              )}
            </div>
          </>
        )}
      </Container>
    </div>
  );
}

function Sidebar() {
  return (
    <>
      <div className="rounded-xl border border-ink-950/10 bg-paper-50 p-5 text-sm">
        <p className="font-semibold text-ink-950">How this wall works</p>
        <ul className="mt-3 space-y-2 text-ink-800">
          <li><strong>Text only</strong>: no photos, videos or files.</li>
          <li><strong>Up to {POSTS_PER_24H} posts</strong> in any 24 hours, up to {POST_MAX_CHARS.toLocaleString("en-IN")} characters each.</li>
          <li><strong>No links</strong>, email addresses or phone numbers.</li>
          <li><strong>Never share real exam questions</strong>. Every candidate agrees to keep them confidential.</li>
          <li>Every post is <strong>checked automatically</strong> for explicit, abusive and spam content. A few are held for a quick human review.</li>
          <li>Posts reported by {REPORTS_TO_HIDE} established members are hidden until a moderator reviews them.</li>
        </ul>
        <Link href="/community-guidelines" className="mt-4 inline-block font-medium text-gold-700 hover:underline">
          Read the full guidelines →
        </Link>
      </div>
      <div className="rounded-xl border border-ink-950/10 bg-paper-50 p-5 text-sm text-ink-800">
        <p className="font-semibold text-ink-950">Ideas for your post</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-4">
          <li>The topic that finally clicked, and why</li>
          <li>How many hours you managed, and how</li>
          <li>A mistake you&apos;ll avoid next time</li>
          <li>After your exam: what you&apos;d tell your past self</li>
        </ul>
      </div>
    </>
  );
}

function FilterChip({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-full px-3 py-1 text-xs font-medium transition-colors",
        active ? "bg-ink-950 text-paper-50" : "bg-paper-50 text-ink-800 ring-1 ring-ink-950/10 hover:bg-paper-200",
      )}
    >
      {label}
    </Link>
  );
}
