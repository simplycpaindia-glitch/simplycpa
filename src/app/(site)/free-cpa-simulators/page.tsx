import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { FreeSimulators } from "@/components/home/FreeSimulators";
import { allSimulations } from "@/lib/tbs";

export const metadata: Metadata = {
  title: "Free CPA Exam Simulators: Task-Based Simulations for Every Section",
  description:
    "Free CPA exam simulators: task-based simulations (TBS) for FAR, AUD, REG, BAR, ISC and TCP, graded instantly with explanations, plus free full and mini mock exams. No sign-up.",
  alternates: { canonical: "/free-cpa-simulators" },
};

export default function FreeSimulatorsPage() {
  const total = allSimulations().length;
  return (
    <>
      <div className="border-b border-ink-950/10 py-10">
        <Container className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">Free · No sign-up</p>
          <h1 className="mt-2 font-display text-3xl font-medium text-ink-950 sm:text-4xl">Free CPA exam simulators</h1>
          <p className="mt-3 text-ink-400">
            {total} task-based simulations in the exam&apos;s own formats: journal entries, calculations, document review and
            authoritative-literature research. Each one is graded the moment you submit, with an explanation for every cell.
          </p>
          <h2 className="mt-6 font-semibold text-ink-950">How to use them</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-ink-800">
            <li>Finish the topic&apos;s study notes and its MCQs first. Simulations test whether you can apply the rule, not recall it.</li>
            <li>Read the question (the task) before the exhibits, so you know what you are looking for.</li>
            <li>Time yourself: on the real exam most simulations take 15–20 minutes.</li>
            <li>After grading, read the explanation for every cell you got wrong, then retry the simulation a few days later.</li>
          </ol>
          <p className="mt-4 text-sm text-ink-400">
            Also practice with the AICPA&apos;s official sample tests so the real exam&apos;s screen is familiar; they are listed in our{" "}
            <Link href="/free-cpa-resources" className="underline underline-offset-2">free CPA resources</Link>.
            For a full timed sitting (MCQ + TBS testlets), use the{" "}
            <Link href="/exam-simulator" className="underline underline-offset-2">CPA exam simulators</Link>.
          </p>
        </Container>
      </div>
      <FreeSimulators />
    </>
  );
}
