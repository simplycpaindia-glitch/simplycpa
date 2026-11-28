import "server-only";
import { prisma } from "@/lib/prisma";
import { areaWeight } from "@/lib/blueprint";
import { MOCK_SIZE, currentWeekStart, pickMock, weightMidpoint } from "@/lib/mini-mock";

/** The week's mini-mock for a section: question text and options only, never answers. */
export async function getWeeklyMock(subjectSlug: string, week = currentWeekStart()) {
  const subject = await prisma.subject.findUnique({ where: { slug: subjectSlug }, select: { id: true, slug: true, shortName: true, name: true } });
  if (!subject) return null;
  const candidates = await prisma.mCQ.findMany({
    where: { status: "PUBLISHED", topic: { subjectId: subject.id, isComingSoon: false } },
    select: { id: true, topicId: true, createdAt: true, topic: { select: { order: true, blueprintArea: true } } },
  });
  const ids = pickMock(
    candidates.map((c) => ({ id: c.id, topicId: c.topicId, topicOrder: c.topic.order, area: c.topic.blueprintArea, createdAt: c.createdAt })),
    { subject: subject.slug, week, weights: (area) => weightMidpoint(areaWeight(subject.slug, area)) },
  );
  const rows = await prisma.mCQ.findMany({
    where: { id: { in: ids } },
    select: {
      id: true,
      question: true,
      difficulty: true,
      options: { select: { id: true, label: true, text: true }, orderBy: { label: "asc" } },
      topic: { select: { slug: true, title: true, blueprintArea: true } },
    },
  });
  const byId = new Map(rows.map((r) => [r.id, r]));
  const questions = ids.map((id) => byId.get(id)!).filter(Boolean).map((q) => ({
    id: q.id,
    question: q.question,
    difficulty: q.difficulty,
    options: q.options,
    topic: { slug: q.topic.slug, title: q.topic.title },
    area: q.topic.blueprintArea,
  }));
  return { subject, week, questions, full: questions.length === MOCK_SIZE };
}

