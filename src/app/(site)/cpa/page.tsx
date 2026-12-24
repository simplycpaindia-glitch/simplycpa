import type { Metadata } from "next";
import Link from "next/link";
import { Container, SectionHeading } from "@/components/ui/Container";
import { CoreDisciplineExplainer } from "@/components/home/CoreDisciplineExplainer";
import { SubjectGrid } from "@/components/home/SubjectGrid";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/cpa" },
  title: "CPA Exam Sections",
  description:
    "FAR, AUD, REG, and the BAR/ISC/TCP Discipline choice — explore every US CPA Exam section.",
};

export default function CpaIndexPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "CPA", href: "/cpa" }])} />
      <div className="page-masthead py-14">
        <Container>
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "CPA Exam sections" }]} />
          <SectionHeading as="h1"
            eyebrow="CPA Exam"
            title="Every section, in one place"
            description="Three Core sections everyone takes, and one Discipline you choose. Pick a subject below to start studying."
          />
          <p className="mt-4 max-w-2xl text-sm text-ink-400">
            Ready for a timed sitting? Launch a{" "}
            <Link href="/exam-simulator" className="font-medium text-ink-800 underline underline-offset-2 hover:text-ink-950">
              full CPA exam simulator
            </Link>{" "}
            for FAR, AUD, REG, BAR, ISC or TCP.
          </p>
        </Container>
      </div>
      <CoreDisciplineExplainer />
      <SubjectGrid />
    </>
  );
}
