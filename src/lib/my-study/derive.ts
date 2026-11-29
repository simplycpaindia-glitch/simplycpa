/**
 * Reader-facing numbers worked out from the browser's study data (pure, so they can be tested).
 */
import { latestByTopic, topicProgress, type TopicProgress } from "@/lib/mastery";
import { mistakeStatus } from "@/lib/mistakes";
import { streakFrom } from "@/lib/qotd";
import type { StudyData } from "@/lib/my-study/store";

/** The topic list the pages pass in, built from the content files at build time. */
export type TopicRef = { id: string; slug: string; title: string; mcqCount: number };
export type SubjectRef = { id: string; slug: string; shortName: string; topics: TopicRef[] };

export function topicProgressMap(data: StudyData, topics: { id: string; mcqCount: number }[]): Map<string, TopicProgress> {
  const latest = latestByTopic(data.attempts.map((a) => ({ mcqId: a.m, topicId: a.t, isCorrect: a.c, attemptedAt: new Date(a.at) })));
  return new Map(
    topics.map((t) => {
      const l = latest.get(t.id);
      // Questions removed from the bank since don't count past the topic's current total.
      const capped = l && { correct: Math.min(l.correct, t.mcqCount), attempted: Math.min(l.attempted, t.mcqCount) };
      return [t.id, topicProgress({ studied: !!data.studied[t.id], revised: !!data.revised[t.id], mcqTotal: t.mcqCount, latest: capped })];
    }),
  );
}

/** Most questions in one mistake-book review set. */
export const REVIEW_SET_SIZE = 20;

export type MistakeBook = {
  /** Question ids due today or earlier, most overdue first. */
  due: string[];
  upcoming: { mcqId: string; topicId: string; dueDate: string }[];
  cleared: number;
};

export function mistakeBook(data: StudyData, today: string): MistakeBook {
  const byMcq = new Map<string, { topicId: string; list: { isCorrect: boolean; attemptedAt: Date }[] }>();
  for (const a of data.attempts) {
    const e = byMcq.get(a.m) ?? { topicId: a.t, list: [] };
    e.list.push({ isCorrect: a.c, attemptedAt: new Date(a.at) });
    byMcq.set(a.m, e);
  }
  let cleared = 0;
  const open: { mcqId: string; topicId: string; dueDate: string }[] = [];
  for (const [mcqId, { topicId, list }] of byMcq) {
    const s = mistakeStatus(list);
    if (!s.inBook) continue;
    if (s.cleared) cleared++;
    else open.push({ mcqId, topicId, dueDate: s.dueDate });
  }
  open.sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  return {
    due: open.filter((o) => o.dueDate <= today).map((o) => o.mcqId),
    upcoming: open.filter((o) => o.dueDate > today),
    cleared,
  };
}

export function qotdStreak(data: StudyData, today: string) {
  return streakFrom(new Set(Object.keys(data.qotd)), today);
}

/** Topics answered at least `min` times, lowest accuracy first (from the latest 500 answers). */
export function weakestTopics(data: StudyData, min = 3, limit = 5) {
  const acc = new Map<string, { correct: number; total: number }>();
  for (const a of data.attempts.slice(-500)) {
    const e = acc.get(a.t) ?? { correct: 0, total: 0 };
    e.total++;
    if (a.c) e.correct++;
    acc.set(a.t, e);
  }
  return [...acc]
    .filter(([, e]) => e.total >= min)
    .map(([topicId, e]) => ({ topicId, pct: Math.round((e.correct / e.total) * 100), total: e.total }))
    .sort((a, b) => a.pct - b.pct)
    .slice(0, limit);
}
