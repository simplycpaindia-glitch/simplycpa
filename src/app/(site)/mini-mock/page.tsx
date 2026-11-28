import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/ui/Container";
import { MOCK_MINUTES, MOCK_SIZE, currentWeekStart } from "@/lib/mini-mock";
import { addDays } from "@/lib/qotd";
import { formatIsoDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Free CPA Mini-Mocks: Weekly 30-Question Timed Tests",
  description: `A new free ${MOCK_SIZE}-question, ${MOCK_MINUTES}-minute mini-mock for every CPA Exam section each week, weighted like the exam blueprint, with a score report by area and topic.`,
  alternates: { canonical: "/mini-mock" },
};

// The week's dates change every Monday, so the page is rebuilt hourly.
export const revalidate = 3600;

export default async function MiniMockHub() {
  const subjects = await prisma.subject.findMany({ orderBy: { order: "asc" }, select: { id: true, slug: true, shortName: true, name: true, type: true } });
  const week = currentWeekStart();

  return (
    <>
      <div className="border-b border-ink-950/10 bg-paper-100 py-12">
        <Container>
          <h1 className="font-display text-4xl font-medium text-ink-950">Weekly mini-mocks</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-400">
            A fresh {MOCK_SIZE}-question, {MOCK_MINUTES}-minute test for each section every week, with questions split across the
            blueprint areas by their exam weight. Afterwards you get a score report by area and topic, and every explanation.
          </p>
          <p className="mt-3 text-sm text-ink-400">
            This week&apos;s mocks: {formatIsoDate(week)} to {formatIsoDate(addDays(week, 6))}. New ones every Monday (India time).
          </p>
          <p className="mt-2 text-sm text-ink-400">
            Ready for the real length?{" "}
            <Link href="/mock-exam" className="text-gold-700 underline underline-offset-2">
              Take a full four-hour mock exam
            </Link>
            .
          </p>
        </Container>
      </div>

      <Container className="py-10">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((s) => {
            return (
              <li key={s.slug}>
                <Link href={`/mini-mock/${s.slug}`} className="flex h-full flex-col rounded-xl border border-ink-950/10 p-5 hover:border-ink-950/30">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gold-700">{s.type === "CORE" ? "Core" : "Discipline"}</span>
                  <span className="mt-1 font-display text-2xl font-medium text-ink-950">{s.shortName}</span>
                  <span className="text-sm text-ink-400">{s.name}</span>
                  <span className="mt-3 flex items-center gap-1.5 text-xs text-ink-400">
                    <Clock className="size-3.5" aria-hidden /> {MOCK_SIZE} questions · {MOCK_MINUTES} minutes
                  </span>
                  <span className="mt-3 text-sm font-medium text-ink-950">
                    Take this week&apos;s mock →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </>
  );
}
