import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { SITE_URL as base } from "@/lib/site";
import { RESOURCES_CHECKED } from "@/lib/free-resources";
import { PASS_RATES_CHECKED } from "@/lib/trackers/pass-rates";
import { SCORE_RELEASE_CHECKED } from "@/lib/trackers/score-release";
import { PATHWAYS_CHECKED } from "@/lib/trackers/pathways";
import { ASU_CHECKED } from "@/lib/trackers/asu";
import { allSimulations } from "@/lib/tbs";
import { glossary } from "@/lib/glossary";
import { pulseArticles, pulseLastChanged } from "@/lib/pulse";
import { TOOLS } from "@/lib/tools";
import { COMMUNITY_ENABLED } from "@/lib/community/config";
import { faqCategorySlug } from "@/lib/faq";
import { blogCategorySlug } from "@/lib/blog";
import { CITY_INFO, GUIDES } from "@/lib/guides/data";
import { applySeo } from "@/lib/seo-package";
import { ALL_BOARDS, MORE_BOARDS_READ, boardReadDate } from "@/lib/state-boards";

// Rebuilt at most hourly, so new posts and topics appear without waiting for a deploy.
export const revalidate = 3600;

/** Fallback last-reviewed date when a URL has no content-specific timestamp. */
const REVIEWED = new Date("2026-12-20");

function lastmod(value: Date | string | null | undefined): Date {
  if (!value) return REVIEWED;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? REVIEWED : d;
}

function entry(path: string, value?: Date | string | null): MetadataRoute.Sitemap[number] {
  return { url: `${base}${path}`, lastModified: lastmod(value) };
}

/**
 * Every sitemap URL carries lastModified: a content date when we have one, otherwise the
 * 20 December 2026 review date so crawlers never see a URL without lastmod.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [subjects, topics, posts, quickSheetTopics, faqCategories, latest] = await Promise.all([
    prisma.subject.findMany({ select: { slug: true, lastUpdated: true } }),
    prisma.topic.findMany({
      where: { isComingSoon: false },
      select: { slug: true, updatedAt: true, subject: { select: { slug: true } } },
    }),
    prisma.blogPost.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true, updatedAt: true, category: true },
    }),
    prisma.topic.findMany({
      where: { revisionNote: { isNot: null } },
      select: { slug: true, revisionNote: { select: { updatedAt: true } }, subject: { select: { slug: true } } },
    }),
    prisma.fAQ.groupBy({ by: ["category"], where: { status: "PUBLISHED" }, _max: { updatedAt: true } }),
    Promise.all([
      prisma.topic.aggregate({ where: { isComingSoon: false }, _max: { updatedAt: true } }),
      prisma.blogPost.aggregate({ where: { status: "PUBLISHED" }, _max: { updatedAt: true } }),
      prisma.fAQ.aggregate({ where: { status: "PUBLISHED" }, _max: { updatedAt: true } }),
      prisma.update.aggregate({ _max: { lastVerified: true } }),
      prisma.source.aggregate({ _max: { dateChecked: true } }),
    ]),
  ]);
  const [topicMax, blogMax, faqMax, radarMax, sourceMax] = latest;
  const sheetDate = (t: (typeof quickSheetTopics)[number]) => t.revisionNote?.updatedAt;
  const quickSheetMax = quickSheetTopics.reduce<Date | undefined>((m, t) => {
    const d = sheetDate(t);
    return d && (!m || d > m) ? d : m;
  }, undefined);

  const dated: Record<string, Date | string | null | undefined> = {
    "": topicMax._max.updatedAt,
    "/cpa": topicMax._max.updatedAt,
    "/quick-sheets": quickSheetMax,
    "/blog": blogMax._max.updatedAt,
    "/faq": faqMax._max.updatedAt,
    "/pulse": new Date(Math.max(new Date(pulseLastChanged()).getTime(), radarMax._max.lastVerified?.getTime() ?? 0)),
    "/sources": sourceMax._max.dateChecked,
    // Trackers change when we re-check their official data.
    "/free-cpa-resources": RESOURCES_CHECKED,
    "/cpa-exam-pass-rates": PASS_RATES_CHECKED,
    "/cpa-score-release-dates": SCORE_RELEASE_CHECKED,
    "/cpa-licensure-pathways": PATHWAYS_CHECKED,
    "/fasb-asu-updates": ASU_CHECKED,
    // Full exam simulators and the 2027 planner shipped 21 Dec 2026.
    "/exam-simulator": "2026-12-21",
    "/exam-simulator/far": "2026-12-21",
    "/exam-simulator/aud": "2026-12-21",
    "/exam-simulator/reg": "2026-12-21",
    "/exam-simulator/bar": "2026-12-21",
    "/exam-simulator/isc": "2026-12-21",
    "/exam-simulator/tcp": "2026-12-21",
    "/study-planner": "2026-12-21",
    ...Object.fromEntries(GUIDES.map((g) => [`/${g.slug}`, applySeo(g).checked])),
    ...Object.fromEntries(CITY_INFO.map((c) => [`/us-cpa-in/${c.slug}`, "2026-12-09"])),
  };
  const undated = [
    "/question-of-the-day",
    "/cpa-practice-questions",
    "/free-cpa-simulators",
    "/mini-mock",
    "/mock-exam",
    "/tools",
    ...TOOLS.map((t) => t.href).filter((h) => h.startsWith("/tools/")),
    "/question-of-the-day/archive",
    "/start-here",
    "/roadmap",
    "/fees",
    "/indian-candidates",
    "/us-cpa-fees-in-inr",
    "/cpa-exam-centres-india",
    "/about",
    "/editorial-standards",
    "/changelog",
    "/exam-day-guide",
    "/contact",
    "/privacy",
    "/terms",
    "/disclaimer",
    // Listed once the community is switched on (otherwise the wall is an "opening soon" page).
    ...(COMMUNITY_ENABLED ? ["/what-i-studied", "/community-guidelines"] : []),
  ];

  const staticRoutes: MetadataRoute.Sitemap = [
    ...Object.entries(dated).map(([path, d]) => entry(path, d)),
    ...undated.map((path) => entry(path, REVIEWED)),
  ];

  const subjectRoutes = subjects.map((s) => entry(`/cpa/${s.slug}`, s.lastUpdated));

  const topicRoutes = topics.map((t) => entry(`/cpa/${t.subject.slug}/${t.slug}`, t.updatedAt));

  const quickSheetSubjects = [...new Set(quickSheetTopics.map((t) => t.subject.slug))].map((slug) => {
    const dates = quickSheetTopics.filter((t) => t.subject.slug === slug).map((t) => sheetDate(t)).filter((d): d is Date => !!d);
    const latestSheet = dates.reduce<Date | undefined>((m, d) => (!m || d > m ? d : m), undefined);
    return entry(`/quick-sheets/${slug}`, latestSheet ?? quickSheetMax);
  });

  const quickSheetRoutes = quickSheetTopics.map((t) => entry(`/quick-sheets/${t.subject.slug}/${t.slug}`, sheetDate(t)));

  const blogRoutes = posts.map((p) => entry(`/blog/${p.slug}`, p.updatedAt));

  const sims = allSimulations();
  const simulationRoutes = [
    ...[...new Set(sims.map((s) => s.subject))].map((subject) => entry(`/cpa/${subject}/simulations`)),
    ...sims.map((s) => entry(`/cpa/${s.subject}/simulations/${s.slug}`)),
  ];

  const glossaryRoutes = [
    entry("/glossary"),
    entry("/glossary/flashcards"),
    ...["far", "aud", "reg", "bar", "isc", "tcp"].map((s) => entry(`/glossary/flashcards/${s}`)),
    ...glossary.map((t) => entry(`/glossary/${t.slug}`)),
  ];

  const pulseRoutes = pulseArticles.map((a) => entry(`/pulse/${a.slug}`, a.updated ?? a.published));

  const faqRoutes = faqCategories.map((c) => entry(`/faq/${faqCategorySlug(c.category)}`, c._max.updatedAt));

  // Board-direct jurisdictions are noindex (thin until we read the board's own site), so they stay out.
  const boardRoutes = [
    entry("/state-boards", MORE_BOARDS_READ),
    ...ALL_BOARDS.map((b) => entry(`/state-boards/${b.slug}`, boardReadDate(b))),
  ];
  const blogCategoryRoutes = [...new Set(posts.map((p) => p.category))].map((c) => {
    const dates = posts.filter((p) => p.category === c).map((p) => p.updatedAt);
    const latestPost = dates.reduce<Date | undefined>((m, d) => (!m || d > m ? d : m), undefined);
    return entry(`/blog/category/${blogCategorySlug(c)}`, latestPost ?? blogMax._max.updatedAt);
  });

  return [...staticRoutes, ...pulseRoutes, ...faqRoutes, ...boardRoutes, ...blogCategoryRoutes, ...subjectRoutes, ...topicRoutes, ...simulationRoutes, ...glossaryRoutes, ...quickSheetSubjects, ...quickSheetRoutes, ...blogRoutes];
}
