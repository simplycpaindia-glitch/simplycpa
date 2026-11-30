import { glossary } from "@/lib/glossary";

/**
 * Links the first mention of glossary terms in an article's HTML to their glossary pages,
 * the way Investopedia links its term pages. Rules that keep it from getting noisy:
 *  - only multi-word term names (single words like "Materiality" match too much),
 *  - first mention only, at most `max` links per article,
 *  - never inside links, headings, the Crux summary box, tables' header cells or the Sources list.
 */

type Phrase = { re: RegExp; lower: string; slug: string };

const PHRASES: Phrase[] = glossary
  .map((t) => ({ name: t.term.replace(/\s*\([^)]*\)\s*$/, "").trim(), slug: t.slug }))
  .filter(({ name }) => name.split(/\s+/).length >= 2 && name.length >= 8 && !/[()0-9%]/.test(name))
  .sort((a, b) => b.name.length - a.name.length)
  .map(({ name, slug }) => ({
    lower: name.toLowerCase(),
    slug,
    re: new RegExp(`\\b${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+")}s?\\b`, "i"),
  }));

/** Tags whose text is never linked. Counted so nesting works. */
const SKIP = /^(a|h[1-6]|th|code|pre|button|label)$/;

export function linkGlossaryTerms(html: string, { max = 8 }: { max?: number } = {}): string {
  const lowerHtml = html.toLowerCase();
  const candidates = PHRASES.filter((p) => lowerHtml.includes(p.lower));
  if (candidates.length === 0) return html;

  const used = new Set<string>();
  let links = 0;
  let skipDepth = 0;
  let calloutDepth = 0;
  let stopped = false;
  const parts = html.split(/(<[^>]+>)/);

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part) continue;
    if (part.startsWith("<")) {
      const m = part.match(/^<(\/?)([a-zA-Z0-9]+)/);
      if (!m) continue;
      const closing = m[1] === "/";
      const tag = m[2].toLowerCase();
      if (SKIP.test(tag)) skipDepth += closing ? -1 : 1;
      if (tag === "div") {
        if (!closing && /class="[^"]*callout/.test(part)) calloutDepth = 1;
        else if (calloutDepth > 0) calloutDepth += closing ? -1 : 1;
      }
      continue;
    }
    // Everything after the Sources heading is citations: leave it alone.
    if (/^Sources$/.test(part.trim()) && /^<h2/i.test(parts[i - 1] ?? "")) stopped = true;
    if (stopped || skipDepth > 0 || calloutDepth > 0 || links >= max) continue;

    // Find the earliest non-overlapping matches in this text run, longest phrases first.
    const hits: { start: number; end: number; slug: string }[] = [];
    for (const p of candidates) {
      if (used.has(p.slug) || links + hits.length >= max) continue;
      const m = p.re.exec(part);
      if (!m) continue;
      const start = m.index;
      const end = start + m[0].length;
      if (hits.some((h) => start < h.end && end > h.start)) continue;
      hits.push({ start, end, slug: p.slug });
      used.add(p.slug);
    }
    if (hits.length === 0) continue;
    hits.sort((a, b) => a.start - b.start);
    let out = "";
    let pos = 0;
    for (const h of hits) {
      out += part.slice(pos, h.start) + `<a href="/glossary/${h.slug}" class="glossary-link">${part.slice(h.start, h.end)}</a>`;
      pos = h.end;
    }
    parts[i] = out + part.slice(pos);
    links += hits.length;
  }
  return parts.join("");
}
