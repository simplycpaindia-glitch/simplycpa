import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { Flashcards } from "@/components/glossary/Flashcards";
import { glossary } from "@/lib/glossary";
import { SITE_URL } from "@/lib/site";
import { DECKS } from "../sections";

export const dynamicParams = false;

export function generateStaticParams() {
  return DECKS.map((d) => ({ section: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params;
  const d = DECKS.find((x) => x.slug === section);
  if (!d) return {};
  return {
    title: `${d.short} Flashcards: Free CPA ${d.name} Terms`,
    description: `Free ${d.short} flashcards for the CPA Exam: ${d.name} terms with plain-English definitions. Flip, mark what you know, and keep studying the rest.`,
    alternates: { canonical: `/glossary/flashcards/${d.slug}` },
  };
}

export default async function DeckPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const d = DECKS.find((x) => x.slug === section);
  if (!d) notFound();
  const cards = glossary
    .filter((t) => t.section === d.slug)
    .map((t) => ({ slug: t.slug, term: t.term, definition: t.definition, takeaway: t.takeaways[0] }));
  const url = `${SITE_URL}/glossary/flashcards/${d.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Glossary", item: `${SITE_URL}/glossary` },
      { "@type": "ListItem", position: 2, name: "Flashcards", item: `${SITE_URL}/glossary/flashcards` },
      { "@type": "ListItem", position: 3, name: d.short, item: url },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="border-b border-ink-950/10 bg-paper-100 py-10">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs text-ink-400">
            <Link href="/glossary" className="hover:text-ink-950">
              Glossary
            </Link>
            <span aria-hidden>/</span>
            <Link href="/glossary/flashcards" className="hover:text-ink-950">
              Flashcards
            </Link>
            <span aria-hidden>/</span>
            <span>{d.short}</span>
          </nav>
          <h1 className="font-display text-3xl font-medium text-ink-950 sm:text-4xl">
            {d.short} flashcards: {d.name}
          </h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-400">
            {cards.length} terms. Recall the meaning before you flip. Then study the topic on the{" "}
            <Link href={`/cpa/${d.slug}`} className="text-gold-700 underline underline-offset-2">
              {d.short} page
            </Link>{" "}
            or revise with the{" "}
            <Link href={`/quick-sheets/${d.slug}`} className="text-gold-700 underline underline-offset-2">
              quick sheets
            </Link>
            .
          </p>
        </Container>
      </div>
      <Container className="py-10">
        <Flashcards section={d.slug} cards={cards} />
        <nav aria-label="Other decks" className="mx-auto mt-12 flex max-w-2xl flex-wrap justify-center gap-2 text-sm">
          {DECKS.filter((x) => x.slug !== d.slug).map((x) => (
            <Link key={x.slug} href={`/glossary/flashcards/${x.slug}`} className="rounded-md border border-ink-950/15 px-3 py-1.5 text-ink-800 hover:bg-ink-950/5">
              {x.short} deck
            </Link>
          ))}
        </nav>
      </Container>
    </>
  );
}
