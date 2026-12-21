import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogCategoryBlurb, blogCategorySlug, clipExcerpt } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import { formatDate } from "@/lib/utils";

/** Published posts in the category this slug stands for, plus every category name for the side list. */
async function load(slug: string) {
  const all = await prisma.blogPost.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    select: { slug: true, title: true, excerpt: true, category: true, publishedAt: true },
  });
  const counts = new Map<string, number>();
  for (const p of all) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  const categories = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name, count]) => ({ name, count }));
  const name = categories.find((c) => blogCategorySlug(c.name) === slug)?.name;
  return { name, categories, posts: all.filter((p) => p.category === name) };
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const { name, posts } = await load(category);
  if (!name) return {};
  return {
    title: `${name}: US CPA Articles and Guides`,
    description: `${posts.length} articles. ${blogCategoryBlurb(name)} Free, plain-English and sourced, for US CPA candidates.`.trim(),
    alternates: { canonical: `/blog/category/${category}` },
  };
}

export default async function BlogCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const { name, categories, posts } = await load(category);
  if (!name || posts.length === 0) notFound();

  const url = `${SITE_URL}/blog/category/${category}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${name}: US CPA articles`,
      url,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, item: `${SITE_URL}/blog/${p.slug}`, url: `${SITE_URL}/blog/${p.slug}` })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Articles", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name, item: url },
      ],
    },
  ];

  return (
    <>
      <div className="page-masthead py-12 sm:py-14">
        <Container>
          <JsonLd data={jsonLd} />
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs text-ink-400">
            <Link href="/" className="inline-flex min-h-11 items-center hover:text-ink-950 sm:min-h-0">Home</Link>
            <span aria-hidden>/</span>
            <Link href="/blog" className="inline-flex min-h-11 items-center hover:text-ink-950 sm:min-h-0">Articles</Link>
            <span aria-hidden>/</span>
            <span>{name}</span>
          </nav>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gold-700">Knowledge Center</p>
          <h1 className="font-display text-4xl font-medium tracking-tight text-ink-950 text-balance">{name}</h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-400">
            {blogCategoryBlurb(name)} {posts.length} {posts.length === 1 ? "article" : "articles"}.
          </p>
        </Container>
      </div>
      <Container className="py-12">
      <nav aria-label="Categories" className="flex flex-wrap gap-2">
        <Link href="/blog" prefetch={false} className="inline-flex min-h-11 items-center rounded-full border border-ink-950/10 bg-paper-100 px-3 py-2 text-sm font-medium text-ink-800 hover:bg-paper-200">
          All articles
        </Link>
        {categories.map((c) =>
          c.name === name ? (
            <span key={c.name} aria-current="page" className="inline-flex min-h-11 items-center rounded-full bg-ink-950 px-3 py-2 text-sm font-medium text-paper-50">
              {c.name} <span className="ml-1 tabular-nums opacity-80">{c.count}</span>
            </span>
          ) : (
            <Link key={c.name} href={`/blog/category/${blogCategorySlug(c.name)}`} prefetch={false} className="inline-flex min-h-11 items-center rounded-full border border-ink-950/10 bg-paper-100 px-3 py-2 text-sm font-medium text-ink-800 hover:bg-paper-200">
              {c.name} <span className="ml-1 tabular-nums opacity-80">{c.count}</span>
            </Link>
          ),
        )}
      </nav>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} prefetch={false} className="lift-hover flex h-full min-h-11 flex-col rounded-2xl border border-ink-950/10 bg-paper-50 p-5 shadow-[var(--shadow-card)] hover:border-ink-950/25">
            <h2 className="font-display text-lg font-semibold leading-snug text-ink-950">{post.title}</h2>
            <p className="mt-2 line-clamp-2 text-sm text-ink-400">{clipExcerpt(post.excerpt)}</p>
            {post.publishedAt && <p className="mt-3 text-xs tabular-nums text-ink-400">{formatDate(post.publishedAt)}</p>}
          </Link>
        ))}
      </div>
    </Container>
    </>
  );
}
