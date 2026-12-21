import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { RichContent } from "@/components/content/RichContent";
import { formatDate } from "@/lib/utils";
import { SITE_URL } from "@/lib/site";
import { AboutSimplyCPA, Byline } from "@/components/content/AboutSimplyCPA";
import { OnThisPage } from "@/components/content/OnThisPage";
import { ReadingControls } from "@/components/content/ReadingControls";
import { withHeadingIds } from "@/lib/content/headings";
import { linkGlossaryTerms } from "@/lib/content/glossary-links";
import { blogCategorySlug, blogNextLinks } from "@/lib/blog";
import { RelatedReading } from "@/components/content/RelatedReading";
import { BlogToolCta } from "@/components/blog/BlogToolCta";
import { blogToolCta } from "@/lib/blog-tool-cta";
import { absoluteTitle, faqsInHtml, faqJsonLd, seoPage } from "@/lib/seo-package";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { formatReadingTime, readingMinutesFromHtml } from "@/lib/reading";

async function getPost(slug: string) {
  return prisma.blogPost.findUnique({
    where: { slug },
  });
}

/** Up to three other posts, same category first, so readers (and crawlers) keep moving through the site. */
async function getRelatedPosts(post: { id: string; category: string }) {
  const select = { id: true, slug: true, title: true, category: true } as const;
  const sameCategory = await prisma.blogPost.findMany({
    where: { status: "PUBLISHED", category: post.category, id: { not: post.id } },
    orderBy: { publishedAt: "desc" },
    take: 3,
    select,
  });
  if (sameCategory.length >= 3) return sameCategory;
  const others = await prisma.blogPost.findMany({
    where: { status: "PUBLISHED", id: { notIn: [post.id, ...sameCategory.map((p) => p.id)] } },
    orderBy: { publishedAt: "desc" },
    take: 3 - sameCategory.length,
    select,
  });
  return [...sameCategory, ...others];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  const packaged = seoPage(`/blog/${post.slug}`);
  const ABSOLUTE_2027_TITLES = new Set([
    "how-to-do-us-cpa-in-2027-indian-candidates",
    "us-cpa-exam-dates-score-release-2027",
    "us-cpa-2027-study-plan-working-professionals-india",
    "us-cpa-eligibility-licensure-pathways-2027",
    "us-cpa-career-scope-salary-india-2027",
  ]);
  return {
    title: packaged || ABSOLUTE_2027_TITLES.has(post.slug) ? absoluteTitle(post.title) : post.title,
    description: post.excerpt,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: post.title,
      description: post.excerpt,
      siteName: "SimplyCPA",
      section: post.category,
      publishedTime: post.publishedAt?.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      ...(post.coverImageUrl && { images: [post.coverImageUrl] }),
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt },
  };
}

export async function generateStaticParams() {
  const posts = await prisma.blogPost.findMany({ where: { status: "PUBLISHED" }, select: { slug: true } });
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post || post.status !== "PUBLISHED") notFound();

  const related = await getRelatedPosts(post);
  // Glossary links first, so heading ids are added to the final HTML.
  const body = withHeadingIds(linkGlossaryTerms(post.content));
  const url = `${SITE_URL}/blog/${post.slug}`;
  const readingMinutes = readingMinutesFromHtml(post.content);

  const faqs = faqsInHtml(post.content);
  const faqLd = faqJsonLd(faqs);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.excerpt,
      url,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      articleSection: post.category,
      datePublished: post.publishedAt?.toISOString(),
      dateModified: post.updatedAt.toISOString(),
      ...(post.coverImageUrl && { image: post.coverImageUrl }),
      // Articles are credited to SimplyCPA as an organization (see /editorial-standards).
      author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "SimplyCPA", url: SITE_URL },
      publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "SimplyCPA", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Articles", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: post.category, item: `${SITE_URL}/blog/category/${blogCategorySlug(post.category)}` },
        { "@type": "ListItem", position: 4, name: post.title, item: url },
      ],
    },
    ...(faqLd ? [faqLd] : []),
  ];

  return (
    <>
      <div className="page-masthead py-10 sm:py-12">
        <Container>
          <JsonLd data={jsonLd} />
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Articles", href: "/blog" },
              { name: post.category, href: `/blog/category/${blogCategorySlug(post.category)}` },
              { name: post.title },
            ]}
          />
          <Badge tone="gold">{post.category}</Badge>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-medium tracking-tight text-balance sm:text-4xl">{post.title}</h1>
          <div className="mt-3 text-sm text-ink-400">
            <Byline
              published={post.publishedAt ? formatDate(post.publishedAt) : undefined}
              updated={formatDate(post.updatedAt)}
            />
            <p className="tabular-nums">{formatReadingTime(readingMinutes)}</p>
          </div>
        </Container>
      </div>
      <Container className="py-10 sm:py-12">
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12">
        <article className="min-w-0 max-w-3xl">
          <div className="flex justify-end">
            <ReadingControls />
          </div>
          <div className="mt-4">
            <OnThisPage headings={body.headings} variant="inline" />
            <RichContent html={body.html} />
            <BlogToolCta slug={post.slug} cta={blogToolCta(post)} />
            <RelatedReading path={`/blog/${post.slug}`} />
          </div>
          <nav aria-label="Related guides and next steps" className="mt-12 rounded-2xl border border-ink-950/10 bg-paper-100/70 p-5">
            <p className="text-sm font-semibold text-ink-950">Related Guides & Next Steps</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {blogNextLinks(post.category).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} prefetch={false} className="inline-flex min-h-11 items-center rounded-full border border-ink-950/15 bg-paper-50 px-3 py-2 text-sm font-medium text-ink-800 hover:border-ink-950/40 hover:text-ink-950">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <AboutSimplyCPA />

          {related.length > 0 && (
            <section className="mt-16 border-t border-ink-950/10 pt-10">
              <h2 className="font-display text-2xl font-medium tracking-tight">Keep reading</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {related.map((p) => (
                  <Link key={p.id} href={`/blog/${p.slug}`} prefetch={false}>
                    <Card className="lift-hover h-full p-5">
                      <p className="text-xs text-gold-700">{p.category}</p>
                      <h3 className="mt-2 font-display text-base font-semibold leading-snug text-ink-950">{p.title}</h3>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
        <aside className="hidden lg:block">
          <OnThisPage headings={body.headings} variant="sidebar" />
        </aside>
      </div>
    </Container>
    </>
  );
}
