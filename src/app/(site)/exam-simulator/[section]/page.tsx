import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { ExamSimulatorRunner } from "@/components/exam-simulator/ExamSimulatorRunner";
import { getExamForm } from "@/lib/exam-simulator-data";
import { SECTION_META, SCORE_DISCLAIMER, isSimMode, isSimSection, mcqTotal, tbsTotal } from "@/lib/exam-simulator";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return ["far", "aud", "reg", "bar", "isc", "tcp"].map((section) => ({ section }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params;
  if (!isSimSection(section)) return {};
  const s = SECTION_META[section];
  return {
    title: `${s.code} CPA Exam Simulator`,
    description: `Free ${s.code} CPA Exam simulator: ${mcqTotal(section, "full")} multiple-choice questions, ${tbsTotal(section, "full")} task-based simulations, five testlets and a four-hour clock, plus a 60-minute mini-sim and tutor mode.`,
    alternates: { canonical: `/exam-simulator/${section}` },
  };
}

export default async function ExamSimulatorSectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ section: string }>;
  searchParams: Promise<{ mode?: string; seed?: string }>;
}) {
  const { section } = await params;
  if (!isSimSection(section)) notFound();
  const sp = await searchParams;
  const mode = sp.mode && isSimMode(sp.mode) ? sp.mode : null;
  const seed = sp.seed && /^[a-zA-Z0-9_-]{4,64}$/.test(sp.seed) ? sp.seed : `${section}-${mode ?? "full"}-default`;
  const meta = SECTION_META[section];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: `${meta.code} CPA Exam simulator`,
    learningResourceType: "Practice exam",
    educationalLevel: "Professional",
    url: `${SITE_URL}/exam-simulator/${section}`,
    isAccessibleForFree: true,
  };

  if (!mode) {
    return (
      <>
        <JsonLd data={jsonLd} />
        <div className="page-masthead py-10">
          <Container className="max-w-3xl">
            <p className="text-xs text-ink-400">
              <Link href="/exam-simulator" className="hover:text-ink-950">
                Exam simulators
              </Link>{" "}
              / {meta.code}
            </p>
            <h1 className="mt-2 font-display text-3xl font-medium text-ink-950">{meta.code} exam simulator</h1>
            <p className="mt-3 text-ink-400">{meta.name}. Choose a mode. Progress saves in this browser.</p>
            <p className="mt-2 text-sm text-ink-400">{SCORE_DISCLAIMER}</p>
          </Container>
        </div>
        <Container className="max-w-3xl py-8">
          <ul className="grid gap-3">
            {(
              [
                ["full", "Full Exam Mode", `4 hours, five testlets, ${mcqTotal(section, "full")} MCQs and ${tbsTotal(section, "full")} TBS.`],
                ["mini", "Timed Mini-Sim Mode", `60 minutes, ${mcqTotal(section, "mini")} MCQs and ${tbsTotal(section, "mini")} TBS.`],
                ["tutor", "Tutor / Untimed Review Mode", "Check each item and read the explanation as you go."],
              ] as const
            ).map(([id, title, body]) => (
              <li key={id}>
                <Link href={`/exam-simulator/${section}?mode=${id}`} className="block rounded-xl border border-ink-950/10 p-5 hover:border-ink-950/30">
                  <span className="font-semibold text-ink-950">{title}</span>
                  <span className="mt-1 block text-sm text-ink-400">{body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </>
    );
  }

  const form = await getExamForm(section, mode, seed);
  if (!form) notFound();

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="page-masthead py-6">
        <Container className="max-w-6xl">
          <p className="text-xs text-ink-400">
            <Link href="/exam-simulator" className="hover:text-ink-950">
              Exam simulators
            </Link>{" "}
            / {meta.code}
          </p>
          <h1 className="mt-2 font-display text-3xl font-medium text-ink-950">
            {meta.code} · {mode === "full" ? "Full exam" : mode === "mini" ? "60-minute mini-sim" : "Tutor review"}
          </h1>
        </Container>
      </div>
      <Container className="max-w-6xl py-6">
        <ExamSimulatorRunner form={form} />
      </Container>
    </>
  );
}
