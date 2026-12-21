import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { Container, SectionHeading } from "@/components/ui/Container";
import { BlogBrowser } from "@/components/blog/BlogBrowser";
import { JsonLd } from "@/components/seo/JsonLd";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { blogCategorySlug, clipExcerpt } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { formatReadingTime, readingMinutesFromHtml } from "@/lib/reading";

export const metadata: Metadata = {
  title: "US CPA Knowledge Center: Auditing, FAR Concepts, Exam Guides and Careers",
  description:
    "Plain-English explainers on auditing, US GAAP and tax concepts, CPA exam guides, fees, eligibility and careers — written for Indian candidates and sourced from official bodies.",
  alternates: { canonical: "/blog" },
};

const FEATURED_2027 = [
  "how-to-do-us-cpa-in-2027-indian-candidates",
  "us-cpa-exam-dates-score-release-2027",
  "us-cpa-2027-study-plan-working-professionals-india",
  "cpa-exam-changes-2027",
];

export default async function BlogIndexPage() {
  const posts = await prisma.blogPost.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    select: { slug: true, title: true, excerpt: true, category: true, publishedAt: true, updatedAt: true, content: true },
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "SimplyCPA Knowledge Center",
    url: `${SITE_URL}/blog`,
  };

  const featured = FEATURED_2027.map((slug) => posts.find((p) => p.slug === slug)).filter((p): p is (typeof posts)[number] => !!p);

  return (
    <>
      <div className="page-masthead py-12 sm:py-14">
        <Container>
          <JsonLd data={jsonLd} />
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Articles" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Knowledge Center"
            title="Articles"
            description="Concepts explained, exam strategy, eligibility and careers. Filter by category or search for a topic."
          />
        </Container>
      </div>
      <Container className="py-12">
        {featured.length > 0 && (
          <section aria-labelledby="featured-2027" className="mb-10 rounded-2xl border border-ink-950/10 bg-paper-100 p-5 sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">2027 guides</p>
                <h2 id="featured-2027" className="mt-1 font-display text-2xl font-medium tracking-tight text-ink-950">
                  Planning the exam in 2027
                </h2>
              </div>
              <Link href="/blog/how-to-do-us-cpa-in-2027-indian-candidates" className="inline-flex min-h-11 items-center text-sm font-medium text-gold-700 underline underline-offset-2">
                Open the 2027 roadmap
              </Link>
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {featured.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} prefetch={false} className="lift-hover flex min-h-11 flex-col rounded-xl border border-ink-950/10 bg-paper-50 p-4 hover:border-ink-950/25">
                    <span className="text-xs font-medium text-gold-700">{post.category}</span>
                    <span className="mt-1 font-display text-lg font-medium leading-snug text-ink-950">{post.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        {posts.length > 0 && (
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-400">
            <span>Category pages:</span>
            {[...new Set(posts.map((p) => p.category))].sort().map((c) => (
              <Link key={c} href={`/blog/category/${blogCategorySlug(c)}`} prefetch={false} className="inline-flex min-h-11 items-center text-gold-700 underline underline-offset-2">
                {c}
              </Link>
            ))}
          </p>
        )}
        <div className="mt-8">
          {posts.length === 0 ? (
            <p className="text-ink-400">No articles published yet.</p>
          ) : (
            <BlogBrowser
              posts={posts.map((p) => ({
                slug: p.slug,
                title: p.title,
                excerpt: clipExcerpt(p.excerpt),
                category: p.category,
                date: p.publishedAt ? formatDate(p.publishedAt) : null,
                updated: formatDate(p.updatedAt),
                reading: formatReadingTime(readingMinutesFromHtml(p.content)),
              }))}
            />
          )}
        </div>
      </Container>
    </>
  );
}
