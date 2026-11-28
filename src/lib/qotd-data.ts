import "server-only";
import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { qotdIdFor, type Candidate } from "@/lib/qotd";

/** Every published MCQ in a stable order (oldest first), once per request. */
export const getCandidates = cache(async (): Promise<Candidate[]> =>
  prisma.mCQ.findMany({
    where: { status: "PUBLISHED" },
    select: { id: true, createdAt: true },
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
  }),
);

/** The full question for a date, or null if there was none. */
export async function getQotd(date: string) {
  const id = qotdIdFor(date, await getCandidates());
  if (!id) return null;
  return prisma.mCQ.findUnique({
    where: { id },
    include: { options: { orderBy: { label: "asc" } }, topic: { include: { subject: true } } },
  });
}

