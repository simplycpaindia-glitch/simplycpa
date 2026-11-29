/**
 * Tests for the browser-saved progress: reading untrusted data, merging backups, and the
 * numbers worked out from it.
 *
 *   npm run test:my-study
 */
import { EMPTY, mergeStudyData, parseStudyData, type StudyData } from "../src/lib/my-study/store";
import { mistakeBook, qotdStreak, topicProgressMap, weakestTopics } from "../src/lib/my-study/derive";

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

console.log(failed ? `\n${failed} failed` : "\nAll passed");
process.exit(failed ? 1 : 0);
