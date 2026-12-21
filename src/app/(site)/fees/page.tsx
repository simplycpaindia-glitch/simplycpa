import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Container, SectionHeading } from "@/components/ui/Container";
import { FeeEstimator, type EstimatorFees } from "@/components/fees/FeeEstimator";
import { formatDate } from "@/lib/utils";
import { TableScroll } from "@/components/ui/TableScroll";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/fees" },
  title: "CPA Exam Fee Calculator for India",
  description:
    "Interactive CPA exam fee calculator for India: estimate evaluation, exam and testing fees for your attempts. Full rupee totals are on the fees-in-INR hub.",
};

const TYPE_LABEL: Record<string, string> = {
  APPLICATION: "Application",
  EXAM_SECTION: "Exam section",
  REGISTRATION: "Registration",
  INTERNATIONAL_ADMIN: "International administration",
  EVALUATION: "Credential evaluation",
  ETHICS_EXAM: "Ethics exam",
  OTHER: "Other",
};

export default async function FeesPage() {
  const fees = await prisma.fee.findMany({
    include: { jurisdiction: { select: { name: true } } },
    orderBy: [{ feeType: "asc" }, { label: "asc" }],
  });

  const amountOf = (predicate: (f: (typeof fees)[number]) => boolean) =>
    Number(fees.find(predicate)?.amount ?? 0);

  const intlCore = amountOf((f) => f.feeType === "INTERNATIONAL_ADMIN" && !/discipline/i.test(f.label));
  const estimatorFees: EstimatorFees = {
    application: amountOf((f) => f.feeType === "APPLICATION"),
    evaluation: amountOf((f) => f.feeType === "EVALUATION"),
    registration: amountOf((f) => f.feeType === "REGISTRATION"),
    examSection: amountOf((f) => f.feeType === "EXAM_SECTION"),
    intlCore,
    // NASBA currently charges one flat per-section fee; a Discipline-specific row overrides it.
    intlDiscipline:
      amountOf((f) => f.feeType === "INTERNATIONAL_ADMIN" && /discipline/i.test(f.label)) || intlCore,
  };

  const latestVerified = fees.reduce<Date | null>(
    (latest, f) => (!latest || f.lastVerified > latest ? f.lastVerified : latest),
    null
  );

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "Fee calculator", href: "/fees" }])} />
      <div className="border-b border-ink-950/10 bg-paper-100 py-14">
        <Container>
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Tools", href: "/tools" }, { name: "Fee calculator" }]} />
          <SectionHeading as="h1"
            eyebrow="Interactive calculator"
            title="CPA Exam fee calculator"
            description="Change attempts, testing location and the dollar-rupee rate to estimate your own total. Every figure below carries its source and the date we last checked it, because these fees change and differ by state."
          />
          {latestVerified && (
            <p className="mt-4 text-xs text-ink-400">Figures last verified {formatDate(latestVerified)}</p>
          )}
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-800">
            Looking for the full India exam cost in dollars and rupees, including first-attempt and retake totals? That
            canonical breakdown lives on{" "}
            <Link href="/us-cpa-fees-in-inr" className="font-medium text-gold-700 underline underline-offset-2">
              CPA fees in India (INR)
            </Link>
            . This page is the interactive calculator for your own mix of attempts.
          </p>
        </Container>
      </div>

      <Container className="py-12">
        {fees.length > 0 ? (
          <FeeEstimator fees={estimatorFees} />
        ) : (
          <p className="text-ink-400">Fee data hasn&apos;t been published yet.</p>
        )}

        <h2 className="mt-16 mb-4 font-display text-2xl font-medium">Every fee we track</h2>
        <TableScroll label="Every CPA fee we track" className="rounded-lg border border-ink-950/10">
          <table className="w-full text-sm">
            <thead className="bg-paper-100 text-left text-xs uppercase tracking-wide text-ink-400">
              <tr>
                <th className="px-4 py-3">Fee</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3 text-right">Amount</th>
                <th className="px-4 py-3">Verified</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-950/10">
              {fees.map((f) => (
                <tr key={f.id} className="align-top">
                  <td className="px-4 py-3">
                    <p className="font-medium text-ink-950">{f.label}</p>
                    {f.notes && <p className="mt-1 max-w-md text-xs text-ink-400 leading-relaxed">{f.notes}</p>}
                    <a
                      href={f.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-xs text-gold-700 underline"
                    >
                      Source
                    </a>
                  </td>
                  <td className="px-4 py-3 text-ink-400">{TYPE_LABEL[f.feeType] ?? f.feeType}</td>
                  <td className="px-4 py-3 text-right font-medium tabular-nums">
                    {f.currency} {Number(f.amount).toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-xs text-ink-400 whitespace-nowrap">{formatDate(f.lastVerified)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableScroll>

        <p className="mt-8 max-w-2xl text-xs text-ink-400 leading-relaxed">
          This is an estimate, not a quote. Application and registration fees vary widely by state
          board, evaluation agencies price their reports differently, and NASBA revises its fees
          periodically. Confirm every amount with NASBA and your chosen state board before paying.
          See the <Link href="/indian-candidates" className="underline">CPA for Indian Students</Link> guide
          for how the process fits together.
        </p>
      </Container>
    </>
  );
}
