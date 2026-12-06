import "server-only";
import { prisma } from "@/lib/prisma";
import type { SubjectRef } from "@/lib/my-study/derive";

/**
 * Every live topic by section, built from the content files at build time. The progress
 * pages send it to the browser, which joins it with the reader's own data.
 */
export async function getTopicIndex(): Promise<SubjectRef[]> {
  const subjects = await prisma.subject.findMany({
    orderBy: { order: "asc" },
    select: {
      id: true,
      slug: true,
      shortName: true,
      topics: {
        where: { isComingSoon: false },
        orderBy: { order: "asc" },
        select: { id: true, slug: true, title: true, blueprintArea: true, _count: { select: { mcqs: { where: { status: "PUBLISHED" } } } } },
      },
    },
  });
  return subjects.map((s) => ({
    id: s.id,
    slug: s.slug,
    shortName: s.shortName,
    topics: s.topics.map((t) => ({ id: t.id, slug: t.slug, title: t.title, mcqCount: t._count.mcqs, area: t.blueprintArea ?? undefined })),
  }));
}
