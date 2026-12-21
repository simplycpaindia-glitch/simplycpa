import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/ui/Container";
import { StudyPlanner, type PlannerSubject } from "@/components/planner/StudyPlanner";
import { StudyPlanner2027 } from "@/components/planner/StudyPlanner2027";

export const metadata: Metadata = {
  title: "CPA Study Planner: A Week-by-Week Plan to Your Exam",
  description:
    "Enter your CPA Exam sections, Discipline, exam date and weekly study hours to get a free week-by-week plan, 2027 blackout warnings, score-release notes and simulator milestones.",
  alternates: { canonical: "/study-planner" },
};

export default async function StudyPlannerPage() {
  const subjects = await prisma.subject.findMany({
      orderBy: { order: "asc" },
      select: {
        slug: true,
        shortName: true,
        name: true,
        estimatedHours: true,
        topics: {
          where: { isComingSoon: false },
          orderBy: { order: "asc" },
          select: {
            id: true,
            slug: true,
            title: true,
            blueprintArea: true,
            order: true,
            estimatedMinutes: true,
            difficulty: true,
            _count: { select: { mcqs: { where: { status: "PUBLISHED" } } } },
          },
        },
      },
    });

  const data: PlannerSubject[] = subjects.map((s) => ({
    slug: s.slug,
    shortName: s.shortName,
    name: s.name,
    hours: s.estimatedHours ?? 100,
    topics: s.topics.map((t) => ({
      slug: t.slug,
      title: t.title,
      area: t.blueprintArea,
      order: t.order,
      minutes: t.estimatedMinutes ?? 60,
      difficulty: t.difficulty,
    })),
    mastered: [],
  }));

  return (
    <>
      <div className="page-masthead py-12 print:hidden">
        <Container>
          <h1 className="font-display text-4xl font-medium text-ink-950">Study planner</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-400">
            Pick a section, your exam date and how many hours a week you can study. You&apos;ll get a week-by-week plan through every
            topic in blueprint order, with review weeks and mini-mocks before the exam. The 2027 planner below covers several sections, the July blackout and simulator milestones.
          </p>
        </Container>
      </div>
      <Container className="py-10">
        <StudyPlanner subjects={data} />
        <StudyPlanner2027 />
      </Container>
    </>
  );
}
