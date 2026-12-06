"use server";

import { glossary } from "@/lib/glossary";

/**
 * Flashcards for the given topics ("far--leases" style ids). Sent on request so the
 * mistake-flashcards page doesn't ship the whole glossary to every visitor.
 */
export async function getTermCards(topicIds: string[]) {
  if (!Array.isArray(topicIds)) return [];
  const wanted = new Set(topicIds.filter((id) => typeof id === "string").slice(0, 200));
  return glossary
    .filter((t) => wanted.has(`${t.section}--${t.topic}`))
    .map((t) => ({ slug: t.slug, term: t.term, definition: t.definition, takeaway: t.takeaways[0] }));
}
