import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { glossary } from "@/lib/glossary";
import { DECKS } from "./sections";

export const metadata: Metadata = {
  title: "Free CPA Flashcards for FAR, AUD, REG, BAR, ISC and TCP",
  description:
    "Free CPA Exam flashcards built from our glossary: one deck per section, term on the front and a plain-English definition on the back. Mark cards you know and the deck shrinks. No sign-up.",
  alternates: { canonical: "/glossary/flashcards" },
};

export default function FlashcardsHub() {
  return (
    <>
      <div className="border-b border-ink-950/10 bg-paper-100 py-12">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs text-ink-400">
            <Link href="/glossary" className="hover:text-ink-950">
              Glossary
            </Link>
            <span aria-hidden>/</span>
            <span>Flashcards</span>
          </nav>
          <h1 className="font-display text-4xl font-medium text-ink-950">Free CPA flashcards</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-400">
            One deck per exam section, made from our glossary. See the term, recall the meaning, flip to check. Cards you mark as known
            drop out of the deck, and your progress is saved in this browser.
          </p>
        </Container>
      </div>
      <Container className="py-10">
        <ul className="grid gap-px overflow-hidden rounded-lg border border-ink-950/10 bg-ink-950/10 sm:grid-cols-2 lg:grid-cols-3">
          {DECKS.map((d) => {
            const count = glossary.filter((t) => t.section === d.slug).length;
            return (
              <li key={d.slug} className="bg-paper-50">
                <Link href={`/glossary/flashcards/${d.slug}`} className="group flex h-full flex-col p-5 hover:bg-paper-100">
                  <span className="text-xs font-semibold uppercase tracking-widest text-gold-700">{d.short}</span>
                  <span className="mt-1 font-semibold text-ink-950 group-hover:underline">{d.name}</span>
                  <span className="mt-1.5 text-sm text-ink-400">{count} cards</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </>
  );
}
