import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { QuickTabs } from "@/components/home/QuickTabs";
import { StudyPathSelector, type StudyPathSection } from "@/components/home/StudyPathSelector";
import { getSimulations } from "@/lib/tbs";

export async function Hero() {
  // Proof points are counted live, so they're always true.
  const [subjects, topicCount, mcqCount, latestTopic, latestPost] = await Promise.all([
    prisma.subject.findMany({
      orderBy: { order: "asc" },
      include: {
        topics: { select: { isComingSoon: true, mcqs: { where: { status: "PUBLISHED" }, select: { id: true } } } },
      },
    }),
    prisma.topic.count({ where: { isComingSoon: false } }),
    prisma.mCQ.count({ where: { status: "PUBLISHED" } }),
    prisma.topic.aggregate({ where: { isComingSoon: false }, _max: { updatedAt: true } }),
    prisma.blogPost.aggregate({ where: { status: "PUBLISHED" }, _max: { updatedAt: true } }),
  ]);
  const sectionCount = subjects.length;
  const updatedTimes = [latestTopic._max.updatedAt, latestPost._max.updatedAt].filter((d): d is Date => !!d);
  const lastUpdated = updatedTimes.length ? new Date(Math.max(...updatedTimes.map((d) => d.getTime()))) : null;
  const proof = [
    { label: "Exam sections", value: String(sectionCount) },
    { label: "Study topics", value: String(topicCount) },
    { label: "Practice MCQs", value: mcqCount.toLocaleString("en-IN") },
    lastUpdated ? { label: "Library updated", value: formatDate(lastUpdated) } : null,
  ].filter(Boolean) as { label: string; value: string }[];

  const paths: StudyPathSection[] = subjects.map((s) => ({
    code: s.shortName,
    slug: s.slug,
    name: s.name,
    type: s.type === "DISCIPLINE" ? "DISCIPLINE" : "CORE",
    topics: s.topics.filter((t) => !t.isComingSoon).length,
    mcqs: s.topics.reduce((sum, t) => sum + t.mcqs.length, 0),
    simulations: getSimulations(s.slug).length,
  }));

  return (
    <section className="relative overflow-hidden border-b border-ink-950/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_320px_at_0%_0%,color-mix(in_srgb,var(--color-gold-400)_18%,transparent),transparent_60%),radial-gradient(800px_280px_at_100%_0%,color-mix(in_srgb,var(--color-indigo-500)_12%,transparent),transparent_55%)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8 lg:py-20">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
            Free · No sign-up · No phone number · No sales calls
          </p>
          <h1 className="font-display text-4xl font-medium leading-[1.12] tracking-tight text-ink-950 text-balance sm:text-5xl lg:text-[3.35rem]">
            Free US CPA exam prep for Indian candidates.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-400">
            Notes, practice questions, task-based simulators and India-specific fee and eligibility tools for FAR, AUD, REG, BAR, ISC and TCP.
            Simulations, mock exams, flashcards and progress tracking that other prep sites charge for are free here, with no sign-up.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/exam-simulator" size="lg" variant="primary">
              Launch CPA Exam Simulators
            </Button>
            <Button href="/cpa" size="lg" variant="outline">
              Start Studying Free
            </Button>
            <Button href="/indian-candidates" size="lg" variant="outline">
              Check India Eligibility & Fees
            </Button>
          </div>
          <p className="mt-3 text-sm text-ink-400">
            New to the CPA?{" "}
            <Link href="/start-here" className="font-medium text-ink-800 underline underline-offset-2 hover:text-ink-950">
              Start here
            </Link>
            {" · "}
            <Link href="/exam-simulator" className="font-medium text-ink-800 underline underline-offset-2 hover:text-ink-950">
              Try a full exam simulator
            </Link>
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="What's here">
            {proof.map((p) => (
              <div key={p.label} className="rounded-xl border border-ink-950/10 bg-paper-50/80 px-3 py-3">
                <dt className="text-xs text-ink-400">{p.label}</dt>
                <dd className="mt-1 font-display text-base font-medium tabular-nums text-ink-950 sm:text-lg">{p.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-ink-400">
            Independent and written against the AICPA&apos;s exam Blueprints — every official fact links to{" "}
            <Link href="/sources" className="underline underline-offset-2 hover:text-ink-950">
              its source
            </Link>
            .
          </p>
        </div>

        <StudyPathSelector sections={paths} />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
        <QuickTabs />
      </div>
    </section>
  );
}
