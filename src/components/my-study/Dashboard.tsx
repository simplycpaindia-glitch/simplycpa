"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useHydrated, useStudyData } from "@/lib/my-study/store";
import { mistakeBook, qotdStreak, READINESS_MIN_ANSWERED, sectionReadiness, topicProgressMap, weakestTopics, type SubjectRef } from "@/lib/my-study/derive";
import { areaWeightMid } from "@/lib/blueprint";
import { istDate } from "@/lib/qotd";
import { countProgress, ProgressSegments } from "@/components/my-study/ProgressSegments";
import { BackupControls } from "@/components/my-study/BackupControls";

export function Dashboard({ subjects }: { subjects: SubjectRef[] }) {
  const data = useStudyData();
  const hydrated = useHydrated();
  if (!hydrated) return <p className="mt-8 text-sm text-ink-400">Loading your progress…</p>;

  const today = istDate(new Date());
  const book = mistakeBook(data, today);
  const streak = qotdStreak(data, today);
  const allTopics = subjects.flatMap((s) => s.topics.map((t) => ({ ...t, subject: s })));
  const topicById = new Map(allTopics.map((t) => [t.id, t]));
  const progress = topicProgressMap(data, allTopics);
  const weakest = weakestTopics(data).filter((w) => topicById.has(w.topicId));
  const recent = [...data.sessions].reverse().slice(0, 5);
  const savedCount = Object.keys(data.saved).filter((id) => topicById.has(id)).length;
  const isNew = data.attempts.length === 0 && Object.keys(data.studied).length === 0 && Object.keys(data.revised).length === 0;

  return (
    <div>
      {isNew && (
        <div className="mt-8 rounded-xl border border-gold-500/30 bg-gold-500/5 p-5 text-sm text-ink-800">
          <p className="font-medium text-ink-950">Nothing tracked yet</p>
          <p className="mt-1">
            Open any topic, mark it as studied and practice its questions. Your progress, mistakes and saved topics
            build up here as you go. <Link href="/cpa" className="underline underline-offset-2">Browse topics</Link>
          </p>
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Link href="/dashboard/mistakes" className="rounded-xl border border-ink-950/10 bg-paper-50 p-5 hover:border-gold-400">
          <p className="font-semibold text-ink-950">Mistake book</p>
          <p className="mt-1 text-sm text-ink-400">
            {book.due.length > 0
              ? `${book.due.length} question${book.due.length === 1 ? "" : "s"} due for review today`
              : book.upcoming.length > 0
                ? `Up to date. ${book.upcoming.length} coming up`
                : "Questions you get wrong come back for spaced review"}
          </p>
        </Link>
        <Link href="/question-of-the-day" className="rounded-xl border border-ink-950/10 bg-paper-50 p-5 hover:border-gold-400">
          <p className="font-semibold text-ink-950">Question of the Day</p>
          <p className="mt-1 text-sm text-ink-400">
            {streak.answeredToday
              ? `Done for today · ${streak.current}-day streak`
              : streak.current > 0
                ? `Answer today's to keep your ${streak.current}-day streak`
                : "Answer today's question to start a streak"}
          </p>
        </Link>
        <Link href="/dashboard/bookmarks" className="rounded-xl border border-ink-950/10 bg-paper-50 p-5 hover:border-gold-400">
          <p className="font-semibold text-ink-950">Saved for later</p>
          <p className="mt-1 text-sm text-ink-400">
            {savedCount > 0 ? `${savedCount} topic${savedCount === 1 ? "" : "s"} saved` : "Save topics to come back to them here"}
          </p>
        </Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((s) => {
          const counts = countProgress(
            s.topics.map((t) => progress.get(t.id)!).filter(Boolean),
            s.topics.length,
          );
          return (
            <Card key={s.id} className="p-5">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-ink-950">{s.shortName}</span>
                <span className="text-xs text-ink-400">
                  {counts.mastered}/{counts.total} mastered
                </span>
              </div>
              <ProgressSegments counts={counts} className="mt-3 h-2" />
              <p className="mt-2 text-xs text-ink-400">
                {counts.revised} revised · {counts.studied} studied
              </p>
              <Readiness readiness={sectionReadiness(data, s, (a) => areaWeightMid(s.slug, a))} />
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                <Link href={`/dashboard/practice/${s.slug}`} className="inline-flex min-h-11 items-center font-medium text-ink-950 underline underline-offset-2 sm:min-h-0">
                  Practice weak areas
                </Link>
                <Link href={`/dashboard/final-review/${s.slug}`} className="inline-flex min-h-11 items-center text-ink-400 underline underline-offset-2 hover:text-ink-950 sm:min-h-0">
                  Final review
                </Link>
                <Link href={`/tools/cpa-readiness-check/${s.slug}`} className="inline-flex min-h-11 items-center text-ink-400 underline underline-offset-2 hover:text-ink-950 sm:min-h-0">
                  Diagnostic
                </Link>
                <Link href={`/cpa/${s.slug}`} className="inline-flex min-h-11 items-center text-ink-400 underline underline-offset-2 hover:text-ink-950 sm:min-h-0">
                  Continue studying
                </Link>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 font-display text-xl font-medium">Weakest areas</h2>
          {weakest.length === 0 ? (
            <p className="text-sm text-ink-400">Answer at least 3 questions on a topic to see your accuracy here.</p>
          ) : (
            <div className="flex flex-col divide-y divide-ink-950/10">
              {weakest.map((w, i) => {
                const t = topicById.get(w.topicId)!;
                return (
                  <Link
                    key={w.topicId}
                    href={`/cpa/${t.subject.slug}/${t.slug}#mcqs`}
                    className="-mx-2 flex items-center justify-between rounded-md px-2 py-3 hover:bg-ink-950/[0.02]"
                  >
                    <span className="text-sm text-ink-950">
                      {i + 1}. {t.subject.shortName}: {t.title}
                    </span>
                    <Badge tone={w.pct < 50 ? "red" : "amber"}>{w.pct}%</Badge>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <div>
          <h2 className="mb-4 font-display text-xl font-medium">Recent activity</h2>
          {recent.length === 0 ? (
            <p className="text-sm text-ink-400">No practice sets yet.</p>
          ) : (
            <div className="flex flex-col divide-y divide-ink-950/10">
              {recent.map((s) => (
                <div key={`${s.label}-${s.at}`} className="py-3">
                  <p className="text-sm text-ink-950">
                    {s.label}: {s.score}/{s.total}
                  </p>
                  <p className="text-xs text-ink-400">
                    {new Date(s.at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <BackupControls />
    </div>
  );
}

function Readiness({ readiness }: { readiness: ReturnType<typeof sectionReadiness> }) {
  if (!readiness.ready) {
    return (
      <p className="mt-3 text-xs text-ink-400">
        Readiness: not enough data yet ({readiness.answered} of {READINESS_MIN_ANSWERED} questions answered)
      </p>
    );
  }
  const weakest = [...readiness.areas].sort((a, b) => a.accuracy * (0.6 + 0.4 * a.coverage) - b.accuracy * (0.6 + 0.4 * b.coverage))[0];
  return (
    <div className="mt-3 rounded-md bg-paper-100 px-3 py-2">
      <p className="flex items-baseline justify-between text-sm">
        <span className="text-ink-800">Readiness estimate</span>
        <span className="font-display text-lg tabular-nums text-ink-950">{readiness.pct}%</span>
      </p>
      <p className="text-[11px] leading-snug text-ink-400">
        An estimate from your answers and coverage, weighted by the blueprint. Not a predicted score.
        {weakest && ` Weakest: ${weakest.area.replace(/^Area [IVX]+:\s*/, "")}.`}
      </p>
    </div>
  );
}
