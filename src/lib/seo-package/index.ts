import type { Guide } from "@/lib/guides/types";
import { SEO_BY_URL, type SeoFaq, type SeoPage } from "./content";

export type { SeoFaq, SeoPage };
export { SEO_PAGES, SEO_BY_URL } from "./content";

export const seoPage = (url: string): SeoPage | undefined => SEO_BY_URL[url];

/** Title tag with no site-name suffix, so the drafted title stays within 60 characters. */
export const absoluteTitle = (title: string) => ({ absolute: title });

/** Drop one h2 section (through the next h2) so a live table is not repeated. */
export function omitSection(html: string, heading: string) {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return html.replace(new RegExp(`<h2>${escaped}</h2>[\\s\\S]*?(?=<h2>|$)`), "");
}

/** Hub drafts mark where the generated topic table belongs. */
export function splitPlacement(html: string) {
  const marker = "<!--PLACEMENT-->";
  const i = html.indexOf(marker);
  if (i < 0) return { before: "", after: html };
  return { before: html.slice(0, i), after: html.slice(i + marker.length) };
}

/** Swap drafted topic/MCQ/simulation counts for the counts on this build. */
export function withLiveCounts(text: string, topics: number, mcqs: number, sims: number) {
  return text
    .replace(/\b\d+ topics\b/g, `${topics} topics`)
    .replace(/\b\d+ practice MCQs\b/g, `${mcqs} practice MCQs`)
    .replace(/\b\d+ MCQs\b/g, `${mcqs} MCQs`)
    .replace(/\b\d+ simulations\b/g, `${sims} simulations`);
}

export function applySeo(guide: Guide, url = `/${guide.slug}`): Guide {
  const seo = SEO_BY_URL[url];
  if (!seo) return guide;
  return {
    ...guide,
    title: seo.title,
    description: seo.description,
    h1: seo.h1,
    intro: "",
    checked: "2026-12-09",
    keyPoints: [],
    articleHtml: seo.html,
    faqs: seo.faqs,
    sources: seo.sources.length ? seo.sources : guide.sources,
  };
}

export function faqJsonLd(faqs: SeoFaq[]) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** FAQs rendered as an h2 plus h3 questions, for pages whose body is HTML. */
export function faqsInHtml(html: string): SeoFaq[] {
  const start = html.search(/<h2>Frequently asked questions<\/h2>/i);
  if (start < 0) return [];
  const slice = html.slice(start);
  const faqs: SeoFaq[] = [];
  for (const m of slice.matchAll(/<h3>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h3>|<h2>|$)/g)) {
    const q = m[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    const a = m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (q && a) faqs.push({ q, a });
  }
  return faqs;
}
