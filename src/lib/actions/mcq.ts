"use server";

import { prisma } from "@/lib/prisma";
import { REVIEW_SET_SIZE } from "@/lib/my-study/derive";

/**
 * Server-side answer check. Correct answers are never sent to the client
 * until this action runs (i.e. after the student has already chosen an
 * option), so the initial page HTML/RSC payload never carries them.
 */
export async function submitMcqAnswer(input: {
  mcqId: string;
  selectedOptionId: string;
  sessionId?: string;
  timeSpentSeconds?: number;
}) {
  const [options, mcq] = await Promise.all([
    prisma.mCQOption.findMany({
      where: { mcqId: input.mcqId },
      select: { id: true, label: true, isCorrect: true, rationale: true },
    }),
    prisma.mCQ.findUnique({ where: { id: input.mcqId }, select: { explanation: true, topicId: true } }),
  ]);

  const selected = options.find((o) => o.id === input.selectedOptionId);
  const correctOption = options.find((o) => o.isCorrect);
  const isCorrect = !!selected?.isCorrect;


  return {
    isCorrect,
    correctOptionId: correctOption?.id ?? null,
    // Lets the browser file the answer under its topic for progress and the mistake book.
    topicId: mcq?.topicId ?? null,
    // Sent only after grading, like the correct answer.
    explanation: mcq?.explanation ?? "",
    options: options.map((o) => ({
      id: o.id,
      isCorrect: o.isCorrect,
      rationale: o.rationale,
    })),
  };
}

/**
 * Grades a full practice set in one round trip. Like submitMcqAnswer, no
 * correct-answer data leaves the server until this is called — the practice
 * UI only ever holds question text and option text/labels until submission.
 */
export async function submitMcqBatch(input: {
  topicId?: string;
  /** Section of a mock or section-wide set, so history can be shown per section. */
  subjectId?: string;
  mode: "TOPIC" | "SUBJECT" | "CUSTOM" | "MOCK" | "INCORRECT_REVIEW" | "BOOKMARKED" | "TIMED";
  answers: { mcqId: string; selectedOptionId: string | null; timeSpentSeconds?: number }[];
}) {
  const mcqIds = input.answers.map((a) => a.mcqId);
  const options = await prisma.mCQOption.findMany({
    where: { mcqId: { in: mcqIds } },
    select: { id: true, mcqId: true, label: true, isCorrect: true, rationale: true },
  });
  const mcqs = await prisma.mCQ.findMany({
    where: { id: { in: mcqIds } },
    select: { id: true, explanation: true, topicId: true },
  });

  const optionsByMcq = new Map<string, typeof options>();
  for (const opt of options) {
    const list = optionsByMcq.get(opt.mcqId) ?? [];
    list.push(opt);
    optionsByMcq.set(opt.mcqId, list);
  }

  const graded = input.answers.map((a) => {
    const opts = optionsByMcq.get(a.mcqId) ?? [];
    const correctOption = opts.find((o) => o.isCorrect);
    const isCorrect = a.selectedOptionId != null && correctOption?.id === a.selectedOptionId;
    const mcq = mcqs.find((m) => m.id === a.mcqId);
    return {
      mcqId: a.mcqId,
      topicId: mcq?.topicId ?? null,
      selectedOptionId: a.selectedOptionId,
      correctOptionId: correctOption?.id ?? null,
      isCorrect,
      explanation: mcq?.explanation ?? "",
      options: opts.map((o) => ({ id: o.id, isCorrect: o.isCorrect, rationale: o.rationale })),
    };
  });

  const score = graded.filter((g) => g.isCorrect).length;

  return { score, total: input.answers.length, results: graded };
}



/**
 * Question text and options (no answers) for the mistake book, whose list of due questions
 * lives in the reader's browser.
 */
export async function getReviewQuestions(ids: string[]) {
  const clean = (Array.isArray(ids) ? ids : []).filter((x) => typeof x === "string").slice(0, REVIEW_SET_SIZE);
  if (clean.length === 0) return [];
  const rows = await prisma.mCQ.findMany({
    where: { id: { in: clean }, status: "PUBLISHED" },
    select: {
      id: true,
      question: true,
      difficulty: true,
      options: { select: { id: true, label: true, text: true }, orderBy: { label: "asc" } },
    },
  });
  // Keep the order asked for (most overdue first).
  return clean.flatMap((id) => rows.filter((r) => r.id === id));
}

/** Size of a "weak areas" practice set, and its mix. */
const WEAK_SET_SIZE = 20;

/**
 * A practice set aimed at the reader's gaps in one section: about half from their weakest
 * topics, about a third from mistake-book questions due for review, the rest from anywhere
 * in the section. Topics and due questions come from the reader's browser; the questions
 * are chosen here, without answers.
 */
export async function getWeakAreaSet(input: { subject: string; weakTopicIds: string[]; dueIds: string[] }) {
  const strings = (x: unknown, max: number) => (Array.isArray(x) ? x.filter((v): v is string => typeof v === "string").slice(0, max) : []);
  const weakTopicIds = strings(input.weakTopicIds, 5);
  const dueIds = strings(input.dueIds, 200);
  const subject = typeof input.subject === "string" ? input.subject : "";

  const pool = await prisma.mCQ.findMany({
    where: { status: "PUBLISHED", topic: { subjectId: subject, isComingSoon: false } },
    select: { id: true, topicId: true },
  });
  if (pool.length === 0) return [];

  const shuffle = <T,>(xs: T[]) => {
    const a = [...xs];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const inSection = new Set(pool.map((q) => q.id));
  const picked = new Set<string>();
  const add = (ids: string[], n: number) => {
    for (const id of ids) {
      if (picked.size >= WEAK_SET_SIZE || n <= 0) break;
      if (!picked.has(id)) {
        picked.add(id);
        n--;
      }
    }
  };

  add(shuffle(dueIds.filter((id) => inSection.has(id))), Math.round(WEAK_SET_SIZE * 0.3));
  const weak = new Set(weakTopicIds);
  add(shuffle(pool.filter((q) => weak.has(q.topicId)).map((q) => q.id)), Math.round(WEAK_SET_SIZE * 0.5));
  add(shuffle(pool.map((q) => q.id)), WEAK_SET_SIZE);

  const ids = [...picked];
  const rows = await prisma.mCQ.findMany({
    where: { id: { in: ids } },
    select: {
      id: true,
      question: true,
      difficulty: true,
      options: { select: { id: true, label: true, text: true }, orderBy: { label: "asc" } },
    },
  });
  return shuffle(rows);
}
