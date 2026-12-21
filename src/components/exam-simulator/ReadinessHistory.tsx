"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { loadHistory } from "@/lib/exam-simulator-store";
import { SECTION_META, SIM_SECTIONS, type HistoryEntry } from "@/lib/exam-simulator";

export function ReadinessHistory() {
  const [rows, setRows] = useState<HistoryEntry[]>([]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser-only history once on mount
    setRows(loadHistory());
  }, []);

  if (rows.length === 0) {
    return (
      <p className="text-sm text-ink-400">
        No simulator attempts saved in this browser yet. Finish a sitting and your scores, weak Blueprint areas and resume links will appear here. Nothing is uploaded.
      </p>
    );
  }

  const bySection = SIM_SECTIONS.map((s) => ({ section: s, attempts: rows.filter((r) => r.section === s) })).filter((x) => x.attempts.length);

  return (
    <div className="flex flex-col gap-6">
      {bySection.map(({ section, attempts }) => {
        const latest = attempts[0];
        const weak = [...new Set(attempts.flatMap((a) => a.weakAreas))].slice(0, 4);
        return (
          <article key={section} className="rounded-xl border border-ink-950/10 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-medium text-ink-950">{SECTION_META[section].code}</h3>
              <p className="text-sm tabular-nums text-ink-800">
                Latest {latest.weighted}% · {attempts.length} attempt{attempts.length === 1 ? "" : "s"}
              </p>
            </div>
            <ol className="mt-3 flex flex-wrap gap-2 text-xs text-ink-400">
              {attempts.slice(0, 8).map((a) => (
                <li key={a.id} className="rounded-full bg-paper-100 px-2 py-1 tabular-nums">
                  {a.weighted}% · {a.mode}
                </li>
              ))}
            </ol>
            {weak.length > 0 && (
              <p className="mt-3 text-sm text-ink-800">
                Weak areas: {weak.join("; ")}.{" "}
                <Link href={`/dashboard/practice/${section}`} className="font-medium underline underline-offset-2">
                  Practice weak area
                </Link>
              </p>
            )}
            <p className="mt-2 text-sm">
              <Link href={`/exam-simulator/${section}`} className="font-medium text-gold-700 underline underline-offset-2">
                Open {SECTION_META[section].code} simulator
              </Link>
            </p>
          </article>
        );
      })}
    </div>
  );
}
