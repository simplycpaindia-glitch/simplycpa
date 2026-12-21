"use server";

import { getSimulation } from "@/lib/tbs";
import { grade } from "@/lib/tbs/grade";
import type { GradeResult } from "@/lib/tbs/types";
import { submitMcqAnswer, submitMcqBatch } from "@/lib/actions/mcq";

function cleanSimAnswers(subject: string, slug: string, answers: string[][]): string[][] | null {
  const sim = getSimulation(subject, slug);
  if (!sim || !Array.isArray(answers)) return null;
  return sim.rows.map((row, r) =>
    row.cells.map((_, c) => {
      const v = answers[r]?.[c];
      return typeof v === "string" ? v.slice(0, 200) : "";
    }),
  );
}

function gradeOneSim(subject: string, slug: string, answers: string[][]): GradeResult | null {
  const sim = getSimulation(subject, slug);
  const clean = cleanSimAnswers(subject, slug, answers);
  if (!sim || !clean) return null;
  const result = grade(sim, clean);
  const untouched = clean.every((r) => r.every((v) => v.trim() === ""));
  if (untouched) {
    return {
      ...result,
      correct: 0,
      rows: result.rows.map((r) => ({ ...r, correct: false, cells: r.cells.map((c) => ({ ...c, correct: false })) })),
    };
  }
  return result;
}

/** Grades a finished simulator sitting. Answers never leave the server until this runs. */
export async function gradeExamSimulator(input: {
  subjectId: string;
  subject: string;
  mcqAnswers: { mcqId: string; selectedOptionId: string | null }[];
  simAnswers: { slug: string; answers: string[][] }[];
}): Promise<{
  mcq: Awaited<ReturnType<typeof submitMcqBatch>>;
  sims: { slug: string; result: GradeResult }[];
}> {
  const mcqAnswers = (input.mcqAnswers ?? []).slice(0, 120);
  const mcq = await submitMcqBatch({ subjectId: input.subjectId, mode: "CUSTOM", answers: mcqAnswers });
  const sims = (input.simAnswers ?? []).slice(0, 12).flatMap(({ slug, answers }) => {
    const result = gradeOneSim(input.subject, slug, answers);
    return result ? [{ slug, result }] : [];
  });
  return { mcq, sims };
}

/** Tutor mode: grade one MCQ and return the explanation immediately. */
export async function gradeTutorMcq(input: { mcqId: string; selectedOptionId: string }) {
  return submitMcqAnswer({ mcqId: input.mcqId, selectedOptionId: input.selectedOptionId });
}

/** Tutor mode: grade one simulation and return row-level explanations. */
export async function gradeTutorSim(input: { subject: string; slug: string; answers: string[][] }) {
  return gradeOneSim(input.subject, input.slug, input.answers);
}
