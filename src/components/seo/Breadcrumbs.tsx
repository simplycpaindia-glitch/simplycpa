import Link from "next/link";
import { SITE_URL } from "@/lib/site";

export type Crumb = { name: string; href?: string };

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.href === "/" ? "" : c.href}`,
    })),
  };
}

/** Visible trail. Pair with BreadcrumbList JSON-LD on the same page. */
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className ?? "mb-4 text-xs text-ink-400"}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.name}-${i}`} className="inline-flex max-w-full items-center gap-2">
              {item.href && !last ? (
                <Link href={item.href} className="inline-flex min-h-11 items-center hover:text-ink-950 sm:min-h-0">
                  {item.name}
                </Link>
              ) : (
                <span className={last ? "break-words text-ink-800" : undefined} aria-current={last ? "page" : undefined}>
                  {item.name}
                </span>
              )}
              {!last && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
