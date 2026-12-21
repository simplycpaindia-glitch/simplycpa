/**
 * Full CPA Exam simulator: modes, official 2026–2027 testlet structure, scoring,
 * pacing and readiness bands. Pure functions so the engine can be unit-tested.
 *
 * Structure and weights are from the AICPA Uniform CPA Examination Blueprints
 * (effective January 2026; the January 2027 edition keeps the same item counts
 * and weights) and the AICPA "Learn what is tested" page. ISC task-based
 * simulations are 1 + 3 + 2 across testlets 3–5, as published by the AICPA.
 */
import { EXAM_STRUCTURE, weightedPercent, type SectionStructure } from "@/lib/full-mock";

export const SIM_SECTIONS = ["far", "aud", "reg", "bar", "isc", "tcp"] as const;
export type SimSection = (typeof SIM_SECTIONS)[number];

export type SimMode = "full" | "mini" | "tutor";

export const MODE_LABEL: Record<SimMode, string> = {
  full: "Full Exam Mode",
  mini: "Timed Mini-Sim Mode",
  tutor: "Tutor / Untimed Review Mode",
};

export const FULL_MINUTES = 240;
export const MINI_MINUTES = 60;
export const BREAK_MINUTES = 15;
/** Standard break is offered after testlet 3 (the first simulation testlet) in Full mode. */
export const BREAK_AFTER_TESTLET = 3;

export const SECTION_META: Record<
  SimSection,
  { code: string; name: string; type: "Core" | "Discipline"; structure: SectionStructure }
> = {
  far: { code: "FAR", name: "Financial Accounting and Reporting", type: "Core", structure: EXAM_STRUCTURE.far },
  aud: { code: "AUD", name: "Auditing and Attestation", type: "Core", structure: EXAM_STRUCTURE.aud },
  reg: { code: "REG", name: "Taxation and Regulation", type: "Core", structure: EXAM_STRUCTURE.reg },
  bar: { code: "BAR", name: "Business Analysis and Reporting", type: "Discipline", structure: EXAM_STRUCTURE.bar },
  isc: { code: "ISC", name: "Information Systems and Controls", type: "Discipline", structure: EXAM_STRUCTURE.isc },
  tcp: { code: "TCP", name: "Tax Compliance and Planning", type: "Discipline", structure: EXAM_STRUCTURE.tcp },
};

/** Compact weekday sprint: one MCQ testlet and one TBS testlet, 60 minutes. */
export const MINI_STRUCTURE: Record<SimSection, { mcq: number; tbs: number }> = {
  far: { mcq: 12, tbs: 2 },
  aud: { mcq: 18, tbs: 2 },
  reg: { mcq: 16, tbs: 2 },
  bar: { mcq: 12, tbs: 2 },
  isc: { mcq: 20, tbs: 2 },
  tcp: { mcq: 16, tbs: 2 },
};

export function isSimSection(s: string): s is SimSection {
  return (SIM_SECTIONS as readonly string[]).includes(s);
}

export function isSimMode(s: string): s is SimMode {
  return s === "full" || s === "mini" || s === "tutor";
}

export function mcqTotal(section: SimSection, mode: SimMode): number {
  if (mode === "full") return SECTION_META[section].structure.mcq[0] + SECTION_META[section].structure.mcq[1];
  return MINI_STRUCTURE[section].mcq;
}

export function tbsTotal(section: SimSection, mode: SimMode): number {
  if (mode === "full") return SECTION_META[section].structure.tbs.reduce((a, b) => a + b, 0);
  return MINI_STRUCTURE[section].tbs;
}

export function examMinutes(mode: SimMode): number | null {
  if (mode === "full") return FULL_MINUTES;
  if (mode === "mini") return MINI_MINUTES;
  return null;
}

export function testletCount(mode: SimMode): number {
  return mode === "full" ? 5 : 2;
}

/** Suggested minutes per testlet. A pacing guide for practice, not an AICPA rule. */
export function pacingGuide(section: SimSection, mode: SimMode): number[] {
  if (mode === "mini") return [35, 25];
  if (mode === "tutor") return [];
  const st = SECTION_META[section].structure;
  const mcq = st.mcq[0] + st.mcq[1];
  // About 1.8 minutes per MCQ, remainder split across the three TBS testlets.
  const mcqMinutes = Math.round(mcq * 1.8);
  const t1 = Math.round(mcqMinutes / 2);
  const t2 = mcqMinutes - t1;
  const tbsLeft = FULL_MINUTES - mcqMinutes;
  const tbsCounts = st.tbs;
  const tbsItems = tbsCounts.reduce((a, b) => a + b, 0);
  const t3 = Math.round((tbsCounts[0] / tbsItems) * tbsLeft);
  const t4 = Math.round((tbsCounts[1] / tbsItems) * tbsLeft);
  const t5 = tbsLeft - t3 - t4;
  return [t1, t2, t3, t4, t5];
}

export type ReadinessBand = {
  id: "building" | "developing" | "approaching" | "strong" | "very-strong";
  label: string;
  detail: string;
};

/** Practice bands only. Official AICPA scores use IRT equating and a 0–99 scale. */
export function readinessBand(weighted: number): ReadinessBand {
  if (weighted >= 85) {
    return {
      id: "very-strong",
      label: "Very strong practice performance",
      detail: "You answered most items correctly on this form. Keep mixed, timed practice going; this is not a predicted official score.",
    };
  }
  if (weighted >= 75) {
    return {
      id: "strong",
      label: "Strong practice performance",
      detail: "A solid practice result on this form. Official passing is a scaled 75 after IRT equating, which this percentage does not convert to.",
    };
  }
  if (weighted >= 65) {
    return {
      id: "approaching",
      label: "Approaching exam pace",
      detail: "You are close on this practice form. Review weak Blueprint areas and sit another timed set before you book.",
    };
  }
  if (weighted >= 50) {
    return {
      id: "developing",
      label: "Developing",
      detail: "Foundations are forming. Use the Blueprint breakdown to pick the next topics, then retry a mini-sim.",
    };
  }
  return {
    id: "building",
    label: "Building foundations",
    detail: "This form showed gaps. Study the weak areas with notes and untimed questions before another full simulation.",
  };
}

export { weightedPercent };

export type AreaScore = { area: string; right: number; total: number };

export function areaBreakdown(
  items: { area: string | null; correct: boolean }[],
): AreaScore[] {
  const map = new Map<string, { right: number; total: number }>();
  for (const it of items) {
    const key = it.area ?? "Other";
    const cur = map.get(key) ?? { right: 0, total: 0 };
    cur.total++;
    if (it.correct) cur.right++;
    map.set(key, cur);
  }
  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([area, v]) => ({ area, ...v }));
}

export function tbsPercent(rowsRight: number, rowsTotal: number): number {
  if (!rowsTotal) return 0;
  return Math.round((rowsRight / rowsTotal) * 1000) / 10;
}

export function mcqPercent(right: number, total: number): number {
  if (!total) return 0;
  return Math.round((right / total) * 1000) / 10;
}

/** Target seconds: MCQ ~90s, TBS ~18 min on a full exam; mini uses the same unit rates. */
export function targetSeconds(kind: "mcq" | "tbs"): number {
  return kind === "mcq" ? 90 : 18 * 60;
}

export function formatClock(ms: number): string {
  const s = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${m}:${pad(sec)}`;
}

export const SCORE_DISCLAIMER =
  "This is a practice estimate for self-assessment. Official AICPA scores are scaled 0–99 using item response theory (IRT) equating that also reflects question difficulty. A practice percentage does not convert to the 75 needed to pass, and SimplyCPA does not guarantee any exam result.";

export const ATTEMPT_KEY = (section: string, mode: SimMode) => `exam-sim:attempt:${section}:${mode}`;
export const HISTORY_KEY = "exam-sim:history";
export const BEST_KEY = (section: string) => `exam-sim:best:${section}`;

export type HistoryEntry = {
  id: string;
  section: SimSection;
  mode: SimMode;
  at: string;
  mcqPct: number;
  tbsPct: number;
  weighted: number;
  minutesUsed: number;
  weakAreas: string[];
};
