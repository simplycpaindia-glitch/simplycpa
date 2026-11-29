"use client";

import Link from "next/link";
import { toggleSaved, useHydrated, useStudyData } from "@/lib/my-study/store";
import type { SubjectRef } from "@/lib/my-study/derive";

export function SavedTopicsView({ subjects }: { subjects: SubjectRef[] }) {
  const data = useStudyData();
  const hydrated = useHydrated();
  if (!hydrated) return <p className="mt-8 text-sm text-ink-400">Loading…</p>;

  const topics = new Map(subjects.flatMap((s) => s.topics.map((t) => [t.id, { ...t, subject: s }] as const)));
  const saved = Object.entries(data.saved)
    .sort(([, a], [, b]) => b - a)
    .flatMap(([id]) => (topics.has(id) ? [topics.get(id)!] : []));

  return (
    <div className="mt-8 flex max-w-2xl flex-col divide-y divide-ink-950/10">
      {saved.map((t) => (
        <div key={t.id} className="flex items-center justify-between gap-3 py-4">
          <Link href={`/cpa/${t.subject.slug}/${t.slug}`} className="-mx-2 flex-1 rounded-md px-2 hover:bg-ink-950/[0.02]">
            <p className="text-xs text-ink-400">{t.subject.shortName}</p>
            <p className="text-sm font-medium text-ink-950">{t.title}</p>
          </Link>
          <button type="button" onClick={() => toggleSaved(t.id)} className="text-xs text-ink-400 underline hover:text-ink-950">
            Remove
          </button>
        </div>
      ))}
      {saved.length === 0 && (
        <p className="py-6 text-sm text-ink-400">
          Nothing saved yet. Press &ldquo;Save for later&rdquo; on any topic to see it here.
        </p>
      )}
    </div>
  );
}
