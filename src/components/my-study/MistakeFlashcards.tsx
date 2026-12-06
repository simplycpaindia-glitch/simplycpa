"use client";

import Link from "next/link";
import { Flashcards, type Card } from "@/components/glossary/Flashcards";
import { useHydrated, useStudyData } from "@/lib/my-study/store";
import { mistakeBook } from "@/lib/my-study/derive";
import { istDate } from "@/lib/qotd";

/** Glossary flashcards for the topics behind the reader's open mistakes. */
export function MistakeFlashcards({ cards }: { cards: (Card & { topicId: string })[] }) {
  const data = useStudyData();
  const hydrated = useHydrated();
  if (!hydrated) return <p className="mt-8 text-sm text-ink-400">Loading your mistake book…</p>;

  const book = mistakeBook(data, istDate(new Date()));
  const open = new Set([...book.due, ...book.upcoming.map((u) => u.mcqId)]);
  const topics = new Set(data.attempts.filter((a) => open.has(a.m)).map((a) => a.t));
  const deck = cards.filter((c) => topics.has(c.topicId));

  if (deck.length === 0) {
    return (
      <p className="mt-8 rounded-lg bg-paper-100 p-4 text-sm text-ink-800">
        {open.size === 0
          ? "Your mistake book is empty, so there are no cards yet. Questions you get wrong add their topics' key terms here."
          : "The topics behind your mistakes don't have glossary terms yet."}{" "}
        <Link href="/glossary/flashcards" className="underline underline-offset-2">Browse all flashcards</Link>
      </p>
    );
  }
  return (
    <div className="mt-8">
      <p className="mb-4 text-sm text-ink-400">
        {deck.length} term{deck.length === 1 ? "" : "s"} from {topics.size} topic{topics.size === 1 ? "" : "s"} you&apos;ve made mistakes in.
      </p>
      <Flashcards section="mistakes" cards={deck} />
    </div>
  );
}
