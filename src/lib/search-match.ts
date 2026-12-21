export type SearchHit = {
  href: string;
  title: string;
  group: string;
  keywords: string;
};

export function matchSearchHits(index: SearchHit[], query: string, limit = 12): SearchHit[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return index.filter((h) => h.group === "Hubs").slice(0, limit);
  const scored = index
    .map((hit) => {
      const title = hit.title.toLowerCase();
      const hay = `${title} ${hit.group} ${hit.keywords}`.toLowerCase();
      if (!words.every((w) => hay.includes(w))) return null;
      const titleHits = words.filter((w) => title.includes(w)).length;
      return { hit, score: titleHits * 4 + (title.startsWith(words[0]) ? 3 : 0) };
    })
    .filter((x): x is { hit: SearchHit; score: number } => x !== null)
    .sort((a, b) => b.score - a.score || a.hit.title.localeCompare(b.hit.title));
  return scored.slice(0, limit).map((x) => x.hit);
}
