"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/content/headings";
import { cn } from "@/lib/utils";

/**
 * "On this page" contents list. `sidebar` is sticky on wide screens; `inline` is a
 * collapsible list on phones — pass `alwaysInline` on single-column pages so it
 * also shows on wide screens, where there is no sidebar.
 */
export function OnThisPage({
  headings,
  variant,
  alwaysInline = false,
}: {
  headings: Heading[];
  variant: "sidebar" | "inline";
  alwaysInline?: boolean;
}) {
  const [active, setActive] = useState(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length < 3) return;
    const nodes = headings
      .map((h) => document.getElementById(h.id))
      .filter((n): n is HTMLElement => !!n);
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 1] },
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length < 3) return null;

  const list = (
    <ol className="mt-2 space-y-1 text-sm">
      {headings.map((h) => {
        const current = h.id === active;
        return (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              aria-current={current ? "location" : undefined}
              className={cn(
                "block min-h-11 py-2 hover:text-ink-950 hover:underline lg:min-h-0 lg:py-0.5",
                current ? "font-medium text-brand-soft-text" : "text-ink-400",
              )}
            >
              {h.text}
            </a>
          </li>
        );
      })}
    </ol>
  );

  if (variant === "sidebar") {
    return (
      <nav aria-label="On this page" className="sticky top-24 hidden max-h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl border border-ink-950/10 bg-paper-50/80 p-4 lg:block">
        <p className="text-xs font-semibold uppercase tracking-widest text-gold-700">On this page</p>
        {list}
      </nav>
    );
  }
  return (
    <details className={`mb-8 rounded-2xl border border-ink-950/10 bg-paper-100/60 p-4 ${alwaysInline ? "" : "lg:hidden"}`}>
      <summary className="flex min-h-11 cursor-pointer items-center text-sm font-semibold text-ink-950">
        On this page ({headings.length})
      </summary>
      <nav aria-label="On this page">{list}</nav>
    </details>
  );
}
