/**
 * Tests for the browser-saved progress: reading untrusted data, merging backups, and the
 * numbers worked out from it.
 *
 *   npm run test:my-study
 */
import { EMPTY, mergeStudyData, parseStudyData, type StudyData } from "../src/lib/my-study/store";
import { mistakeBook, qotdStreak, sectionReadiness, topicProgressMap, weakestTopics, type SubjectRef } from "../src/lib/my-study/derive";
import { areaWeightMid } from "../src/lib/blueprint";

let failed = 0;
function eq(name: string, actual: unknown, expected: unknown) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok ? "" : `\n      expected ${JSON.stringify(expected)}\n      got      ${JSON.stringify(actual)}`}`);
}
const t = (s: string) => new Date(s).getTime();

// ── Parsing ──
eq("nothing stored → empty", parseStudyData(null), EMPTY);
eq("broken JSON → empty", parseStudyData("{oops"), EMPTY);
eq(
  "malformed rows are dropped",
  parseStudyData(JSON.stringify({ attempts: [{ m: "q1", t: "x", c: true, at: 1 }, { m: 5 }], studied: { a: 1, b: "no" }, qotd: { "2026-11-29": "q1", bad: "q2" } })),
  { ...EMPTY, attempts: [{ m: "q1", t: "x", c: true, at: 1 }], studied: { a: 1 }, qotd: { "2026-11-29": "q1" } },
);

// ── Merging a backup ──
const here: StudyData = { ...EMPTY, attempts: [{ m: "q1", t: "x", c: false, at: 10 }], studied: { x: 50 } };
const backup: StudyData = { ...EMPTY, attempts: [{ m: "q1", t: "x", c: false, at: 10 }, { m: "q2", t: "x", c: true, at: 5 }], studied: { x: 20 }, saved: { y: 1 } };
const merged = mergeStudyData(here, backup);
eq("same answer isn't doubled; result is in time order", merged.attempts.map((a) => a.m), ["q2", "q1"]);
eq("earliest 'studied' date kept", merged.studied, { x: 20 });
eq("saved topics combined", merged.saved, { y: 1 });

// ── Mistake book ──
const wrongThenSpaced: StudyData = {
  ...EMPTY,
  attempts: [
    { m: "q1", t: "x", c: false, at: t("2026-11-01T06:00:00Z") },
    { m: "q2", t: "x", c: false, at: t("2026-11-20T06:00:00Z") },
    { m: "q2", t: "x", c: true, at: t("2026-11-21T06:00:00Z") }, // 1 day later: next stage, due 3 days on
    { m: "q3", t: "x", c: true, at: t("2026-11-20T06:00:00Z") }, // never wrong
  ],
};
const book = mistakeBook(wrongThenSpaced, "2026-11-22");
eq("overdue mistake is due", book.due, ["q1"]);
eq("spaced correct answer moves it on", book.upcoming, [{ mcqId: "q2", topicId: "x", dueDate: "2026-11-24" }]);

// ── Progress, accuracy, streak ──
const p = topicProgressMap({ ...EMPTY, attempts: [{ m: "q1", t: "x", c: true, at: 1 }, { m: "q9", t: "x", c: true, at: 2 }] }, [{ id: "x", mcqCount: 1 }]).get("x");
eq("removed questions don't push a topic past its total", [p?.mcqCorrect, p?.mastered], [1, true]);
eq("weakest needs 3 answers", weakestTopics(wrongThenSpaced, 3).map((w) => [w.topicId, w.pct]), [["x", 50]]);
eq("streak from saved days", qotdStreak({ ...EMPTY, qotd: { "2026-11-28": "a", "2026-11-29": "b" } }, "2026-11-29").current, 2);

// ── Readiness estimate ──
const far: SubjectRef = {
  id: "far",
  slug: "far",
  shortName: "FAR",
  topics: [
    { id: "t1", slug: "a", title: "A", mcqCount: 40, area: "Area I: Financial Reporting" },
    { id: "t2", slug: "b", title: "B", mcqCount: 40, area: "Area II: Select Balance Sheet Accounts" },
    { id: "t3", slug: "c", title: "C", mcqCount: 40, area: "Area III: Select Transactions" },
  ],
};
const weight = (a: string) => areaWeightMid("far", a);
eq("blueprint midpoint", areaWeightMid("far", "Area I: Financial Reporting"), 0.35);
const NOW = t("2026-12-06T12:00:00Z");
const answers = (topic: string, n: number, right: number, at = NOW) =>
  Array.from({ length: n }, (_, i) => ({ m: `${topic}-${i}`, t: topic, c: i < right, at }));
eq("under 30 answered → not enough data", sectionReadiness({ ...EMPTY, attempts: answers("t1", 29, 29) }, far, weight, NOW), { ready: false, answered: 29 });
eq("other sections' answers don't count", sectionReadiness({ ...EMPTY, attempts: answers("zz", 40, 40) }, far, weight, NOW).answered, 0);
const allRight = sectionReadiness({ ...EMPTY, attempts: [...answers("t1", 10, 10), ...answers("t2", 10, 10), ...answers("t3", 10, 10)] }, far, weight, NOW);
eq("all right in every area → 100%", allRight.ready && allRight.pct, 100);
// Only Area I answered (all right): I scores 1 × 1, II and III score 0. Weights 0.35 / 0.35 / 0.30.
const onlyOne = sectionReadiness({ ...EMPTY, attempts: answers("t1", 30, 30) }, far, weight, NOW);
eq("untouched areas pull it down", onlyOne.ready && onlyOne.pct, 35);
// Wrong earlier, right now: the latest answer counts.
const relearned = sectionReadiness(
  { ...EMPTY, attempts: [...answers("t1", 10, 0, NOW - 1000), ...answers("t1", 10, 10), ...answers("t2", 10, 10), ...answers("t3", 10, 10)] },
  far,
  weight,
  NOW,
);
eq("latest answer per question counts", relearned.ready && relearned.pct, 100);
// Area I: 10 recent right + 10 wrong from 60 days ago → 10 / (10 + 5) = 2/3.
const old = NOW - 60 * 86_400_000;
const mixed = sectionReadiness(
  {
    ...EMPTY,
    attempts: [
      ...answers("t1", 10, 10),
      ...Array.from({ length: 10 }, (_, i) => ({ m: `old-${i}`, t: "t1", c: false, at: old })),
      ...answers("t2", 10, 10),
      ...answers("t3", 10, 10),
    ],
  },
  far,
  weight,
  NOW,
);
eq("older answers count half", mixed.ready && mixed.areas[0].accuracy, 2 / 3);

console.log(failed ? `\n${failed} failed` : "\nAll passed");
process.exit(failed ? 1 : 0);
