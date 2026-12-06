import type { Metadata } from "next";
import Link from "next/link";
import { Container, SectionHeading } from "@/components/ui/Container";
import { MistakeBookView } from "@/components/my-study/MistakeBookView";
import { getTopicIndex } from "@/lib/my-study/topics";
import { INTERVALS } from "@/lib/mistakes";

export const metadata: Metadata = {
  title: "Mistake Book",
  alternates: { canonical: "/dashboard/mistakes" },
  robots: { index: false, follow: true },
};

export default async function MistakeBookPage() {
  const subjects = await getTopicIndex();
  return (
    <Container className="max-w-3xl py-14">
      <Link href="/dashboard" className="text-xs text-ink-400 hover:text-ink-950">← Your progress</Link>
      <SectionHeading
        as="h1"
        eyebrow="Your CPA Journey"
        title="Mistake book"
        className="mt-3"
        description={`Every question you get wrong comes back ${INTERVALS[0]} day later, then ${INTERVALS[1]}, then ${INTERVALS[2]}. Answering just before you'd forget is what makes it stick. Three spaced correct answers clear it; a wrong one starts it over.`}
      />
      <p className="mt-4 text-sm">
        <Link href="/dashboard/mistakes/flashcards" className="underline underline-offset-2">Flashcards from my mistakes</Link>
        <span className="text-ink-400">: key terms from the topics you&apos;re getting wrong.</span>
      </p>
      <MistakeBookView subjects={subjects} />
    </Container>
  );
}
