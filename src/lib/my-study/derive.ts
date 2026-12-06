/**
 * Reader-facing numbers worked out from the browser's study data (pure, so they can be tested).
 */
import { latestByTopic, topicProgress, type TopicProgress } from "@/lib/mastery";
import { mistakeStatus } from "@/lib/mistakes";
import { streakFrom } from "@/lib/qotd";
import type { StudyData } from "@/lib/my-study/store";

/** The topic list the pages pass in, built from the content files at build time. */
export type TopicRef = { id: string; slug: string; title: string; mcqCount: number; /** Blueprint area, e.g. "Area I: Financial Reporting". */ area?: string };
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

/** Fewest different questions answered in a section before a readiness estimate is shown. */
export const READINESS_MIN_ANSWERED = 30;
/** Answers older than this count half as much: recent form matters more. */
const RECENT_DAYS = 30;

export type AreaReadiness = { area: string; weight: number; accuracy: number; coverage: number; answered: number };
export type SectionReadiness =
  | { ready: false; answered: number }
  | { ready: true; answered: number; pct: number; areas: AreaReadiness[] };

/**
 * An estimate of how prepared the reader is for one section, not a predicted score:
 *   per blueprint area, accuracy on each question's latest answer (answers from the last
 *   30 days count double), scaled down where the area's topics haven't been touched
 *   (× 0.6 with none touched, × 1 with all), then averaged by the area's exam weight.
 */
export function sectionReadiness(
  data: StudyData,
  subject: SubjectRef,
  weightOf: (area: string) => number | undefined,
  now = Date.now(),
): SectionReadiness {
  const topicArea = new Map(subject.topics.map((t) => [t.id, t.area ?? "Other topics"]));
  const latest = new Map<string, { t: string; c: boolean; at: number }>();
  for (const a of data.attempts) {
    if (!topicArea.has(a.t)) continue;
    const prev = latest.get(a.m);
    if (!prev || a.at > prev.at) latest.set(a.m, a);
  }
  const answered = latest.size;
  if (answered < READINESS_MIN_ANSWERED) return { ready: false, answered };

  const touched = new Set([...latest.values()].map((a) => a.t));
  for (const id of Object.keys(data.studied)) touched.add(id);

  const areas = new Map<string, { topics: string[] }>();
  for (const t of subject.topics) {
    const key = t.area ?? "Other topics";
    areas.set(key, { topics: [...(areas.get(key)?.topics ?? []), t.id] });
  }

  const out: AreaReadiness[] = [];
  for (const [area, { topics }] of areas) {
    const weight = weightOf(area);
    if (!weight) continue;
    let w = 0;
    let right = 0;
    let n = 0;
    for (const a of latest.values()) {
      if (topicArea.get(a.t) !== area) continue;
      const k = now - a.at <= RECENT_DAYS * 86_400_000 ? 1 : 0.5;
      w += k;
      if (a.c) right += k;
      n++;
    }
    out.push({
      area,
      weight,
      accuracy: w > 0 ? right / w : 0,
      coverage: topics.filter((id) => touched.has(id)).length / topics.length,
      answered: n,
    });
  }
  const totalWeight = out.reduce((s, a) => s + a.weight, 0);
  if (totalWeight === 0) return { ready: false, answered };
  const score = out.reduce((s, a) => s + a.weight * a.accuracy * (0.6 + 0.4 * a.coverage), 0) / totalWeight;
  return { ready: true, answered, pct: Math.round(score * 100), areas: out };
}
