import { prisma } from "@/lib/prisma";
import { Container, SectionHeading } from "@/components/ui/Container";
import { Accordion } from "@/components/ui/Accordion";
import { LinkedText } from "@/components/content/LinkedText";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";

export async function FaqPreview() {
  const faqs = await prisma.fAQ.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { order: "asc" },
    take: 3,
  });
  if (faqs.length === 0) return null;

  // "Label (/path)" link markers read as plain "Label" in structured data.
  const plain = (t: string) => t.replace(/ \((\/[a-z0-9\-/#]*)\)/g, "");
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: plain(f.answer) },
    })),
  };

  return (
    <section className="py-20">
      <JsonLd data={faqJsonLd} />
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Common questions" title="Frequently asked questions" />
          <Button href="/faq" variant="outline" size="sm">
            View all FAQs
          </Button>
        </div>
        <div className="mt-8 max-w-3xl">
          <Accordion items={faqs.map((f) => ({ id: f.id, question: f.question, answer: <LinkedText text={f.answer} /> }))} />
        </div>
      </Container>
    </section>
  );
}
