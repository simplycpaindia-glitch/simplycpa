/**
 * Unit tests for the CPA exam simulator engine: structure, modes, scoring, pacing.
 *
 *   npx tsx prisma/test-exam-simulator.ts
 */
import { EXAM_STRUCTURE } from "../src/lib/full-mock";
import {
  BREAK_AFTER_TESTLET,
  FULL_MINUTES,
  MINI_MINUTES,
  MINI_STRUCTURE,
  SECTION_META,
  SIM_SECTIONS,
  areaBreakdown,
  examMinutes,
  formatClock,
  mcqPercent,
  mcqTotal,
  pacingGuide,
  readinessBand,
  tbsPercent,
  tbsTotal,
  testletCount,
  weightedPercent,
} from "../src/lib/exam-simulator";
import { buildPlan2027, examDateBlocked, weeksOverlapBlackout } from "../src/lib/study-planner-2027";

let failed = 0;
function eq(name: string, actual: unknown, expected: unknown) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok ? "" : `\n      expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`}`);
}

eq("six sections", SIM_SECTIONS.length, 6);
eq("FAR MCQ 25+25", EXAM_STRUCTURE.far.mcq, [25, 25]);
eq("FAR TBS 2+3+2", EXAM_STRUCTURE.far.tbs, [2, 3, 2]);
eq("AUD MCQ 39+39", EXAM_STRUCTURE.aud.mcq, [39, 39]);
eq("REG TBS 2+3+3", EXAM_STRUCTURE.reg.tbs, [2, 3, 3]);
eq("ISC MCQ 41+41", EXAM_STRUCTURE.isc.mcq, [41, 41]);
eq("ISC TBS official 1+3+2", EXAM_STRUCTURE.isc.tbs, [1, 3, 2]);
eq("ISC weight 60/40", EXAM_STRUCTURE.isc.mcqWeight, 0.6);
eq("TCP MCQ 34+34", EXAM_STRUCTURE.tcp.mcq, [34, 34]);
eq("BAR weight 50/50", EXAM_STRUCTURE.bar.mcqWeight, 0.5);

eq("full FAR MCQ count", mcqTotal("far", "full"), 50);
eq("full AUD MCQ count", mcqTotal("aud", "full"), 78);
eq("full REG TBS count", tbsTotal("reg", "full"), 8);
eq("full ISC TBS count", tbsTotal("isc", "full"), 6);
eq("mini FAR MCQ", mcqTotal("far", "mini"), MINI_STRUCTURE.far.mcq);
eq("mini has 2 TBS", tbsTotal("aud", "mini"), 2);
eq("tutor uses mini item counts", mcqTotal("tcp", "tutor"), MINI_STRUCTURE.tcp.mcq);
eq("full is 240 minutes", examMinutes("full"), FULL_MINUTES);
eq("mini is 60 minutes", examMinutes("mini"), MINI_MINUTES);
eq("tutor is untimed", examMinutes("tutor"), null);
eq("full has 5 testlets", testletCount("full"), 5);
eq("mini has 2 testlets", testletCount("mini"), 2);
eq("break after testlet 3", BREAK_AFTER_TESTLET, 3);

eq("FAR pacing has 5 slots", pacingGuide("far", "full").length, 5);
eq("FAR pacing sums to 240", pacingGuide("far", "full").reduce((a, b) => a + b, 0), 240);
eq("ISC pacing sums to 240", pacingGuide("isc", "full").reduce((a, b) => a + b, 0), 240);
eq("mini pacing sums to 60", pacingGuide("reg", "mini").reduce((a, b) => a + b, 0), 60);
eq("tutor has no pacing clock", pacingGuide("far", "tutor"), []);

eq("MCQ percent", mcqPercent(25, 50), 50);
eq("TBS percent", tbsPercent(7, 10), 70);
eq("weighted 50/50", weightedPercent(40, 50, 5, 10, 0.5), 65);
eq("weighted ISC 60/40", weightedPercent(41, 82, 3, 6, 0.6), 50);
eq("clock under an hour", formatClock(90_000), "1:30");
eq("clock over an hour", formatClock(3_661_000), "1:01:01");

eq("band very strong", readinessBand(90).id, "very-strong");
eq("band strong", readinessBand(78).id, "strong");
eq("band approaching", readinessBand(70).id, "approaching");
eq("band developing", readinessBand(55).id, "developing");
eq("band building", readinessBand(40).id, "building");

eq(
  "area breakdown",
  areaBreakdown([
    { area: "Area I: Financial Reporting", correct: true },
    { area: "Area I: Financial Reporting", correct: false },
    { area: "Area II: Select Balance Sheet Accounts", correct: true },
  ]),
  [
    { area: "Area I: Financial Reporting", right: 1, total: 2 },
    { area: "Area II: Select Balance Sheet Accounts", right: 1, total: 1 },
  ],
);

eq("section meta ISC discipline", SECTION_META.isc.type, "Discipline");
eq("July 5 2027 is blacked out", examDateBlocked("2027-07-05"), true);
eq("July 12 2027 is open", examDateBlocked("2027-07-12"), false);
eq("June 30 2027 is open", examDateBlocked("2027-06-30"), false);
eq("week overlapping blackout", weeksOverlapBlackout("2027-06-28", "2027-07-04"), true);
eq("week after blackout", weeksOverlapBlackout("2027-07-12", "2027-07-18"), false);

const plan = buildPlan2027({
  sections: ["far", "aud"],
  start: "2027-05-03",
  exam: "2027-07-20",
  hoursPerWeek: 12,
});
eq("2027 plan has weeks", plan.weeks.length > 0, true);
eq("2027 plan flags blackout", plan.blackoutWarning !== null, true);
eq("2027 plan includes simulator milestones", plan.weeks.some((w) => w.items.some((i) => i.kind === "simulator")), true);

console.log(failed ? `\n${failed} failed` : "\nAll passed");
process.exit(failed ? 1 : 0);
