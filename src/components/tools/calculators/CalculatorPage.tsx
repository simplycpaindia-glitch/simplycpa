import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { SITE_URL } from "@/lib/site";
import { CALCULATORS } from "@/lib/tools";
import { ToolInteractionBoundary } from "@/components/analytics/ToolInteractionBoundary";

export const proseLink = "text-gold-700 underline underline-offset-2";

/**
 * Page frame for an accounting calculator: the tool, a written explanation (what search engines
 * and readers both need), links to the matching study pages, and the other calculators.
 */
export function CalculatorPage({
  path,
  crumb,
  title,
  intro,
  calculator,
  learn,
  children,
}: {
  path: string;
  crumb: string;
  title: string;
  intro: string;
  calculator: React.ReactNode;
  /** Study pages that teach the concept. */
  learn: { label: string; href: string }[];
  /** The explanation: formula, worked example, exam tips. */
  children: React.ReactNode;
}) {
  const app = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${crumb} (free)`,
    url: `${SITE_URL}${path}`,
    description: intro,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any (runs in the browser)",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
  const others = CALCULATORS.filter((c) => c.href !== path);
  return (
    <ToolPageShell path={path} crumb={crumb} title={title} intro={intro}>
      <JsonLd data={app} />
      <ToolInteractionBoundary toolName={path.replace("/tools/", "")} action="calculate">
        {calculator}
      </ToolInteractionBoundary>
      <article className="mt-16 max-w-3xl border-t border-ink-950/10 pt-10">
        <div className="flex flex-col gap-4 leading-relaxed text-ink-800 [&_h2]:mt-6 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-ink-950 [&_li]:ml-5 [&_ol]:list-decimal [&_ul]:list-disc">
          {children}
        </div>
      </article>
      <section className="mt-12 grid max-w-5xl gap-8 border-t border-ink-950/10 pt-8 md:grid-cols-2">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gold-700">Learn the concept</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {learn.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={proseLink}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gold-700">More free calculators</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {others.map((c) => (
              <li key={c.href}>
                <Link href={c.href} className={proseLink}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </ToolPageShell>
  );
}
