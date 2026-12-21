import { MapPin, IndianRupee, FileCheck, Clock } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { INDIA_TEST_CITIES, indiaTestCitiesText } from "@/lib/india";

const points = [
  { icon: MapPin, label: `${INDIA_TEST_CITIES.length} Indian testing cities`, body: `${indiaTestCitiesText()}.` },
  { icon: FileCheck, label: "Credential evaluation first", body: "Your degrees need evaluating by an agency your state board accepts before it will make you eligible." },
  { icon: IndianRupee, label: "Real, changing costs", body: "Application, exam, and international administration fees vary by state and change — always verify with NASBA." },
  { icon: Clock, label: "12–18 months, typically", body: "Most working Indian candidates finish all four sections in 12–18 months of consistent study." },
];

export function IndianCandidatesTeaser() {
  return (
    <section className="border-y border-ink-950/10 bg-paper-100 py-16 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="CPA for Indian Students"
              title="Eligibility, evaluation, and cost — explained plainly"
              description="State selection, credential evaluation, NASBA, NIES, international testing — the actual process for Indian CA students, commerce graduates, and working professionals."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/indian-candidates" variant="primary">
                Read the full guide
              </Button>
              <Button href="/us-cpa-fees-in-inr" variant="outline">
                CPA fees in INR
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {points.map((p) => (
              <div key={p.label} className="surface-card rounded-2xl p-5">
                <p.icon className="mb-3 size-5 text-gold-700" />
                <p className="font-medium text-ink-950">{p.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-400">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
