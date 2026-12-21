import { prisma } from "@/lib/prisma";
import { glossary } from "@/lib/glossary";
import { GUIDES } from "@/lib/guides/data";
import { pulseArticles } from "@/lib/pulse";
import { ALL_JURISDICTION_PAGES } from "@/lib/state-boards";
import { TOOLS } from "@/lib/tools";
import type { SearchHit } from "@/lib/search-match";

export type { SearchHit };

const HUBS: SearchHit[] = [
  { href: "/start-here", title: "Start Here", group: "Hubs", keywords: "new beginner first steps" },
  { href: "/cpa", title: "Study notes by section", group: "Hubs", keywords: "far aud reg bar isc tcp notes" },
  { href: "/quick-sheets", title: "Quick Sheets", group: "Hubs", keywords: "revision formulas" },
  { href: "/cpa-practice-questions", title: "Practice questions", group: "Hubs", keywords: "mcq questions" },
  { href: "/exam-simulator", title: "Exam simulators", group: "Hubs", keywords: "prometric full exam far aud reg bar isc tcp" },
  { href: "/exam-simulator/far", title: "FAR exam simulator", group: "Hubs", keywords: "far full sim mini" },
  { href: "/exam-simulator/aud", title: "AUD exam simulator", group: "Hubs", keywords: "aud full sim mini" },
  { href: "/exam-simulator/reg", title: "REG exam simulator", group: "Hubs", keywords: "reg full sim mini" },
  { href: "/exam-simulator/bar", title: "BAR exam simulator", group: "Hubs", keywords: "bar full sim mini" },
  { href: "/exam-simulator/isc", title: "ISC exam simulator", group: "Hubs", keywords: "isc full sim mini" },
  { href: "/exam-simulator/tcp", title: "TCP exam simulator", group: "Hubs", keywords: "tcp full sim mini" },
  { href: "/free-cpa-simulators", title: "Free simulators", group: "Hubs", keywords: "tbs simulations" },
  { href: "/mock-exam", title: "Full mock exams", group: "Hubs", keywords: "practice test" },
  { href: "/mini-mock", title: "Weekly mini-mocks", group: "Hubs", keywords: "practice test" },
  { href: "/tools", title: "Calculators and tools", group: "Hubs", keywords: "calculator eligibility planner" },
  { href: "/indian-candidates", title: "CPA for Indian candidates", group: "Hubs", keywords: "india eligibility cost process" },
  { href: "/state-boards", title: "CPA requirements by state", group: "Hubs", keywords: "state board jurisdiction" },
  { href: "/us-cpa-fees-in-inr", title: "US CPA fees in INR", group: "Hubs", keywords: "cost rupees fees" },
  { href: "/cpa-exam-centres-india", title: "Exam centers in India", group: "Hubs", keywords: "prometric cities" },
  { href: "/blog", title: "Articles", group: "Hubs", keywords: "blog guides knowledge center" },
  { href: "/glossary", title: "CPA glossary", group: "Hubs", keywords: "terms definitions" },
  { href: "/faq", title: "FAQs", group: "Hubs", keywords: "questions answers" },
  { href: "/pulse", title: "The CPA Pulse", group: "Hubs", keywords: "news updates" },
  { href: "/roadmap", title: "CPA roadmap", group: "Hubs", keywords: "eligibility license" },
  { href: "/cpa-score-release-dates", title: "Score release dates", group: "Hubs", keywords: "aicpa scores" },
  { href: "/study-planner", title: "Study planner", group: "Hubs", keywords: "schedule plan 2027 blackout" },
  { href: "/dashboard", title: "My Progress", group: "Hubs", keywords: "dashboard bookmarks" },
];

/** Compact site index for the header quick-jump. Loaded only when search opens. */
export async function buildSearchIndex(): Promise<SearchHit[]> {
  const [subjects, topics, posts] = await Promise.all([
    prisma.subject.findMany({ orderBy: { order: "asc" }, select: { slug: true, shortName: true, name: true } }),
    prisma.topic.findMany({
      where: { isComingSoon: false },
      select: { slug: true, title: true, shortDescription: true, subject: { select: { slug: true, shortName: true } } },
    }),
    prisma.blogPost.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true, title: true, excerpt: true, category: true },
    }),
  ]);

  return [
    ...HUBS,
    ...subjects.map((s) => ({
      href: `/cpa/${s.slug}`,
      title: `${s.shortName} — ${s.name}`,
      group: "Sections",
      keywords: `${s.shortName} ${s.name} notes`,
    })),
    ...topics.map((t) => ({
      href: `/cpa/${t.subject.slug}/${t.slug}`,
      title: t.title,
      group: `${t.subject.shortName} notes`,
      keywords: t.shortDescription,
    })),
    ...TOOLS.map((t) => ({ href: t.href, title: t.name, group: "Tools", keywords: t.blurb })),
    ...GUIDES.map((g) => ({ href: `/${g.slug}`, title: g.short, group: "India guides", keywords: g.description })),
    ...ALL_JURISDICTION_PAGES.map((b) => ({
      href: `/state-boards/${b.slug}`,
      title: `${b.name} CPA requirements`,
      group: "States",
      keywords: `${b.name} state board`,
    })),
    ...posts.map((p) => ({
      href: `/blog/${p.slug}`,
      title: p.title,
      group: "Articles",
      keywords: `${p.category} ${p.excerpt}`,
    })),
    ...glossary.map((t) => ({
      href: `/glossary/${t.slug}`,
      title: t.term,
      group: "Glossary",
      keywords: t.section,
    })),
    ...pulseArticles.map((a) => ({
      href: `/pulse/${a.slug}`,
      title: a.title,
      group: "News",
      keywords: a.summary,
    })),
  ];
}
