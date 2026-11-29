"use client";

import Link from "next/link";
import { Bookmark, BookmarkCheck, CheckCircle2, Circle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { toggleRevised, toggleSaved, toggleStudied, useHydrated, useStudyData } from "@/lib/my-study/store";
import { topicProgressMap } from "@/lib/my-study/derive";
import { MASTERY_THRESHOLD, STATE_LABEL } from "@/lib/mastery";
import { countProgress, ProgressSegments } from "@/components/my-study/ProgressSegments";

/** "Mark as studied" / "Mark as revised". Saved in this browser; pressing again undoes it. */
export function MarkTopicButton({ topicId, kind }: { topicId: string; kind: "study" | "revision" }) {
  const data = useStudyData();
  const hydrated = useHydrated();
  const done = !!(kind === "study" ? data.studied : data.revised)[topicId];
  const toggle = kind === "study" ? toggleStudied : toggleRevised;
  return (
    <Button
      variant={done ? "outline" : "primary"}
      size="sm"
      disabled={!hydrated}
      aria-pressed={done}
      onClick={() => toggle(topicId)}
      title={done ? "Press again to undo" : undefined}
    >
      {done ? <CheckCircle2 className="size-4 text-signal-green" /> : <Circle className="size-4" />}
      {done ? (kind === "study" ? "Studied" : "Revised") : kind === "study" ? "Mark as studied" : "Mark as revised"}
    </Button>
  );
}

export function SaveTopicButton({ topicId }: { topicId: string }) {
  const data = useStudyData();
  const hydrated = useHydrated();
  const saved = !!data.saved[topicId];
  return (
    <button
      type="button"
      disabled={!hydrated}
      aria-pressed={saved}
      onClick={() => toggleSaved(topicId)}
      className="inline-flex items-center gap-1.5 rounded-md border border-ink-950/15 px-2.5 py-1 text-xs font-medium text-ink-800 hover:border-ink-950/40 disabled:opacity-50"
    >
      {saved ? <BookmarkCheck className="size-3.5 text-gold-700" /> : <Bookmark className="size-3.5" />}
      {saved ? "Saved" : "Save for later"}
    </button>
  );
}

/** Badge next to a topic in a section's list. Shows nothing until there's progress. */
export function TopicStateBadge({ topicId, mcqCount }: { topicId: string; mcqCount: number }) {
  const data = useStudyData();
  const p = topicProgressMap(data, [{ id: topicId, mcqCount }]).get(topicId);
  if (!p || p.state === "not-started") return null;
  return (
    <Badge tone={p.state === "mastered" ? "green" : "gold"} className="ml-2">
      {STATE_LABEL[p.state]}
    </Badge>
  );
}

/** "3/12 right" under a topic's practice link, once the reader has tried its questions. */
export function TopicScore({ topicId, mcqCount }: { topicId: string; mcqCount: number }) {
  const data = useStudyData();
  const p = topicProgressMap(data, [{ id: topicId, mcqCount }]).get(topicId);
  if (!p || p.mcqAttempted === 0) return null;
  return (
    <span className="block text-xs text-ink-400">
      {p.mcqCorrect}/{p.mcqTotal} right
    </span>
  );
}

/** Progress bar for a whole section, shown once the reader has started. */
export function SectionProgress({ topics }: { topics: { id: string; mcqCount: number }[] }) {
  const data = useStudyData();
  const hydrated = useHydrated();
  const progress = topicProgressMap(data, topics);
  const counts = countProgress(progress.values(), topics.length);
  const started = counts.mastered + counts.revised + counts.studied > 0;
  if (!hydrated) return <div className="mb-6 h-5" aria-hidden />;
  if (!started) {
    return (
      <p className="mb-6 text-sm text-ink-400">
        Mark topics as studied and practise their questions to track your progress here. It&apos;s saved in this browser,
        no sign-up needed. <Link href="/dashboard" className="underline underline-offset-2">Your progress</Link>
      </p>
    );
  }
  return (
    <div className="mb-6 rounded-lg border border-ink-950/10 bg-paper-100/60 p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <p className="font-medium text-ink-950">
          {counts.mastered} of {topics.length} topics mastered
        </p>
        <p className="text-ink-400">
          {counts.revised} revised · {counts.studied} studied · Mastered = {Math.round(MASTERY_THRESHOLD * 100)}% of a topic&apos;s MCQs right
        </p>
      </div>
      <ProgressSegments counts={counts} className="mt-3 h-2" />
    </div>
  );
}
