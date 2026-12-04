import { createHash } from "node:crypto";
import legacyIds from "../../../prisma/seed-data/legacy-ids.json";
import type { SubjectSeed } from "../../../prisma/seed-data/types";
import { far } from "../../../prisma/seed-data/far";
import { aud } from "../../../prisma/seed-data/aud";
import { reg } from "../../../prisma/seed-data/reg";
import { bar } from "../../../prisma/seed-data/bar";
import { isc } from "../../../prisma/seed-data/isc";
import { tcp } from "../../../prisma/seed-data/tcp";
import { faqs } from "../../../prisma/seed-data/faqs";
import { blogPosts } from "../../../prisma/seed-data/blog";
import { sources } from "../../../prisma/seed-data/facts";
import { mcqBank } from "../../../prisma/seed-data/mcq-bank";

/**
 * A short fingerprint of every piece of content that has its own "last updated" date.
 * prisma/seed-data/content-dates.json records the fingerprint each piece had when its date was
 * set; `npm run content:dates` updates that file. Kept free of "server-only" so the script can
 * import it.
 *
 * Keys: subject:<s>, topic:<s>/<t> (title, details and questions), study:<s>/<t>,
 * sheet:<s>/<t>, faq:<id>, blog:<slug>, source:<url>.
 */
export const shortHash = (s: string) => createHash("sha1").update(s).digest("hex").slice(0, 16);

/**
 * Question and FAQ IDs are hashes of their wording. When wording changes without the item
 * becoming a different question (the December 2026 switch to US spelling), the old ID is kept
 * here, so saved progress, the mistake book and Question of the Day links still find it.
 * Maps the ID the new wording would get to the ID it had before.
 */
const LEGACY = legacyIds as Record<string, string>;
export const stableId = (id: string) => LEGACY[id] ?? id;
const fingerprint = (v: unknown) => shortHash(JSON.stringify(v));

export const subjectSeeds: SubjectSeed[] = [far, aud, reg, bar, isc, tcp];

/** The FAQ id the site uses, also its key here. */
export const faqId = (question: string) => stableId(`faq${shortHash(question)}`);

export function contentFingerprints(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const s of subjectSeeds) {
    const { topics, ...subjectDetails } = s;
    out[`subject:${s.slug}`] = fingerprint(subjectDetails);
    for (const t of topics) {
      const { studyMaterialHtml, revisionNoteHtml, mcqs, ...topicDetails } = t;
      const key = `${s.slug}/${t.slug}`;
      out[`topic:${key}`] = fingerprint({ topicDetails, mcqs: mcqs ?? [], bank: mcqBank[t.slug] ?? [] });
      if (studyMaterialHtml) out[`study:${key}`] = fingerprint(studyMaterialHtml);
      if (revisionNoteHtml) out[`sheet:${key}`] = fingerprint(revisionNoteHtml);
    }
  }
  for (const f of faqs) out[`faq:${faqId(f.question)}`] = fingerprint(f);
  for (const p of blogPosts) out[`blog:${p.slug}`] = fingerprint(p);
  for (const s of sources) out[`source:${s.url}`] = fingerprint(s);
  return out;
}
