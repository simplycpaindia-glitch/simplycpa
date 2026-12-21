/**
 * 2027 CPA study planner extras: multi-section schedules, the July 1–11 2027
 * delivery-platform blackout, and simulator milestones. Pure functions.
 *
 * Blackout and score-release windows: AICPA Professional Insights (Aug 2026 / Dec 2026)
 * and the published 2027–2028 testing and score-release schedules. Target dates can change.
 */
import { addDays } from "@/lib/qotd";
import { CORE_WINDOWS, DISCIPLINE_WINDOWS, estimateRelease } from "@/lib/trackers/score-release";

export const BLACKOUT_START = "2027-07-01";
export const BLACKOUT_END = "2027-07-11";
export const PLATFORM_RESUME = "2027-07-12";

export const BLACKOUT_SOURCE =
  "https://www.aicpa-cima.com/professional-insights/article/cpa-exam-user-interface-changes-coming-in-2027";

const CORE = new Set(["far", "aud", "reg"]);

export function examDateBlocked(iso: string): boolean {
  return iso >= BLACKOUT_START && iso <= BLACKOUT_END;
}

export function weeksOverlapBlackout(start: string, end: string): boolean {
  return start <= BLACKOUT_END && end >= BLACKOUT_START;
}

export type Plan2027Item =
  | { kind: "study"; section: string; hours: number }
  | { kind: "simulator"; section: string; mode: "mini" | "full" }
  | { kind: "review"; hours: number }
  | { kind: "blackout" };

export type Plan2027Week = {
  index: number;
  start: string;
  end: string;
  items: Plan2027Item[];
  blackout: boolean;
};

export type Plan2027 = {
  weeks: Plan2027Week[];
  blackoutWarning: string | null;
  scoreNotes: string[];
  hoursPerSection: number;
};

const daysBetween = (a: string, b: string) =>
  Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);

export function scoreNoteFor(section: string, exam: string): string {
  const kind = CORE.has(section) ? "core" : "discipline";
  const est = estimateRelease(kind, exam);
  if (examDateBlocked(exam)) {
    return `${section.toUpperCase()}: ${exam} falls in the July 1–11, 2027 testing blackout. No appointments are available; testing resumes July 12, 2027.`;
  }
  if (est.kind === "window") {
    return `${section.toUpperCase()}: testing ${est.window.from} to ${est.window.to}, target score release ${est.window.release}.`;
  }
  if (est.kind === "rolling") {
    return `${section.toUpperCase()}: rolling Core release. If the AICPA receives the file by ${est.receivedBy}, the target release is ${est.release}.`;
  }
  if (est.kind === "no-testing") {
    return `${section.toUpperCase()}: ${est.reason}${est.next ? ` Next window starts ${est.next.from}.` : ""}`;
  }
  return `${section.toUpperCase()}: check the AICPA score-release page for this date; published windows currently run through mid-2028.`;
}

export function buildPlan2027(input: {
  sections: string[];
  start: string;
  exam: string;
  hoursPerWeek: number;
}): Plan2027 {
  const sections = input.sections.filter(Boolean);
  const weeksCount = Math.max(0, Math.floor(daysBetween(input.start, input.exam) / 7));
  const hpw = Math.max(0, input.hoursPerWeek);
  const hoursPerSection = sections.length ? Math.round((hpw / sections.length) * 2) / 2 : 0;

  const weeks: Plan2027Week[] = Array.from({ length: weeksCount }, (_, i) => {
    const start = addDays(input.start, i * 7);
    const end = addDays(start, 6);
    const blackout = weeksOverlapBlackout(start, end);
    const items: Plan2027Item[] = [];
    if (blackout) items.push({ kind: "blackout" });
    const review = i >= Math.max(0, weeksCount - Math.max(1, Math.round(weeksCount * 0.15)));
    if (review) {
      items.push({ kind: "review", hours: hpw });
      for (const s of sections) items.push({ kind: "simulator", section: s, mode: i === weeksCount - 1 ? "full" : "mini" });
    } else {
      for (const s of sections) items.push({ kind: "study", section: s, hours: hoursPerSection });
      if ((i + 1) % 3 === 0) {
        for (const s of sections) items.push({ kind: "simulator", section: s, mode: "mini" });
      }
    }
    return { index: i + 1, start, end, items, blackout };
  });

  const examBlocked = examDateBlocked(input.exam);
  const planHitsBlackout = weeks.some((w) => w.blackout) || examBlocked;
  const blackoutWarning = planHitsBlackout
    ? `CPA Exam testing is paused July 1–11, 2027 while the AICPA moves to a new delivery platform. Testing resumes July 12, 2027. ${examBlocked ? "Your exam date falls inside that blackout — pick July 12 or later, or a date on or before June 30." : "A study week overlaps the blackout; keep studying, but do not plan a Prometric appointment those days."}`
    : input.exam >= "2027-07-01"
      ? "Your exam is on or after the July 12, 2027 platform launch. Score releases after that date follow the adjusted 2027–2028 windows while items are recalibrated."
      : null;

  const scoreNotes = sections.map((s) => scoreNoteFor(s, input.exam));
  if (input.exam >= PLATFORM_RESUME) {
    const core = CORE_WINDOWS.find((w) => input.exam >= w.from && input.exam <= w.to);
    const disc = DISCIPLINE_WINDOWS.find((w) => input.exam >= w.from && input.exam <= w.to);
    if (core) scoreNotes.push(`Core window target release: ${core.release}.`);
    if (disc) scoreNotes.push(`Discipline window target release: ${disc.release}.`);
  }

  return { weeks, blackoutWarning, scoreNotes, hoursPerSection };
}

export function plan2027ToText(plan: Plan2027, sections: string[]): string {
  const lines = [
    `SimplyCPA 2027 study plan — ${sections.map((s) => s.toUpperCase()).join(", ")}`,
    plan.blackoutWarning ?? "",
    ...plan.scoreNotes,
    "",
  ];
  for (const wk of plan.weeks) {
    lines.push(`Week ${wk.index}: ${wk.start} – ${wk.end}${wk.blackout ? " (blackout overlap)" : ""}`);
    for (const it of wk.items) {
      if (it.kind === "study") lines.push(`  Study ${it.section.toUpperCase()}: ${it.hours} h`);
      if (it.kind === "simulator") lines.push(`  ${it.mode === "full" ? "Full" : "60-min"} simulator: ${it.section.toUpperCase()}`);
      if (it.kind === "review") lines.push(`  Review: ${it.hours} h`);
      if (it.kind === "blackout") lines.push("  No exam appointments (July 1–11, 2027 blackout)");
    }
    lines.push("");
  }
  return lines.filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
}
