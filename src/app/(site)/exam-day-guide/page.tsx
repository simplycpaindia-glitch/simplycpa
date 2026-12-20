import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { RichContent } from "@/components/content/RichContent";
import { SITE_URL } from "@/lib/site";
import { absoluteTitle, faqJsonLd, seoPage } from "@/lib/seo-package";

const PATH = "/exam-day-guide";
const seo = seoPage(PATH)!;

export const metadata: Metadata = {
  title: absoluteTitle(seo.title),
  description: seo.description,
  alternates: { canonical: PATH },
  openGraph: { type: "article", url: PATH, siteName: "SimplyCPA", title: seo.title },
};

export default function ExamDayGuidePage() {
  const faqLd = faqJsonLd(seo.faqs);
  const jsonLd = [
    faqLd,
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: seo.h1,
      description: seo.description,
      url: `${SITE_URL}${PATH}`,
      mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${PATH}` },
      author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "SimplyCPA", url: SITE_URL },
      publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "SimplyCPA", url: SITE_URL },
      dateModified: "2026-12-09",
      inLanguage: "en",
    },
  ].filter(Boolean);

  return (
    <Container className="max-w-3xl py-16">
      <JsonLd data={jsonLd} />
      <h1 className="font-display text-4xl font-medium text-ink-950">{seo.h1}</h1>
      <p className="mt-2 text-sm text-ink-400">By SimplyCPA · Last updated 9 December 2026.</p>
      <div className="mt-8">
        <RichContent html={seo.html} />
      </div>
    </Container>
  );
}
