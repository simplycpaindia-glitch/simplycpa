import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PracticeSetTabs } from "@/components/practice/PracticeSetTabs";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPracticeSet } from "@/lib/practice-set";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free CPA Practice Questions with Answers (FAR, AUD, REG, BAR, ISC, TCP)",
  description:
    "Free US CPA exam practice questions for every section, with answers and full explanations. No sign-up. Pick a section, answer the set, and see where you stand.",
  alternates: { canonical: "/cpa-practice-questions" },
};

export default async function PracticeQuestionsPage() {
  const sections = await getPracticeSet();
  const total = sections.reduce((n, s) => n + s.questions.length, 0);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Free CPA Practice Questions",
          url: `${SITE_URL}/cpa-practice-questions`,
          description: metadata.description,
        }}
      />
      <div className="border-b border-ink-950/10 bg-paper-100 py-10">
        <Container className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">Free · No sign-up</p>
          <h1 className="mt-2 font-display text-3xl font-medium text-ink-950 sm:text-4xl">Free CPA practice questions</h1>
          <p className="mt-3 text-ink-400">
            {total} exam-style multiple-choice questions across all six sections, spread over the whole syllabus. Choose a
            section, answer the set, then submit to see every answer explained.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <li>
              <Link href="/question-of-the-day" className="font-medium text-ink-800 underline underline-offset-2">Today&apos;s Question of the Day</Link>
            </li>
            <li>
              <Link href="/question-of-the-day/archive" className="font-medium text-ink-800 underline underline-offset-2">Past daily questions</Link>
            </li>
            <li>
              <Link href="/cpa" className="font-medium text-ink-800 underline underline-offset-2">Practice by topic</Link>
            </li>
            <li>
              <Link href="/mini-mock" className="font-medium text-ink-800 underline underline-offset-2">Timed mini-mocks</Link>
            </li>
          </ul>
        </Container>
      </div>
      <Container className="max-w-3xl py-8">
        <PracticeSetTabs sections={sections} />
        <p className="mt-10 text-sm text-ink-400">
          Want more? Every topic page has its own question bank, and the{" "}
          <Link href="/mock-exam" className="underline underline-offset-2">full mock exams</Link> follow the real exam&apos;s structure.
          Your answers are saved in this browser only and show up in{" "}
          <Link href="/dashboard" className="underline underline-offset-2">My Progress</Link>.
        </p>
      </Container>
    </>
  );
}
