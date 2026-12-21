import { buildSearchIndex } from "@/lib/search-index";

export const revalidate = 3600;

/** Lightweight quick-jump index. Fetched only when the header search opens. */
export async function GET() {
  const items = await buildSearchIndex();
  return Response.json(items, {
    headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
