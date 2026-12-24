import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Container";
import { getSimulations } from "@/lib/tbs";

const SECTIONS = [
  { slug: "far", code: "FAR" },
  { slug: "aud", code: "AUD" },
  { slug: "reg", code: "REG" },
  { slug: "bar", code: "BAR" },
  { slug: "isc", code: "ISC" },
  { slug: "tcp", code: "TCP" },
];

const MOCKS = [
  { name: "Full mock exam", body: "4 hours, five testlets, the real exam's structure.", href: "/mock-exam" },
  { name: "Weekly mini-mock", body: "30 questions in 45 minutes. A quick timed check.", href: "/mini-mock" },
  { name: "Readiness check", body: "Find your weak areas before you book.", href: "/tools/cpa-readiness-check" },
];

/** Free exam-style simulators, one click from the home page. Counts are read from the data, so they're always true. */
export function FreeSimulators() {
  const sections = SECTIONS.map((s) => ({ ...s, count: getSimulations(s.slug).length })).filter((s) => s.count > 0);

  return (
    <section id="free-simulators" className="scroll-mt-20 border-y border-ink-950/10 bg-paper-100 py-14 sm:py-16">
      <Container>
        <SectionHeading
          eyebrow="Free simulators"
          title="Practice in exam conditions, free"
          description="Task-based simulations (TBS) like the real exam, graded instantly with explanations. No account needed."
        />
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {sections.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/cpa/${s.slug}/simulations`}
                className="lift-hover group flex h-full min-h-11 flex-col rounded-2xl border border-ink-950/10 bg-paper-50 p-4 hover:border-ink-950/30"
              >
                <span className="font-display text-xl font-semibold text-ink-950">{s.code}</span>
                <span className="mt-1 text-sm text-ink-400">{s.count} free simulations</span>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-ink-950 group-hover:underline">
                  Open <ArrowRight className="size-3.5" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {MOCKS.map((m) => (
            <li key={m.href}>
              <Link href={m.href} className="lift-hover group block h-full min-h-11 rounded-2xl border border-ink-950/10 bg-paper-50 p-4 hover:border-ink-950/30">
                <span className="font-semibold text-ink-950 group-hover:underline">{m.name}</span>
                <span className="mt-1 block text-sm text-ink-400">{m.body}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-sm text-ink-400">
          Want a full Prometric-style sitting with timed MCQ and TBS testlets? Open the{" "}
          <Link href="/exam-simulator" className="font-medium text-ink-800 underline underline-offset-2 hover:text-ink-950">
            CPA exam simulators
          </Link>{" "}
          for FAR, AUD, REG, BAR, ISC or TCP.
        </p>
      </Container>
    </section>
  );
}
