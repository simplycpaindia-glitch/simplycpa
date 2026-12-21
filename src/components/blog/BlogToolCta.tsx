"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics/track";
import type { BlogToolCta as Cta } from "@/lib/blog-tool-cta";

export function BlogToolCta({ slug, cta }: { slug: string; cta: Cta }) {
  return (
    <aside className="mt-10 rounded-xl border border-gold-400/60 bg-gold-500/5 p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-gold-700">Practice this next</p>
      <p className="mt-2 font-display text-xl font-medium text-ink-950">{cta.label}</p>
      <p className="mt-2 text-sm leading-relaxed text-ink-800">{cta.blurb}</p>
      <Link
        href={cta.href}
        onClick={() => trackEvent("blog_tool_cta_click", { source_slug: slug, target_tool: cta.tool })}
        className="mt-4 inline-flex min-h-11 items-center rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-on-brand hover:bg-brand-hover"
      >
        {cta.label}
      </Link>
    </aside>
  );
}
