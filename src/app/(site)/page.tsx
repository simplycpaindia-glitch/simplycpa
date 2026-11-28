import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { SubjectGrid } from "@/components/home/SubjectGrid";
import { StartHereTeaser } from "@/components/home/StartHereTeaser";
import { QuestionOfTheDay } from "@/components/home/QuestionOfTheDay";
import { RadarPreview } from "@/components/home/RadarPreview";
import { StudySystem } from "@/components/home/StudySystem";
import { ToolsBand } from "@/components/home/ToolsBand";
import { IndianCandidatesTeaser } from "@/components/home/IndianCandidatesTeaser";
import { FaqPreview } from "@/components/home/FaqPreview";
import { BlogPreview } from "@/components/home/BlogPreview";
import { JsonLd } from "@/components/seo/JsonLd";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";

// The home page shows today's Question of the Day, so it is rebuilt hourly.
export const revalidate = 3600;

export const metadata: Metadata = {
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
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={siteJsonLd} />
      {/* Ten sections, most useful first. Quick sheets and official sources are reached
          from the study loop, the hero trust line and the menus rather than their own bands. */}
      <Hero />
      <SubjectGrid />
      <StudySystem />
      <ToolsBand />
      <QuestionOfTheDay />
      <RadarPreview />
      <StartHereTeaser />
      <IndianCandidatesTeaser />
      <FaqPreview />
      <BlogPreview />
    </>
  );
}
