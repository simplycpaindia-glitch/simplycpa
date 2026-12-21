"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, RotateCcw, Shuffle, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type Card = { slug: string; term: string; definition: string; takeaway?: string };

const key = (section: string) => `simplycpa.flashcards.${section}.v1`;

/**
 * Glossary flashcards for one section: term on the front, definition on the back. "Got it"
 * cards are remembered in this browser so the deck shrinks to the ones still being learnt.
 */
export function Flashcards({ section, cards }: { section: string; cards: Card[] }) {
  const [known, setKnown] = useState<Set<string>>(new Set());
  const [order, setOrder] = useState<string[]>(() => cards.map((c) => c.slug));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    let saved: string[] = [];
    try {
      saved = JSON.parse(localStorage.getItem(key(section)) ?? "[]");
    } catch {
      // nothing saved, or storage unavailable
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once after mount so server and client HTML match
    if (Array.isArray(saved) && saved.length) setKnown(new Set(saved));
  }, [section]);

  const save = (next: Set<string>) => {
    setKnown(next);
    try {
      localStorage.setItem(key(section), JSON.stringify([...next]));
    } catch {
      // storage unavailable: progress lasts until the page is closed
    }
  };

  const bySlug = useMemo(() => new Map(cards.map((c) => [c.slug, c])), [cards]);
  const deck = order.filter((s) => !known.has(s));
  const card = deck.length ? bySlug.get(deck[Math.min(pos, deck.length - 1)]) : undefined;

  const go = (d: number) => {
    setFlipped(false);
    setPos((p) => (deck.length ? (p + d + deck.length) % deck.length : 0));
  };
  const mark = (gotIt: boolean) => {
    if (!card) return;
    setFlipped(false);
    if (gotIt) {
      const next = new Set(known);
      next.add(card.slug);
      save(next);
      setPos((p) => Math.min(p, Math.max(deck.length - 2, 0)));
    } else {
      go(1);
    }
  };
  const shuffle = () => {
    const a = [...order];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    setOrder(a);
    setPos(0);
    setFlipped(false);
  };

  const btn = "inline-flex items-center gap-1.5 rounded-md border border-ink-950/15 px-3 py-2 text-sm font-medium text-ink-950 hover:bg-ink-950/5";

  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-ink-400">
        <span aria-live="polite">
          {known.size} of {cards.length} marked as known · {deck.length} left in the deck
        </span>
        <span className="flex gap-2">
          <button type="button" onClick={shuffle} className={btn}>
            <Shuffle className="size-4" aria-hidden /> Shuffle
          </button>
          {known.size > 0 && (
            <button type="button" onClick={() => save(new Set())} className={btn}>
              <RotateCcw className="size-4" aria-hidden /> Reset
            </button>
          )}
        </span>
      </div>

      {card ? (
        <>
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            aria-label={flipped ? "Show the term" : "Show the definition"}
            className={cn(
              "mt-4 flex min-h-[18rem] w-full flex-col items-center justify-center rounded-2xl border p-8 text-center transition-colors",
              flipped ? "border-gold-400/60 bg-gold-500/5" : "border-ink-950/10 bg-paper-100 hover:bg-paper-50",
            )}
          >
            {flipped ? (
              <>
                <span className="text-xs font-semibold uppercase tracking-widest text-gold-700">{card.term}</span>
                <span className="mt-4 text-lg leading-relaxed text-ink-950">{card.definition}</span>
                {card.takeaway && <span className="mt-4 text-sm leading-relaxed text-ink-400">{card.takeaway}</span>}
              </>
            ) : (
              <>
                <span className="font-display text-3xl font-medium text-ink-950 text-balance">{card.term}</span>
                <span className="mt-4 text-sm text-ink-400">Tap to see the definition</span>
              </>
            )}
          </button>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={() => go(-1)} className={btn} aria-label="Previous card">
              <ArrowLeft className="size-4" aria-hidden />
            </button>
            <span className="flex gap-2">
              <button type="button" onClick={() => mark(false)} className={btn}>
                <X className="size-4" aria-hidden /> Still learning
              </button>
              <button type="button" onClick={() => mark(true)} className={cn(btn, "bg-brand text-on-brand hover:bg-brand-hover")}>
                <Check className="size-4" aria-hidden /> Got it
              </button>
            </span>
            <button type="button" onClick={() => go(1)} className={btn} aria-label="Next card">
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </div>
          <p className="mt-3 text-center text-sm">
            <Link href={`/glossary/${card.slug}`} className="text-gold-700 underline underline-offset-2">
              Full entry: takeaways, example and practice questions
            </Link>
          </p>
        </>
      ) : (
        <div className="mt-6 rounded-2xl border border-ink-950/10 p-8 text-center">
          <p className="font-display text-2xl text-ink-950">You&apos;ve marked every card as known.</p>
          <button type="button" onClick={() => save(new Set())} className={cn(btn, "mt-4")}>
            <RotateCcw className="size-4" aria-hidden /> Start again
          </button>
        </div>
      )}
      <p className="mt-6 text-center text-xs text-ink-400">Progress is saved in this browser only.</p>
    </div>
  );
}
