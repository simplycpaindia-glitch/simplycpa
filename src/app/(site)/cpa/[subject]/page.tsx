import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/ui/Container";
import { Badge, DifficultyBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { areaWeight, BLUEPRINTS_EDITION, groupByArea } from "@/lib/blueprint";
import { getSimulations } from "@/lib/tbs";
import { SectionProgress, TopicScore, TopicStateBadge } from "@/components/my-study/TopicActions";
import { RichContent } from "@/components/content/RichContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/seo/Breadcrumbs";
import { TableScroll } from "@/components/ui/TableScroll";
import { absoluteTitle, faqJsonLd, seoPage, splitPlacement, withLiveCounts } from "@/lib/seo-package";

async function getSubject(slug: string) {
  return prisma.subject.findUnique({
    where: { slug },
    include: {
      topics: {
        orderBy: { order: "asc" },
        include: { mcqs: { where: { status: "PUBLISHED" }, select: { id: true } }, revisionNote: { select: { id: true } } },
      },
    },
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subject: string }>;
}): Promise<Metadata> {
  const { subject: slug } = await params;
  const subject = await getSubject(slug);
  if (!subject) return {};
  const seo = seoPage(`/cpa/${subject.slug}`);
  const simCount = getSimulations(subject.slug).length;
  const mcqCount = subject.topics.reduce((sum, t) => sum + t.mcqs.length, 0);
  return {
    title: seo ? absoluteTitle(withLiveCounts(seo.title, subject.topics.length, mcqCount, simCount)) : `${subject.shortName} — ${subject.name}`,
    description: seo ? withLiveCounts(seo.description, subject.topics.length, mcqCount, simCount) : subject.description,
    alternates: { canonical: `/cpa/${subject.slug}` },
  };
}

export async function generateStaticParams() {
  const subjects = await prisma.subject.findMany({ select: { slug: true } });
  return subjects.map((s) => ({ subject: s.slug }));
}

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject: slug } = await params;
  const subject = await getSubject(slug);
  if (!subject) notFound();

  // Group topics under their blueprint area, in area order (Area I, II, III…).
  const groups = groupByArea(subject.topics);
  let n = 0;

  const totalMcqs = subject.topics.reduce((sum, t) => sum + t.mcqs.length, 0);
  const simulationCount = getSimulations(subject.slug).length;
  const seo = seoPage(`/cpa/${subject.slug}`);
  const placed = seo ? splitPlacement(withLiveCounts(seo.html, subject.topics.length, totalMcqs, simulationCount)) : null;
  const faqLd = seo ? faqJsonLd(seo.faqs) : null;

  return (
    <>
      {faqLd && <JsonLd data={faqLd} />}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "CPA", href: "/cpa" },
          { name: subject.shortName, href: `/cpa/${subject.slug}` },
        ])}
      />
      <div className="page-masthead py-12">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "CPA", href: "/cpa" },
              { name: subject.shortName },
            ]}
          />

          <div className="flex items-baseline gap-3 flex-wrap">
            <h1 className="font-display text-4xl font-medium text-ink-950">{subject.shortName}</h1>
            <Badge tone={subject.type === "CORE" ? "dark" : "neutral"}>
              {subject.type === "CORE" ? "Core section" : "Discipline"}
            </Badge>
          </div>
          <p className="mt-1 text-lg text-ink-400">{subject.name}</p>
          {placed?.before ? (
            <div className="mt-4 max-w-3xl">
              <RichContent html={placed.before} />
            </div>
          ) : (
            <p className="mt-4 max-w-2xl text-ink-400 leading-relaxed">{subject.description}</p>
          )}

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-400">
            <span>{subject.topics.length} topics</span>
            <span>{totalMcqs} MCQs</span>
            {simulationCount > 0 && (
              <Link href={`/cpa/${subject.slug}/simulations`} className="underline underline-offset-2 hover:text-ink-950">
                {simulationCount} simulations
              </Link>
            )}
            <Link href={`/exam-simulator/${subject.slug}`} className="underline underline-offset-2 hover:text-ink-950">
              {subject.shortName} exam simulator
            </Link>
            <DifficultyBadge difficulty={subject.difficulty} />
            {subject.estimatedHours && <span>~{subject.estimatedHours} hrs total study time</span>}
            {subject.blueprintUrl && (
              <a
                href={subject.blueprintUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-ink-950"
              >
                <ExternalLink className="size-3.5" aria-hidden="true" /> Official Blueprint
              </a>
            )}
          </div>
          <p className="mt-2 text-xs text-ink-400">Last updated {formatDate(subject.lastUpdated)}</p>
        </Container>
      </div>

      <Container className="py-12">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-xl font-medium">Topics by blueprint area</h2>
        </div>
        <SectionProgress topics={subject.topics.filter((t) => !t.isComingSoon).map((t) => ({ id: t.id, mcqCount: t.mcqs.length }))} />

        <TableScroll label={`${subject.shortName} topics`} className="rounded-lg border border-ink-950/10">
          <table className="w-full text-sm">
            <thead className="bg-paper-100 text-left text-xs uppercase tracking-wide text-ink-400">
              <tr>
                <th className="px-4 py-3 w-10">#</th>
                <th className="px-4 py-3">Topic</th>
                <th className="px-4 py-3 text-center">Study</th>
                <th className="px-4 py-3 text-center">Revise</th>
                <th className="px-4 py-3 text-center">Practice</th>
              </tr>
            </thead>
            {groups.map((group) => (
            <tbody key={group.area} className="divide-y divide-ink-950/10 border-t border-ink-950/10">
              <tr className="bg-paper-100/60">
                <th colSpan={5} scope="colgroup" className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider text-gold-700">
                  {group.area}
                  {areaWeight(subject.slug, group.area) && (
                    <span className="ml-2 font-medium normal-case tracking-normal text-ink-400">
                      · {areaWeight(subject.slug, group.area)} of the exam
                    </span>
                  )}
                </th>
              </tr>
              {group.topics.map((topic) => {
                const i = n++;
                if (topic.isComingSoon) {
                  return (
                    <tr key={topic.id} className="opacity-50">
                      <td className="px-4 py-3 text-ink-400">{i + 1}</td>
                      <td className="px-4 py-3">
                        <span className="font-medium text-ink-950">{topic.title}</span>{" "}
                        <Badge tone="neutral">Coming Soon</Badge>
                      </td>
                      <td className="px-4 py-3 text-center text-ink-400">—</td>
                      <td className="px-4 py-3 text-center text-ink-400">—</td>
                      <td className="px-4 py-3 text-center text-ink-400">—</td>
                    </tr>
                  );
                }
                const base = `/cpa/${subject.slug}/${topic.slug}`;
                return (
                  <tr key={topic.id} className="hover:bg-ink-950/[0.02]">
                    <td className="px-4 py-3 text-ink-400">{i + 1}</td>
                    <td className="px-4 py-3">
                      <Link href={base} prefetch={false} className="font-medium text-ink-950 hover:underline">
                        {topic.title}
                      </Link>
                      <TopicStateBadge topicId={topic.id} mcqCount={topic.mcqs.length} />
                      <p className="mt-0.5 text-xs text-ink-400 line-clamp-1">{topic.shortDescription}</p>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <Link href={base} prefetch={false} className="inline-block py-1 font-medium text-ink-800 underline-offset-2 hover:underline">
                        Study<span className="sr-only"> {topic.title}</span>
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {topic.revisionNote ? (
                        <Link href={`/quick-sheets/${subject.slug}/${topic.slug}`} prefetch={false} className="inline-block py-1 font-medium text-ink-800 underline-offset-2 hover:underline">
                          Revise<span className="sr-only"> {topic.title}</span>
                        </Link>
                      ) : (
                        <span className="text-ink-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <Link href={`${base}#mcqs`} prefetch={false} className="inline-block py-1 font-medium text-ink-800 underline-offset-2 hover:underline">
                        {topic.mcqs.length > 0 ? `${topic.mcqs.length} MCQ${topic.mcqs.length === 1 ? "" : "s"}` : "Practice"}
                        <span className="sr-only"> on {topic.title}</span>
                      </Link>
                      <TopicScore topicId={topic.id} mcqCount={topic.mcqs.length} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
            ))}
          </table>
        </TableScroll>
        {placed?.after && (
          <div className="mt-12 max-w-3xl">
            <RichContent html={placed.after} />
          </div>
        )}
        <p className="mt-3 text-xs text-ink-400">
          Area weights are the share of the {subject.shortName} exam from the AICPA&apos;s Uniform CPA Examination Blueprints,{" "}
          {BLUEPRINTS_EDITION}.
          {subject.blueprintUrl && (
            <>
              {" "}
              <a href={subject.blueprintUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink-950">
                Official Blueprint
              </a>
            </>
          )}
        </p>
      </Container>
    </>
  );
}
