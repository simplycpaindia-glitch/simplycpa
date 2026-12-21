import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ExamSimulatorShowcase } from "@/components/home/ExamSimulatorShowcase";
import { SubjectGrid } from "@/components/home/SubjectGrid";
import { FreeSimulators } from "@/components/home/FreeSimulators";
import { RadarPreview } from "@/components/home/RadarPreview";
import { CollabStrip } from "@/components/home/CollabStrip";
import { ToolsBand } from "@/components/home/ToolsBand";
import { LearnAccountingBand } from "@/components/home/LearnAccountingBand";
import { IndianCandidatesTeaser } from "@/components/home/IndianCandidatesTeaser";
import { FaqPreview } from "@/components/home/FaqPreview";
import { BlogPreview } from "@/components/home/BlogPreview";
import { JsonLd } from "@/components/seo/JsonLd";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";

// Rebuilt hourly so the counts and latest news stay current.
export const revalidate = 3600;

export const metadata: Metadata = {
  // The home page targets the broad searches ("free CPA exam prep", "CPA practice questions",
  // "CPA simulator") while other pages use the "%s · SimplyCPA" template.
  title: { absolute: "Free US CPA Exam Prep: Notes, Practice Questions and Simulators | SimplyCPA" },
  description:
    "Free US CPA exam prep for FAR, AUD, REG, BAR, ISC and TCP: study notes, practice questions with answers, task-based simulators, mock exams, fee and eligibility tools, and CPA news. No sign-up.",
  alternates: { canonical: "/" },
};

// Tells search engines who publishes the site and what it's called (used for the site name in results).
const siteJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon`,
    email: CONTACT_EMAIL,
    publishingPrinciples: `${SITE_URL}/editorial-standards`,
    description:
      "A free US CPA study library: study material, revision notes and practice questions for every exam section, written against official AICPA and NASBA sources.",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: "SimplyCPA.in",
    url: SITE_URL,
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#organization` },
    // Lets search engines offer a search box for the site in results.
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/search?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={siteJsonLd} />
      {/* Kept short on purpose: the hero's tabs reach everything else (Question of the Day,
          mock exams, start-here guide) in one click. */}
      <Hero />
      <ExamSimulatorShowcase />
      <SubjectGrid />
      <FreeSimulators />
      <ToolsBand />
      <LearnAccountingBand />
      <RadarPreview />
      <IndianCandidatesTeaser />
      <FaqPreview />
      <BlogPreview />
      <CollabStrip />
    </>
  );
}
