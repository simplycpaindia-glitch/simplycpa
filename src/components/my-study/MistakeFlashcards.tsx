"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Flashcards, type Card } from "@/components/glossary/Flashcards";
import { getTermCards } from "@/lib/actions/glossary";
import { useHydrated, useStudyData } from "@/lib/my-study/store";
import { mistakeBook } from "@/lib/my-study/derive";
import { istDate } from "@/lib/qotd";

/** Glossary flashcards for the topics behind the reader's open mistakes. */
export function MistakeFlashcards() {
  const data = useStudyData();
  const hydrated = useHydrated();
  const [deck, setDeck] = useState<Card[] | null>(null);
  const [error, setError] = useState(false);

  const book = hydrated ? mistakeBook(data, istDate(new Date())) : null;
  const open = new Set(book ? [...book.due, ...book.upcoming.map((u) => u.mcqId)] : []);
  const topicKey = [...new Set(data.attempts.filter((a) => open.has(a.m)).map((a) => a.t))].sort().join(",");

  useEffect(() => {
    if (!hydrated) return;
    let canceled = false;
    getTermCards(topicKey ? topicKey.split(",") : [])
      .then((cards) => !canceled && setDeck(cards))
      .catch(() => !canceled && setError(true));
    return () => {
      canceled = true;
    };
  }, [hydrated, topicKey]);

  if (!hydrated || (!deck && !error)) return <p className="mt-8 text-sm text-ink-400">Loading your mistake book…</p>;
  if (error) return <p className="mt-8 text-sm text-signal-red">Couldn&apos;t load the cards. Check your connection and reload the page.</p>;

  const topics = topicKey ? topicKey.split(",").length : 0;
  if (deck!.length === 0) {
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
        {deck!.length} term{deck!.length === 1 ? "" : "s"} from {topics} topic{topics === 1 ? "" : "s"} you&apos;ve made mistakes in.
      </p>
      <Flashcards section="mistakes" cards={deck!} />
    </div>
  );
}
