"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export type BlogCard = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string | null;
  updated?: string | null;
  reading?: string | null;
};

const PAGE_SIZE = 24;

/** Category filter, search and pagination. Matching cards stay in the HTML so crawlers still see every link. */
export function BlogBrowser({ posts }: { posts: BlogCard[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of posts) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [posts]);

  const q = query.trim().toLowerCase();
  const matches = (p: BlogCard) =>
    (category === "All" || p.category === category) &&
    (!q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  const matched = posts.filter(matches);
  const shown = matched.length;
  const pages = Math.max(1, Math.ceil(shown / PAGE_SIZE));
  const current = Math.min(page, pages);
  const start = (current - 1) * PAGE_SIZE;
  const pageSlugs = new Set(matched.slice(start, start + PAGE_SIZE).map((p) => p.slug));

  const listRef = useRef<HTMLUListElement>(null);

  const chip = (active: boolean) =>
    cn(
      "inline-flex min-h-11 items-center rounded-full border px-3 py-2 text-sm font-medium",
      active ? "border-ink-950 bg-ink-950 text-paper-50" : "border-ink-950/10 bg-paper-100 text-ink-800 hover:border-ink-950/30 hover:bg-paper-200",
    );

  function chooseCategory(next: string) {
    setCategory(next);
    setPage(1);
  }

  return (
    <div>
      <div className="flex flex-col gap-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search articles"
            aria-label="Search articles"
            className="min-h-11 w-full rounded-xl border border-ink-950/15 bg-paper-50 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-ink-950/40"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button type="button" aria-pressed={category === "All"} onClick={() => chooseCategory("All")} className={chip(category === "All")}>
            All <span className="ml-1 tabular-nums opacity-80">{posts.length}</span>
          </button>
          {categories.map(([c, n]) => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => chooseCategory(c)} className={chip(category === c)}>
              {c} <span className="ml-1 tabular-nums opacity-80">{n}</span>
            </button>
          ))}
        </div>
        <p className="scroll-mt-24 text-sm text-ink-400" aria-live="polite">
          {shown} {shown === 1 ? "article" : "articles"}
          {shown > PAGE_SIZE ? ` · page ${current} of ${pages}` : ""}
        </p>
      </div>

      <ul ref={listRef} className="mt-6 grid scroll-mt-24 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <li key={post.slug} hidden={!matches(post) || !pageSlugs.has(post.slug)}>
            <Link href={`/blog/${post.slug}`} prefetch={false} className="lift-hover flex h-full min-h-11 flex-col rounded-2xl border border-ink-950/10 bg-paper-50 p-5 shadow-[var(--shadow-card)] hover:border-ink-950/25">
              <span className="text-xs font-medium uppercase tracking-wide text-gold-700">{post.category}</span>
              <h2 className="mt-2 font-display text-xl font-semibold leading-snug tracking-tight text-ink-950">{post.title}</h2>
              <p className="mt-2 line-clamp-2 text-sm text-ink-400">{post.excerpt}</p>
              <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs tabular-nums text-ink-400">
                {post.reading && <span>{post.reading}</span>}
                {post.date && <span>Published {post.date}</span>}
                {post.updated && post.updated !== post.date && <span>Updated {post.updated}</span>}
              </p>
            </Link>
          </li>
        ))}
      </ul>
      {shown === 0 && <p className="py-8 text-ink-400">No articles match. Try a different word or category.</p>}

      {pages > 1 && (
        <nav aria-label="Article pages" className="mt-8 flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-ink-950/15 px-3 text-sm font-medium disabled:opacity-40"
            disabled={current <= 1}
            onClick={() => {
              setPage(current - 1);
              listRef.current?.scrollIntoView({ block: "start" });
            }}
          >
            Previous
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              aria-current={n === current ? "page" : undefined}
              aria-label={`Page ${n}`}
              className={cn(
                "inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl px-3 text-sm font-medium tabular-nums",
                n === current ? "bg-ink-950 text-paper-50" : "border border-ink-950/15 hover:bg-paper-100",
              )}
              onClick={() => {
                setPage(n);
                listRef.current?.scrollIntoView({ block: "start" });
              }}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-ink-950/15 px-3 text-sm font-medium disabled:opacity-40"
            disabled={current >= pages}
            onClick={() => {
              setPage(current + 1);
              listRef.current?.scrollIntoView({ block: "start" });
            }}
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
