import Link from "next/link";
import type { TopicExtras } from "@/lib/content/topic-extras";

/** Worked entries, traps, related topics and references for a topic, when it has them. */
export function TopicBlocks({
  extras,
  subjectSlug,
  related,
}: {
  extras: TopicExtras;
  subjectSlug: string;
  related: { slug: string; title: string }[];
}) {
  return (
    <div className="mt-10 flex flex-col gap-6">
      {extras.journalEntries && extras.journalEntries.length > 0 && (
        <section aria-labelledby="worked-entries">
          <h2 id="worked-entries" className="font-display text-xl font-medium text-ink-950">Worked journal entries</h2>
          <div className="mt-3 grid gap-4">
            {extras.journalEntries.map((je) => (
              <figure key={je.title} className="break-inside-avoid rounded-lg border border-ink-950/10 p-4">
                <figcaption className="text-sm font-medium text-ink-950">{je.title}</figcaption>
                <table className="mt-2 w-full text-sm tabular-nums">
                  <thead>
                    <tr className="border-b border-ink-950/10 text-xs text-ink-400">
                      <th scope="col" className="py-1 text-left font-medium">Account</th>
                      <th scope="col" className="w-24 py-1 text-right font-medium">Debit</th>
                      <th scope="col" className="w-24 py-1 text-right font-medium">Credit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {je.lines.map(([account, dr, cr], i) => (
                      <tr key={i} className="border-b border-ink-950/5 last:border-0">
                        <td className={cr && !dr ? "py-1.5 pl-6 text-ink-800" : "py-1.5 text-ink-950"}>{account}</td>
                        <td className="py-1.5 text-right text-ink-950">{dr}</td>
                        <td className="py-1.5 text-right text-ink-950">{cr}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {je.note && <p className="mt-2 text-xs leading-relaxed text-ink-400">{je.note}</p>}
              </figure>
            ))}
          </div>
        </section>
      )}

      {extras.traps && extras.traps.length > 0 && (
        <section aria-labelledby="common-traps" className="break-inside-avoid rounded-lg border border-signal-red/20 bg-signal-red/[0.03] p-5">
          <h2 id="common-traps" className="font-display text-xl font-medium text-ink-950">Common exam traps</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-800">
            {extras.traps.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      )}

      {(related.length > 0 || (extras.citations && extras.citations.length > 0)) && (
        <div className="grid gap-6 sm:grid-cols-2">
          {related.length > 0 && (
            <section aria-labelledby="related-topics">
              <h2 id="related-topics" className="text-sm font-semibold uppercase tracking-wide text-ink-400">Related topics</h2>
              <ul className="mt-2 space-y-1 text-sm">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/cpa/${subjectSlug}/${r.slug}`} className="text-ink-800 underline underline-offset-2 hover:text-ink-950">{r.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {extras.citations && extras.citations.length > 0 && (
            <section aria-labelledby="references">
              <h2 id="references" className="text-sm font-semibold uppercase tracking-wide text-ink-400">Where the rules live</h2>
              <ul className="mt-2 space-y-1 text-sm text-ink-800">
                {extras.citations.map((c) => (
                  <li key={c.label}>
                    {c.href ? (
                      <a href={c.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink-950">{c.label}</a>
                    ) : (
                      c.label
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
