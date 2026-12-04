import "server-only";
import { faqs } from "../../../prisma/seed-data/faqs";
import { blogPosts } from "../../../prisma/seed-data/blog";
import blogDates from "../../../prisma/seed-data/blog-dates.json";
import contentDates from "../../../prisma/seed-data/content-dates.json";
import { jurisdictions, fees, testingLocations, sources, updates } from "../../../prisma/seed-data/facts";
import { mcqBank } from "../../../prisma/seed-data/mcq-bank";
import { contentFingerprints, faqId, shortHash as hash, stableId, subjectSeeds } from "./fingerprints";

/**
 * Every table the site reads, built in memory from the content files in prisma/seed-data.
 * There is no database: the files are the source of truth, and a deploy picks up any change
 * to them. IDs are derived from slugs and question text, so they stay the same between
 * builds (graded answers and Question of the Day rely on that).
 */

export type Row = Record<string, unknown>;

/** When this build ran. Stands in for "last updated" on content changed since content-dates.json was updated. */
const BUILT_AT = new Date();
/** Questions get a synthetic creation time in file order, so "oldest first" keeps a stable order. */
const MCQ_EPOCH = Date.UTC(2026, 0, 1);

/**
 * When a piece of content last changed, from content-dates.json (`npm run content:dates`).
 * If its fingerprint no longer matches, it changed after the file was updated, so it counts as new.
 */
const fingerprints = contentFingerprints();
const recorded = contentDates as Record<string, { hash: string; date: string }>;
const changedAt = (key: string): Date => {
  const entry = recorded[key];
  return entry && entry.hash === fingerprints[key] ? new Date(entry.date) : BUILT_AT;
};
const latest = (...dates: Date[]) => new Date(Math.max(...dates.map((d) => d.getTime())));

const subject: Row[] = [];
const topic: Row[] = [];
const studyMaterial: Row[] = [];
const revisionNote: Row[] = [];
const mCQ: Row[] = [];
const mCQOption: Row[] = [];

let mcqIndex = 0;
for (const s of subjectSeeds) {
  // A subject page changes when its own details or any of its topics change.
  const topicDates: Date[] = [];
  subject.push({
    id: s.slug,
    slug: s.slug,
    name: s.name,
    shortName: s.shortName,
    type: s.type,
    description: s.description,
    difficulty: s.difficulty,
    estimatedHours: s.estimatedHours,
    blueprintUrl: s.blueprintUrl,
    colorAccent: s.colorAccent ?? null,
    order: s.order,
    lastUpdated: changedAt(`subject:${s.slug}`),
  });
  const subjectRow = subject[subject.length - 1];

  for (const t of s.topics) {
    const topicId = `${s.slug}--${t.slug}`;
    const key = `${s.slug}/${t.slug}`;
    const studyAt = changedAt(`study:${key}`);
    const sheetAt = changedAt(`sheet:${key}`);
    const topicAt = latest(
      changedAt(`topic:${key}`),
      ...(t.studyMaterialHtml ? [studyAt] : []),
      ...(t.revisionNoteHtml ? [sheetAt] : []),
    );
    topicDates.push(topicAt);
    topic.push({
      id: topicId,
      subjectId: s.slug,
      slug: t.slug,
      order: t.order,
      title: t.title,
      shortDescription: t.shortDescription,
      blueprintArea: t.blueprintArea,
      blueprintStatus: t.blueprintStatus,
      difficulty: t.difficulty,
      estimatedMinutes: t.estimatedMinutes,
      status: t.studyMaterialHtml ? "PUBLISHED" : "DRAFT",
      isComingSoon: t.isComingSoon ?? false,
      createdAt: topicAt,
      updatedAt: topicAt,
    });

    const block = (content: string, changed: Date) => ({
      id: `${topicId}--`,
      topicId,
      content,
      status: "PUBLISHED",
      version: 1,
      authorId: null,
      reviewerId: null,
      lastReviewedAt: changed,
      createdAt: changed,
      updatedAt: changed,
    });
    if (t.studyMaterialHtml) studyMaterial.push({ ...block(t.studyMaterialHtml, studyAt), id: `${topicId}--study` });
    if (t.revisionNoteHtml) revisionNote.push({ ...block(t.revisionNoteHtml, sheetAt), id: `${topicId}--sheet` });

    // Inline questions first, then the question bank; a repeated question is kept once.
    const seen = new Set<string>();
    for (const q of [...(t.mcqs ?? []), ...(mcqBank[t.slug] ?? [])]) {
      const key = q.question.trim();
      if (seen.has(key)) continue;
      seen.add(key);
      const id = stableId(`q${hash(`${topicId}\n${key}`)}`);
      const createdAt = new Date(MCQ_EPOCH + mcqIndex++ * 60_000);
      mCQ.push({
        id,
        topicId,
        subtopic: null,
        question: q.question,
        explanation: q.explanation,
        learningObjective: q.learningObjective ?? null,
        difficulty: q.difficulty,
        questionType: q.questionType,
        tags: q.tags ?? [],
        status: "PUBLISHED",
        isRetiredOfficial: false,
        sourceId: null,
        createdAt,
        updatedAt: createdAt,
      });
      for (const o of q.options) {
        mCQOption.push({ id: `${id}-${o.label}`, mcqId: id, label: o.label, text: o.text, isCorrect: o.isCorrect, rationale: o.rationale ?? null });
      }
    }
  }
  subjectRow.lastUpdated = latest(subjectRow.lastUpdated as Date, ...topicDates);
}

const dates = blogDates as Record<string, string>;
const blogPost: Row[] = blogPosts.map((p) => {
  const publishedAt = dates[p.slug] ? new Date(dates[p.slug]) : BUILT_AT;
  return {
    id: p.slug,
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    content: p.content,
    category: p.category,
    status: "PUBLISHED",
    authorId: null,
    coverImageUrl: null,
    publishedAt,
    createdAt: publishedAt,
    updatedAt: latest(publishedAt, changedAt(`blog:${p.slug}`)),
  };
});

const fAQ: Row[] = faqs.map((f) => ({
  id: faqId(f.question),
  category: f.category,
  question: f.question,
  answer: f.answer,
  order: f.order,
  status: "PUBLISHED",
  updatedAt: changedAt(`faq:${faqId(f.question)}`),
}));

// Later entries in the facts file are newer, so they get a later publish time.
const update: Row[] = updates.map((u, i) => ({
  id: `upd${hash(u.title)}`,
  title: u.title,
  body: u.body,
  category: u.category,
  sourceUrl: u.sourceUrl ?? null,
  lastVerified: new Date(u.lastVerified),
  publishedAt: new Date(new Date(u.lastVerified).getTime() + i * 1000),
}));

const jurisdiction: Row[] = jurisdictions.map((j) => ({ id: `jur${hash(j.name)}`, name: j.name, notes: j.notes ?? null }));
const jurisdictionId = (name: string | null) => (name ? (jurisdiction.find((j) => j.name === name)?.id ?? null) : null);

const fee: Row[] = fees.map((f, i) => ({
  id: `fee${i}`,
  jurisdictionId: jurisdictionId(f.jurisdictionName),
  feeType: f.feeType,
  label: f.label,
  amount: f.amount,
  currency: f.currency,
  effectiveFrom: new Date(f.effectiveFrom),
  sourceUrl: f.sourceUrl,
  lastVerified: new Date(f.lastVerified),
  notes: f.notes ?? null,
}));

const testingLocation: Row[] = testingLocations.map((l, i) => ({
  id: `loc${i}`,
  city: l.city,
  country: "India",
  prometricCenterName: l.prometricCenterName ?? null,
  notes: l.notes ?? null,
  sourceUrl: l.sourceUrl,
  lastVerified: new Date(l.lastVerified),
}));

const source: Row[] = sources.map((s) => ({
  id: `src${hash(s.url)}`,
  name: s.name,
  url: s.url,
  sourceType: s.sourceType,
  dateChecked: changedAt(`source:${s.url}`),
  notes: s.notes ?? null,
}));

export const tables: Record<string, Row[]> = {
  subject,
  topic,
  studyMaterial,
  revisionNote,
  mCQ,
  mCQOption,
  blogPost,
  fAQ,
  update,
  jurisdiction,
  fee,
  testingLocation,
  source,
  // Account features were removed with the database; these stay empty so leftover reads return nothing.
  comment: [],
  commentUpvote: [],
  userProgress: [],
  mCQAttempt: [],
  practiceSession: [],
  bookmark: [],
  journalPost: [],
  user: [],
};

type Relation = { kind: "one" | "many"; table: string; local: string; foreign: string };

/** How tables join, mirroring the relations in prisma/schema.prisma that the site reads. */
export const relations: Record<string, Record<string, Relation>> = {
  subject: { topics: { kind: "many", table: "topic", local: "id", foreign: "subjectId" } },
  topic: {
    subject: { kind: "one", table: "subject", local: "subjectId", foreign: "id" },
    studyMaterial: { kind: "one", table: "studyMaterial", local: "id", foreign: "topicId" },
    revisionNote: { kind: "one", table: "revisionNote", local: "id", foreign: "topicId" },
    mcqs: { kind: "many", table: "mCQ", local: "id", foreign: "topicId" },
    comments: { kind: "many", table: "comment", local: "id", foreign: "topicId" },
    progress: { kind: "many", table: "userProgress", local: "id", foreign: "topicId" },
  },
  studyMaterial: { topic: { kind: "one", table: "topic", local: "topicId", foreign: "id" } },
  revisionNote: { topic: { kind: "one", table: "topic", local: "topicId", foreign: "id" } },
  mCQ: {
    topic: { kind: "one", table: "topic", local: "topicId", foreign: "id" },
    options: { kind: "many", table: "mCQOption", local: "id", foreign: "mcqId" },
    attempts: { kind: "many", table: "mCQAttempt", local: "id", foreign: "mcqId" },
  },
  mCQOption: { mcq: { kind: "one", table: "mCQ", local: "mcqId", foreign: "id" } },
  fee: { jurisdiction: { kind: "one", table: "jurisdiction", local: "jurisdictionId", foreign: "id" } },
  jurisdiction: { fees: { kind: "many", table: "fee", local: "id", foreign: "jurisdictionId" } },
  mCQAttempt: { mcq: { kind: "one", table: "mCQ", local: "mcqId", foreign: "id" } },
  comment: {
    user: { kind: "one", table: "user", local: "userId", foreign: "id" },
    upvotes: { kind: "many", table: "commentUpvote", local: "id", foreign: "commentId" },
  },
};

/** Compound unique keys used in findUnique, e.g. { subjectId_slug: { subjectId, slug } }. */
export const compoundKeys = new Set(["subjectId_slug", "userId_topicId", "userId_targetType_targetId"]);
