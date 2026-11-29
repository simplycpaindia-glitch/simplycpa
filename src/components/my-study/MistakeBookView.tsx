"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { McqPractice } from "@/components/practice/McqPractice";
import { Button } from "@/components/ui/Button";
import { getReviewQuestions } from "@/lib/actions/mcq";
import { useHydrated, useStudyData } from "@/lib/my-study/store";
import { mistakeBook, REVIEW_SET_SIZE, type SubjectRef } from "@/lib/my-study/derive";
import { istDate } from "@/lib/qotd";
import { formatIsoDate } from "@/lib/utils";

type Question = Awaited<ReturnType<typeof getReviewQuestions>>[number];

export function MistakeBookView({ subjects }: { subjects: SubjectRef[] }) {
  const data = useStudyData();
  const hydrated = useHydrated();
  // The set being reviewed is fixed once loaded, so answering doesn't reshuffle it mid-review.
  const [set, setSet] = useState<Question[] | null>(null);
  const [setKey, setSetKey] = useState(0);
  const [error, setError] = useState(false);
  const [graded, setGraded] = useState(false);

  const today = hydrated ? istDate(new Date()) : "";
  const book = mistakeBook(data, today);
  const dueIds = book.due.slice(0, REVIEW_SET_SIZE).join(",");

  useEffect(() => {
    if (!hydrated || set !== null || !dueIds) return;
    let cancelled = false;
    getReviewQuestions(dueIds.split(","))
      .then((qs) => !cancelled && setSet(qs))
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, [hydrated, set, dueIds, setKey]);

  if (!hydrated) return <p className="mt-8 text-sm text-ink-400">Loading your mistake book…</p>;

  const topicById = new Map(subjects.flatMap((s) => s.topics.map((t) => [t.id, { title: t.title, subject: s.shortName }] as const)));
  const byDate = new Map<string, { title: string; subject: string }[]>();
  for (const u of book.upcoming) {
    const t = topicById.get(u.topicId);
    if (t) byDate.set(u.dueDate, [...(byDate.get(u.dueDate) ?? []), t]);
  }

  return (
    <div>
      <div className="mt-6 grid grid-cols-3 gap-3 text-center">
        <Stat label="Due now" value={book.due.length} />
        <Stat label="Coming up" value={book.upcoming.length} />
        <Stat label="Cleared" value={book.cleared} />
      </div>

      <section className="mt-10">
        <h2 className="font-display text-xl font-medium text-ink-950">Due now</h2>
        {error ? (
          <p className="mt-3 text-sm text-signal-red">Couldn&apos;t load the questions. Check your connection and reload the page.</p>
        ) : set && set.length > 0 ? (
          <div className="mt-4">
            {book.due.length > REVIEW_SET_SIZE && (
              <p className="mb-3 text-sm text-ink-400">
                Showing {REVIEW_SET_SIZE} of the questions due. Finish this set to load more.
              </p>
            )}
            <McqPractice
              key={setKey}
              mode="INCORRECT_REVIEW"
              label="Mistake book review"
              questions={set}
              onGraded={() => setGraded(true)}
            />
            {graded && (
            <Button
              className="mt-6"
              size="sm"
              variant="outline"
              onClick={() => {
                setSet(null);
                setGraded(false);
                setSetKey((k) => k + 1);
              }}
            >
              {book.due.length > 0 ? `Next set (${book.due.length} due)` : "Finish review"}
            </Button>
            )}
          </div>
        ) : book.due.length > 0 && !set ? (
          <p className="mt-3 text-sm text-ink-400">Loading questions…</p>
        ) : (
          <p className="mt-3 text-sm text-ink-400">
            {book.upcoming.length + book.cleared === 0
              ? "Nothing here yet. Questions you get wrong in topic practice, mocks or the Question of the Day will appear here."
              : "You're up to date. Come back when the next reviews are due."}{" "}
            <Link href="/cpa" className="underline">Practise a topic</Link>.
          </p>
        )}
      </section>

      {byDate.size > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl font-medium text-ink-950">Coming up</h2>
          <ul className="mt-4 flex flex-col divide-y divide-ink-950/10">
            {[...byDate].map(([date, items]) => {
              const names = [...new Set(items.map((i) => `${i.subject} ${i.title}`))];
              return (
                <li key={date} className="flex flex-wrap items-baseline justify-between gap-2 py-3 text-sm">
                  <span className="font-medium text-ink-950">{formatIsoDate(date, { weekday: true })}</span>
                  <span className="text-ink-400">
                    {items.length} question{items.length === 1 ? "" : "s"} · {names.slice(0, 3).join(", ")}
                    {names.length > 3 ? "…" : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-ink-950/10 bg-paper-50 p-3">
      <p className="font-display text-2xl font-medium text-ink-950">{value}</p>
      <p className="text-xs text-ink-400">{label}</p>
    </div>
  );
}
