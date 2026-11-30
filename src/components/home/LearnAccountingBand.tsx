import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CALCULATORS } from "@/lib/tools";

const lessons = [
  { label: "The accounting equation", href: "/blog/accounting-equation-explained" },
  { label: "Debits and credits", href: "/blog/debits-and-credits-explained" },
  { label: "Journal entries: 20 examples", href: "/blog/journal-entries-examples" },
  { label: "Adjusting entries", href: "/blog/adjusting-entries-explained" },
  { label: "How the statements connect", href: "/blog/how-financial-statements-connect" },
  { label: "The accounting cycle", href: "/blog/accounting-cycle-steps" },
];

/** Home page band for readers who aren't CPA candidates yet: the beginner series and the calculators. */
export function LearnAccountingBand() {
  const calcs = CALCULATORS.filter((c) => !c.href.includes("cpa-")).slice(0, 8);
  return (
    <section className="border-y border-ink-950/10 bg-paper-100 py-16 sm:py-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Accounting basics" title="Learn accounting from zero" description="Free lessons with worked examples, in the order you need them." />
            <ul className="mt-6 flex flex-col divide-y divide-ink-950/10 border-y border-ink-950/10">
              {lessons.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group flex items-center justify-between py-3 text-ink-950 hover:text-gold-700">
                    {l.label}
                    <ArrowRight className="size-4 opacity-40 group-hover:opacity-100" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <Button href="/blog/accounting-for-beginners-complete-guide" variant="outline" size="sm" className="mt-6">
              The full beginner&apos;s guide
            </Button>
          </div>
          <div>
            <SectionHeading eyebrow="Calculators" title="Free accounting calculators" description="Each one shows the formula, a worked example and the full schedule." />
            <ul className="mt-6 grid gap-px overflow-hidden rounded-lg border border-ink-950/10 bg-ink-950/10 sm:grid-cols-2">
              {calcs.map((c) => (
                <li key={c.href} className="bg-paper-50">
                  <Link href={c.href} className="block h-full p-4 text-sm font-medium text-ink-950 hover:bg-paper-100 hover:underline">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Button href="/tools#calculate" variant="outline" size="sm" className="mt-6">
              All calculators
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
