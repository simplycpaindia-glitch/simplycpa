import type { Metadata } from "next";
import Link from "next/link";
import { Container, SectionHeading } from "@/components/ui/Container";
import { MistakeFlashcards } from "@/components/my-study/MistakeFlashcards";
import { getTopicIndex } from "@/lib/my-study/topics";
import { glossary } from "@/lib/glossary";

export const metadata: Metadata = {
  title: "Flashcards From My Mistakes",
  alternates: { canonical: "/dashboard/mistakes/flashcards" },
  robots: { index: false, follow: true },
};

export default async function MistakeFlashcardsPage() {
  const subjects = await getTopicIndex();
  const topicId = new Map(subjects.flatMap((s) => s.topics.map((t) => [`${s.slug}/${t.slug}`, t.id] as const)));
  const cards = glossary.flatMap((t) => {
    const id = topicId.get(`${t.section}/${t.topic}`);
    return id ? [{ slug: t.slug, term: t.term, definition: t.definition, takeaway: t.takeaways[0], topicId: id }] : [];
  });
  return (
    <Container className="max-w-3xl py-14">
      <Link href="/dashboard/mistakes" className="text-xs text-ink-400 hover:text-ink-950">← Mistake book</Link>
      <SectionHeading
        as="h1"
        eyebrow="Your CPA Journey"
        title="Flashcards from my mistakes"
        className="mt-3"
        description="Key terms from the topics behind the questions in your mistake book. As you clear mistakes, their topics drop out of this deck."
      />
      <MistakeFlashcards cards={cards} />
    </Container>
  );
}
