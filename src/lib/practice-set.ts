import "server-only";
import { prisma } from "@/lib/prisma";

/**
 * The free practice question set on /cpa-practice-questions: a fixed spread of questions per
 * section, one from each topic in syllabus order (then a second round, and so on), so the set
 * covers the whole Blueprint instead of piling up in one area.
 *
 * To add more questions to the page, raise PER_SECTION. The picks are stable: raising it adds
 * questions at the end and never reshuffles the ones already there.
 */
export const PER_SECTION = 7;

export const PRACTICE_SECTIONS = ["far", "aud", "reg", "bar", "isc", "tcp"] as const;

export type PracticeQuestion = {
  id: string;
  question: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  options: { id: string; label: string; text: string }[];
  topicTitle: string;
};

export async function getPracticeSet() {
  const subjects = await prisma.subject.findMany({ orderBy: { order: "asc" }, select: { id: true, slug: true, shortName: true, name: true } });
  const sections = [];
  for (const slug of PRACTICE_SECTIONS) {
    const subject = subjects.find((s) => s.slug === slug);
    if (!subject) continue;
    const candidates = await prisma.mCQ.findMany({
      where: { status: "PUBLISHED", topic: { subjectId: subject.id, isComingSoon: false } },
      select: { id: true, createdAt: true, topicId: true, topic: { select: { order: true } } },
      orderBy: [{ createdAt: "asc" }, { id: "asc" }],
    });
    // Group by topic in syllabus order, then take round-robin: first question of each topic, then the second...
    const byTopic = new Map<string, { order: number; ids: string[] }>();
    for (const c of candidates) {
      const entry = byTopic.get(c.topicId) ?? { order: c.topic.order, ids: [] };
      entry.ids.push(c.id);
      byTopic.set(c.topicId, entry);
    }
    const topics = [...byTopic.values()].sort((a, b) => a.order - b.order);
    const ids: string[] = [];
    for (let round = 0; ids.length < PER_SECTION && topics.some((t) => t.ids.length > round); round++) {
      for (const t of topics) {
        if (ids.length >= PER_SECTION) break;
        if (t.ids[round]) ids.push(t.ids[round]);
      }
    }
    const rows = await prisma.mCQ.findMany({
      where: { id: { in: ids } },
      select: {
        id: true,
        question: true,
        difficulty: true,
        options: { select: { id: true, label: true, text: true }, orderBy: { label: "asc" } },
        topic: { select: { title: true } },
      },
    });
    const byId = new Map(rows.map((r) => [r.id, r]));
    const questions: PracticeQuestion[] = ids
      .map((id) => byId.get(id))
      .filter((q): q is NonNullable<typeof q> => !!q)
      .map((q) => ({ id: q.id, question: q.question, difficulty: q.difficulty, options: q.options, topicTitle: q.topic.title }));
    if (questions.length) sections.push({ slug: subject.slug, shortName: subject.shortName, name: subject.name, questions });
  }
  return sections;
}
