import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { ReadinessHistory } from "@/components/exam-simulator/ReadinessHistory";
import { SimulatorBadges } from "@/components/exam-simulator/SimulatorBadges";
import { SECTION_META, SIM_SECTIONS, SCORE_DISCLAIMER, mcqTotal, tbsTotal } from "@/lib/exam-simulator";
import { SITE_URL } from "@/lib/site";
import { getSimulations } from "@/lib/tbs";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Full CPA Exam Simulators: FAR, AUD, REG, BAR, ISC and TCP",
  description:
    "Free Prometric-style CPA Exam simulators for all six sections: official 2026–2027 testlet counts, a four-hour clock, calculator, spreadsheet, TBS exhibits and a Blueprint score report.",
  alternates: { canonical: "/exam-simulator" },
};

export default async function ExamSimulatorHub() {
  const subjects = await prisma.subject.findMany({ orderBy: { order: "asc" }, select: { slug: true, id: true } });
  const mcqCounts = await Promise.all(
    subjects.map(async (s) => ({
      slug: s.slug,
      mcq: await prisma.mCQ.count({ where: { status: "PUBLISHED", topic: { subjectId: s.id, isComingSoon: false } } }),
      tbs: getSimulations(s.slug).length,
    })),
  );
  const bySlug = Object.fromEntries(mcqCounts.map((c) => [c.slug, c]));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "SimplyCPA full CPA Exam simulators",
    itemListElement: SIM_SECTIONS.map((slug, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/exam-simulator/${slug}`,
      name: `${SECTION_META[slug].code} exam simulator`,
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="page-masthead py-12">
        <Container>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gold-700">Practice</p>
          <h1 className="font-display text-4xl font-medium text-ink-950 text-balance">Full CPA Exam simulators</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-400">
            Sit FAR, AUD, REG, BAR, ISC or TCP in the AICPA five-testlet structure. Choose a full four-hour exam, a 60-minute mini-sim, or untimed tutor review.
          </p>
          <p className="mt-3 max-w-2xl text-sm text-ink-400">{SCORE_DISCLAIMER}</p>
        </Container>
      </div>
      <Container className="py-10">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SIM_SECTIONS.map((slug) => {
            const s = SECTION_META[slug];
            const bank = bySlug[slug];
            return (
              <li key={slug} className="rounded-xl border border-ink-950/10 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-gold-700">{s.type}</p>
                <h2 className="mt-1 font-display text-2xl font-medium text-ink-950">{s.code}</h2>
                <p className="text-sm text-ink-400">{s.name}</p>
                <p className="mt-3 text-sm text-ink-800">
                  Full exam: {mcqTotal(slug, "full")} MCQs and {tbsTotal(slug, "full")} TBS. Bank: {bank?.mcq ?? 0} MCQs and {bank?.tbs ?? 0} simulations.
                </p>
                <SimulatorBadges section={slug} />
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link href={`/exam-simulator/${slug}?mode=full`} className="inline-flex min-h-11 items-center rounded-lg bg-brand px-3 text-sm font-medium text-on-brand">
                    Start Full Sim
                  </Link>
                  <Link href={`/exam-simulator/${slug}?mode=mini`} className="inline-flex min-h-11 items-center rounded-lg border border-ink-950/15 px-3 text-sm font-medium">
                    60-Min Mini-Sim
                  </Link>
                  <Link href={`/exam-simulator/${slug}?mode=tutor`} className="inline-flex min-h-11 items-center rounded-lg border border-ink-950/15 px-3 text-sm font-medium">
                    Tutor mode
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-medium text-ink-950">Readiness history</h2>
          <p className="mt-2 max-w-2xl text-sm text-ink-400">Saved in this browser only. Use it to see trend, weak Blueprint areas and what to practice next.</p>
          <div className="mt-6">
            <ReadinessHistory />
          </div>
        </section>
      </Container>
    </>
  );
}
