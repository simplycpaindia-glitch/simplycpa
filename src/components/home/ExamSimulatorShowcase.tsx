import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Container";
import { SimulatorBadges } from "@/components/exam-simulator/SimulatorBadges";
import { SECTION_META, SIM_SECTIONS, mcqTotal, tbsTotal } from "@/lib/exam-simulator";

export function ExamSimulatorShowcase() {
  return (
    <section id="exam-simulators" className="scroll-mt-20 border-b border-ink-950/10 bg-paper-50 py-12 sm:py-14">
      <Container>
        <SectionHeading
          eyebrow="Full exam simulators"
          title="Launch a full CPA Exam simulator"
          description="Six Prometric-style sittings with the AICPA 2026–2027 testlet counts, a four-hour clock, calculator, spreadsheet and Blueprint score report. Free, no sign-up."
        />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SIM_SECTIONS.map((slug) => {
            const s = SECTION_META[slug];
            const st = s.structure;
            return (
              <li key={slug} className="flex h-full flex-col rounded-2xl border border-ink-950/10 bg-paper-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-gold-700">{s.type}</p>
                <h3 className="mt-1 font-display text-2xl font-medium text-ink-950">{s.code}</h3>
                <p className="text-sm text-ink-400">{s.name}</p>
                <p className="mt-3 text-sm text-ink-800">
                  {mcqTotal(slug, "full")} MCQs · {tbsTotal(slug, "full")} TBS · 5 testlets · 4 hours · {Math.round(st.mcqWeight * 100)}/{Math.round((1 - st.mcqWeight) * 100)} weighting
                </p>
                <SimulatorBadges section={slug} />
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link href={`/exam-simulator/${slug}?mode=full`} className="inline-flex min-h-11 items-center rounded-lg bg-brand px-3 text-sm font-medium text-on-brand hover:bg-brand-hover">
                    Start Full Sim
                  </Link>
                  <Link href={`/exam-simulator/${slug}?mode=mini`} className="inline-flex min-h-11 items-center rounded-lg border border-ink-950/15 px-3 text-sm font-medium text-ink-950 hover:bg-paper-100">
                    60-Min Mini-Sim
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-6">
          <Link href="/exam-simulator" className="inline-flex items-center gap-1 font-medium text-ink-950 underline-offset-2 hover:underline">
            Open the simulator hub and readiness dashboard <ArrowRight className="size-4" aria-hidden />
          </Link>
        </p>
      </Container>
    </section>
  );
}
