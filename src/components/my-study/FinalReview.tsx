"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { useHydrated, useStudyData } from "@/lib/my-study/store";
import { mistakeBook, topicProgressMap, type SubjectRef } from "@/lib/my-study/derive";
import { istDate } from "@/lib/qotd";

/**
 * The last-week plan for one section: every topic's quick sheet, weakest first, then
 * topics never practiced, then the strong ones, with the mistake book and a mock alongside.
 */
export function FinalReview({ subject }: { subject: SubjectRef }) {
  const data = useStudyData();
  const hydrated = useHydrated();
  if (!hydrated) return <p className="mt-8 text-sm text-ink-400">Loading your progress…</p>;

  const progress = topicProgressMap(data, subject.topics);
  const ids = new Set(subject.topics.map((t) => t.id));
  const book = mistakeBook(data, istDate(new Date()));
  const dueHere = new Set(data.attempts.filter((a) => ids.has(a.t) && book.due.includes(a.m)).map((a) => a.m)).size;

  const rows = subject.topics.map((t) => {
    const answered = data.attempts.filter((a) => a.t === t.id);
    const latest = new Map(answered.map((a) => [a.m, a.c]));
    const pct = latest.size >= 3 ? Math.round(([...latest.values()].filter(Boolean).length / latest.size) * 100) : null;
    return { topic: t, pct, revised: progress.get(t.id)?.revised ?? false };
  });
  // Weak (under 70%) first, then untested, then the rest; lowest accuracy first within each.
  const rank = (r: (typeof rows)[number]) => (r.pct === null ? 1 : r.pct < 70 ? 0 : 2);
  rows.sort((a, b) => rank(a) - rank(b) || (a.pct ?? 0) - (b.pct ?? 0));

  return (
    <div className="mt-8">
      <ol className="grid gap-3 sm:grid-cols-3">
        <Step n={1} title="Clear your mistake book" href="/dashboard/mistakes">
          {dueHere > 0 ? `${dueHere} ${subject.shortName} question${dueHere === 1 ? "" : "s"} due now` : "Nothing due in this section"}
        </Step>
        <Step n={2} title="Practice weak areas" href={`/dashboard/practice/${subject.slug}`}>
          20 questions from your weakest topics
        </Step>
        <Step n={3} title="Take a mini mock" href={`/mini-mock/${subject.slug}`}>
          Timed, then review every miss
        </Step>
      </ol>

      <h2 className="mt-10 font-display text-xl font-medium">Quick sheets, weakest first</h2>
      <p className="mt-1 text-sm text-ink-400">Accuracy uses your latest answer to each question; topics need 3 answers to show one.</p>
      <ul className="mt-4 flex flex-col divide-y divide-ink-950/10 border-y border-ink-950/10">
        {rows.map(({ topic, pct, revised }) => (
          <li key={topic.id} className="flex items-center justify-between gap-3 py-2.5">
            <Link href={`/quick-sheets/${subject.slug}/${topic.slug}`} className="min-w-0 text-sm text-ink-950 underline-offset-2 hover:underline">
              {topic.title}
            </Link>
            <span className="flex shrink-0 items-center gap-2">
              {revised && <span className="text-xs text-ink-400">Revised</span>}
              {pct === null ? (
                <Badge tone="neutral">Not tested</Badge>
              ) : (
                <Badge tone={pct < 50 ? "red" : pct < 70 ? "amber" : "green"}>{pct}%</Badge>
              )}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-ink-400">
        Sitting the exam soon? Read the <Link href="/exam-day-guide" className="underline underline-offset-2">exam-day guide</Link>.
      </p>
    </div>
  );
}

function Step({ n, title, href, children }: { n: number; title: string; href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="flex h-full flex-col rounded-xl border border-ink-950/10 bg-paper-50 p-4 hover:border-gold-400">
        <span className="text-xs font-medium text-gold-700">Step {n}</span>
        <span className="mt-1 font-semibold text-ink-950">{title}</span>
        <span className="mt-1 text-sm text-ink-400">{children}</span>
      </Link>
    </li>
  );
}
