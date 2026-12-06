"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { McqPractice } from "@/components/practice/McqPractice";
import { Button } from "@/components/ui/Button";
import { getWeakAreaSet } from "@/lib/actions/mcq";
import { useHydrated, useStudyData } from "@/lib/my-study/store";
import { mistakeBook, weakestTopics, type SubjectRef } from "@/lib/my-study/derive";
import { istDate } from "@/lib/qotd";

type Question = Awaited<ReturnType<typeof getWeakAreaSet>>[number];

/** A 20-question set built from the reader's weakest topics and due mistakes in one section. */
export function WeakAreaPractice({ subject }: { subject: SubjectRef }) {
  const data = useStudyData();
  const hydrated = useHydrated();
  const [set, setSet] = useState<Question[] | null>(null);
  const [round, setRound] = useState(0);
  const [error, setError] = useState(false);
  const [graded, setGraded] = useState(false);

  const topicIds = new Set(subject.topics.map((t) => t.id));
  // Worked out once per round, so answering doesn't change the set mid-way.
  const [plan, setPlan] = useState<{ weak: string[]; due: string[] } | null>(null);

  useEffect(() => {
    if (!hydrated || plan) return;
    const weak = weakestTopics(data, 3, 100)
      .filter((w) => topicIds.has(w.topicId) && w.pct < 80)
      .slice(0, 3)
      .map((w) => w.topicId);
    const due = mistakeBook(data, istDate(new Date())).due;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the plan is fixed from the stored data once it has loaded
    setPlan({ weak, due });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- recomputed only when a new round starts
  }, [hydrated, plan]);

  useEffect(() => {
    if (!plan) return;
    let canceled = false;
    getWeakAreaSet({ subject: subject.id, weakTopicIds: plan.weak, dueIds: plan.due })
      .then((qs) => !canceled && setSet(qs))
      .catch(() => !canceled && setError(true));
    return () => {
      canceled = true;
    };
  }, [plan, subject.id, round]);

  if (!hydrated || (!set && !error)) return <p className="mt-8 text-sm text-ink-400">Building your set…</p>;
  if (error) return <p className="mt-8 text-sm text-signal-red">Couldn&apos;t load the questions. Check your connection and reload the page.</p>;

  const titles = new Map(subject.topics.map((t) => [t.id, t.title]));
  const weakNames = plan!.weak.map((id) => titles.get(id)).filter(Boolean);

  return (
    <div className="mt-6">
      <p className="mb-6 rounded-lg bg-paper-100 p-4 text-sm leading-relaxed text-ink-800">
        {weakNames.length > 0 ? (
          <>
            About half of this set comes from your weakest {subject.shortName} topics:{" "}
            <strong className="font-medium text-ink-950">{weakNames.join(", ")}</strong>.
          </>
        ) : (
          <>
            You haven&apos;t answered enough {subject.shortName} questions for us to spot weak topics yet (3 per topic), so this
            set is mostly from across the section.{" "}
            <Link href={`/tools/cpa-readiness-check/${subject.slug}`} className="underline underline-offset-2">
              Take the {subject.shortName} readiness check
            </Link>{" "}
            to find them faster.
          </>
        )}{" "}
        Mistake-book questions due for review are mixed in, and the rest is from anywhere in the section.
      </p>
      {set!.length === 0 ? (
        <p className="text-sm text-ink-400">There are no published questions for this section yet.</p>
      ) : (
        <McqPractice key={round} mode="CUSTOM" label={`${subject.shortName} weak areas`} questions={set!} onGraded={() => setGraded(true)} />
      )}
      {graded && (
        <Button
          className="mt-6"
          size="sm"
          variant="outline"
          onClick={() => {
            setSet(null);
            setPlan(null);
            setGraded(false);
            setRound((r) => r + 1);
          }}
        >
          Build another set
        </Button>
      )}
    </div>
  );
}
