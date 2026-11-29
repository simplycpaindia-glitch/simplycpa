import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { CommunityNotice } from "@/components/community/CommunityNotice";
import {
  CommentModerationButtons,
  LiftSuspensionButton,
  PostModerationButtons,
  SuspendButton,
} from "@/components/community/ModerationButtons";
import { COMMUNITY_READY, currentMember, db, type CommunityUser } from "@/lib/community/server";
import { COMMENT_KIND_LABEL, REPORT_REASON_LABEL, TAG_LABEL, type CommentKindValue, type JournalTagValue, type ReportReasonValue } from "@/lib/community/constants";
import { prisma } from "@/lib/prisma";
import { daysAgo } from "@/lib/utils";

export const metadata: Metadata = { title: "Moderation", robots: { index: false, follow: false } };

const ist = (d: string) => new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

const FLAG_LABEL: Record<string, string> = {
  EXAM_DISCLOSURE: "May disclose exam questions",
  SENSITIVE_WORD: "Contains a word checked by hand",
  WELLBEING: "Self-harm language: consider reaching out",
};

type QueuePost = {
  id: string; user_id: string; body: string; tag: string; status: string; flag_reasons: string[]; created_at: string;
  profiles: { username: string | null }; wall_reports: { reason: string; details: string | null; created_at: string; resolved_at: string | null }[];
};

export default async function ModerationPage() {
  if (!COMMUNITY_READY) return <div className="p-8"><CommunityNotice kind="off" /></div>;
  let me: CommunityUser | null = null;
  try {
    me = await currentMember();
  } catch {
    return <div className="p-8"><CommunityNotice kind="error" /></div>;
  }
  if (!me) redirect("/login?callbackUrl=/admin/moderation");
  if (!me.isStaff) notFound();

  const sb = db();
  const since7 = daysAgo(7).toISOString();
  const postCols = "id, user_id, body, tag, status, flag_reasons, created_at, profiles!wall_posts_user_id_fkey!inner(username), wall_reports(reason, details, created_at, resolved_at)";
  const [queue, recent, comments, blocked, banned, counts] = await Promise.all([
    sb.from("wall_posts").select(postCols).in("status", ["HELD_FOR_REVIEW", "HIDDEN_BY_REPORTS"]).order("created_at").returns<QueuePost[]>(),
    sb.from("wall_posts").select(postCols).eq("status", "PUBLISHED").order("created_at", { ascending: false }).limit(30).returns<QueuePost[]>(),
    sb
      .from("topic_comments")
      .select("id, user_id, topic_id, kind, body, status, is_pinned, flag_reasons, created_at, profiles!topic_comments_user_id_fkey!inner(username)")
      .neq("status", "REMOVED")
      .order("created_at", { ascending: false })
      .limit(60)
      .returns<{ id: string; user_id: string; topic_id: string; kind: string; body: string; status: string; is_pinned: boolean; flag_reasons: string[]; created_at: string; profiles: { username: string | null } }[]>(),
    sb
      .from("wall_blocked_attempts")
      .select("id, reasons, excerpt, created_at, profiles!wall_blocked_attempts_user_id_fkey!inner(username)")
      .gte("created_at", since7)
      .order("created_at", { ascending: false })
      .limit(50)
      .returns<{ id: string; reasons: string[]; excerpt: string; created_at: string; profiles: { username: string | null } }[]>(),
    sb.from("profiles").select("id, username, banned_at, banned_reason").eq("is_banned", true).returns<{ id: string; username: string | null; banned_at: string | null; banned_reason: string | null }[]>(),
    Promise.all([
      sb.from("wall_posts").select("id", { count: "exact", head: true }).eq("status", "PUBLISHED"),
      sb.from("profiles").select("id", { count: "exact", head: true }).not("username", "is", null),
      sb.from("topic_comments").select("id", { count: "exact", head: true }).eq("status", "PUBLISHED"),
    ]),
  ]);

  const heldComments = (comments.data ?? []).filter((c) => c.status === "HELD_FOR_REVIEW");
  const liveComments = (comments.data ?? []).filter((c) => c.status === "PUBLISHED");
  const topicIds = [...new Set((comments.data ?? []).map((c) => c.topic_id))];
  const topics = await prisma.topic.findMany({ where: { id: { in: topicIds } }, select: { id: true, slug: true, title: true, subject: { select: { slug: true, shortName: true } } } });
  const topicById = new Map(topics.map((t) => [t.id, t]));
  const openReports = (p: QueuePost) => p.wall_reports.filter((r) => !r.resolved_at);

  const CommentItem = ({ c }: { c: NonNullable<typeof comments.data>[number] }) => {
    const t = topicById.get(c.topic_id);
    return (
      <div className="rounded-lg border border-ink-950/10 bg-paper-50 p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-400">
          <strong className="text-ink-950">@{c.profiles.username}</strong>
          <span>· {ist(c.created_at)}</span>
          <Badge>{COMMENT_KIND_LABEL[c.kind as CommentKindValue] ?? c.kind}</Badge>
          {t && <Link href={`/cpa/${t.subject.slug}/${t.slug}#discussion`} className="underline">{t.subject.shortName}: {t.title}</Link>}
          {c.is_pinned && <Badge tone="gold">Pinned</Badge>}
        </div>
        {c.flag_reasons.length > 0 && <p className="mt-2 text-xs font-medium text-signal-amber">{c.flag_reasons.map((f) => FLAG_LABEL[f] ?? f).join(" · ")}</p>}
        <p className="mt-2 whitespace-pre-wrap break-words text-sm text-ink-950">{c.body}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <CommentModerationButtons commentId={c.id} status={c.status} isPinned={c.is_pinned} />
          <SuspendButton userId={c.user_id} />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-paper-100 p-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/what-i-studied" className="text-sm text-ink-400 hover:text-ink-950">← Study wall</Link>
        <h1 className="mt-4 font-display text-3xl font-medium">Moderation</h1>
        <p className="mt-2 text-sm text-ink-400">
          {counts[0].count ?? 0} published posts · {counts[2].count ?? 0} topic comments · {counts[1].count ?? 0} members with a username. Times in IST.
        </p>

        <Section title={`Posts needing review (${queue.data?.length ?? 0})`}>
          {!queue.data?.length && <Empty>Nothing waiting. Held and report-hidden posts appear here.</Empty>}
          {queue.data?.map((p) => (
            <div key={p.id} className="rounded-lg border border-ink-950/10 bg-paper-50 p-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-ink-400">
                <strong className="text-ink-950">@{p.profiles.username}</strong>
                <span>· {ist(p.created_at)}</span>
                <Badge tone="amber">{p.status === "HELD_FOR_REVIEW" ? "Held by automatic check" : "Hidden after reports"}</Badge>
                <Badge>{TAG_LABEL[p.tag as JournalTagValue] ?? p.tag}</Badge>
              </div>
              {p.flag_reasons.length > 0 && <p className="mt-2 text-xs font-medium text-signal-amber">{p.flag_reasons.map((f) => FLAG_LABEL[f] ?? f).join(" · ")}</p>}
              <p className="mt-2 whitespace-pre-wrap break-words text-sm text-ink-950">{p.body}</p>
              {openReports(p).length > 0 && (
                <ul className="mt-2 space-y-1 rounded-md bg-signal-red/5 p-2 text-xs text-ink-800">
                  {openReports(p).map((r, i) => (
                    <li key={i}>
                      <strong>{REPORT_REASON_LABEL[r.reason as ReportReasonValue] ?? r.reason}</strong>
                      {r.details && <> — {r.details}</>} <span className="text-ink-400">({ist(r.created_at)})</span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-3"><PostModerationButtons postId={p.id} authorId={p.user_id} status={p.status} hasReports={openReports(p).length > 0} /></div>
            </div>
          ))}
        </Section>

        <Section title={`Comments needing review (${heldComments.length})`}>
          {heldComments.length === 0 && <Empty>Nothing waiting.</Empty>}
          {heldComments.map((c) => <CommentItem key={c.id} c={c} />)}
        </Section>

        <Section title="Recently published posts">
          {!recent.data?.length && <Empty>No posts yet.</Empty>}
          {recent.data?.map((p) => (
            <div key={p.id} className="rounded-lg border border-ink-950/10 bg-paper-50 p-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-ink-400">
                <strong className="text-ink-950">@{p.profiles.username}</strong>
                <span>· {ist(p.created_at)}</span>
                {openReports(p).length > 0 && <Badge tone="red">{openReports(p).length} open report(s)</Badge>}
              </div>
              <p className="mt-2 line-clamp-4 whitespace-pre-wrap break-words text-sm text-ink-950">{p.body}</p>
              <div className="mt-3"><PostModerationButtons postId={p.id} authorId={p.user_id} status={p.status} hasReports={openReports(p).length > 0} /></div>
            </div>
          ))}
        </Section>

        <Section title="Recent topic comments">
          {liveComments.length === 0 && <Empty>No comments yet.</Empty>}
          {liveComments.map((c) => <CommentItem key={c.id} c={c} />)}
        </Section>

        <Section title="Rejected by automatic checks (last 7 days)">
          {!blocked.data?.length && <Empty>None.</Empty>}
          {!!blocked.data?.length && (
            <table className="w-full text-left text-xs">
              <thead className="text-ink-400"><tr><th className="py-1">When</th><th>Member</th><th>Reasons</th><th>Excerpt</th></tr></thead>
              <tbody className="divide-y divide-ink-950/5">
                {blocked.data.map((b) => (
                  <tr key={b.id} className="align-top">
                    <td className="whitespace-nowrap py-1.5 pr-3">{ist(b.created_at)}</td>
                    <td className="pr-3">@{b.profiles.username ?? "—"}</td>
                    <td className="pr-3">{b.reasons.join(", ")}</td>
                    <td className="max-w-xs break-words text-ink-400">{b.excerpt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Section>

        <Section title={`Suspended members (${banned.data?.length ?? 0})`}>
          {!banned.data?.length && <Empty>None.</Empty>}
          {banned.data?.map((u) => (
            <div key={u.id} className="flex items-center justify-between gap-4 rounded-lg border border-ink-950/10 bg-paper-50 p-3 text-sm">
              <span>
                @{u.username ?? "—"}
                <span className="block text-xs text-ink-400">{u.banned_at ? ist(u.banned_at) : ""} — {u.banned_reason}</span>
              </span>
              <LiftSuspensionButton userId={u.id} />
            </div>
          ))}
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="mb-3 font-semibold text-ink-950">{title}</h2>
      <div className="flex flex-col gap-3">{children}</div>
    </section>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-ink-400">{children}</p>;
}
