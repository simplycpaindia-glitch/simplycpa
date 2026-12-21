import "server-only";
import { prisma } from "@/lib/prisma";
import { areaWeight } from "@/lib/blueprint";
import { pickMock, weightMidpoint } from "@/lib/mini-mock";
import { pickSimulations, seededOrder, splitInto } from "@/lib/full-mock";
import { getSimulations } from "@/lib/tbs";
import { toPublic } from "@/lib/tbs/grade";
import {
  SECTION_META,
  isSimMode,
  isSimSection,
  mcqTotal,
  tbsTotal,
} from "@/lib/exam-simulator";
import type { ExamForm, SimMcq, SimTestlet } from "@/lib/exam-simulator-types";

export type { ExamForm, SimMcq, SimTestlet };

function exhibitScore(sim: { exhibits?: { title: string }[] }): number {
  return sim.exhibits?.length ?? 0;
}

/** Prefer simulations that carry exhibits, then cover as many topics as possible. */
function pickExhibitSims<T extends { slug: string; topic: string; exhibits?: { title: string }[] }>(
  sims: T[],
  count: number,
  seed: string,
): T[] {
  const rich = [...sims].sort((a, b) => exhibitScore(b) - exhibitScore(a) || a.slug.localeCompare(b.slug));
  const withExhibits = rich.filter((s) => exhibitScore(s) > 0);
  const pool = withExhibits.length >= count ? withExhibits : rich;
  return pickSimulations(pool, count, seed);
}

export async function getExamForm(sectionSlug: string, modeSlug: string, seed: string): Promise<ExamForm | null> {
  if (!isSimSection(sectionSlug) || !isSimMode(modeSlug)) return null;
  const section = sectionSlug;
  const mode = modeSlug;
  const meta = SECTION_META[section];
  const subject = await prisma.subject.findUnique({
    where: { slug: section },
    select: { id: true, slug: true, shortName: true, name: true },
  });
  if (!subject) return null;

  const wantMcq = mcqTotal(section, mode);
  const wantTbs = tbsTotal(section, mode);
  const candidates = await prisma.mCQ.findMany({
    where: { status: "PUBLISHED", topic: { subjectId: subject.id, isComingSoon: false } },
    select: { id: true, topicId: true, createdAt: true, topic: { select: { order: true, blueprintArea: true } } },
  });
  const ids = pickMock(
    candidates.map((c) => ({
      id: c.id,
      topicId: c.topicId,
      topicOrder: c.topic.order,
      area: c.topic.blueprintArea,
      createdAt: c.createdAt,
    })),
    {
      subject: `${section}:${seed}`,
      // All current bank items were created in 2026; a far-future week keeps every published question eligible.
      week: "2099-01-01",
      weights: (area) => weightMidpoint(areaWeight(section, area)),
      size: wantMcq,
    },
  );
  const pickedIds = ids.length >= wantMcq ? ids : candidates.map((c) => c.id).slice(0, wantMcq);

  const rows = await prisma.mCQ.findMany({
    where: { id: { in: pickedIds } },
    select: {
      id: true,
      question: true,
      options: { select: { id: true, label: true, text: true }, orderBy: { label: "asc" } },
      topic: { select: { slug: true, title: true, blueprintArea: true } },
    },
  });
  const byId = new Map(rows.map((r) => [r.id, r]));
  const mcqs: SimMcq[] = seededOrder(pickedIds, (id) => id, seed)
    .map((id) => byId.get(id))
    .filter((q): q is NonNullable<typeof q> => !!q)
    .map((q) => ({
      id: q.id,
      question: q.question,
      options: q.options,
      topic: { slug: q.topic.slug, title: q.topic.title },
      area: q.topic.blueprintArea,
    }));

  const allSims = getSimulations(section);
  const sims = pickExhibitSims(allSims, wantTbs, seed).map(toPublic);

  let testlets: SimTestlet[];
  if (mode === "full") {
    const [a, b] = meta.structure.mcq;
    testlets = [
      { kind: "mcq", mcqs: mcqs.slice(0, a) },
      { kind: "mcq", mcqs: mcqs.slice(a, a + b) },
      ...splitInto(sims, meta.structure.tbs).map((group) => ({ kind: "tbs" as const, sims: group })),
    ];
  } else {
    testlets = [
      { kind: "mcq", mcqs },
      { kind: "tbs", sims },
    ];
  }

  return {
    subject: { id: subject.id, slug: section, shortName: subject.shortName, name: subject.name },
    mode,
    seed,
    mcqWeight: meta.structure.mcqWeight,
    testlets,
    complete: mcqs.length === wantMcq && sims.length === wantTbs,
    availableMcq: candidates.length,
    availableTbs: allSims.length,
  };
}
