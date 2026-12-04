"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { McqPractice } from "@/components/practice/McqPractice";

type Section = {
  slug: string;
  shortName: string;
  name: string;
  questions: { id: string; question: string; difficulty: "EASY" | "MEDIUM" | "HARD"; options: { id: string; label: string; text: string }[] }[];
};

/** One tab per exam section; each tab is a graded practice set. */
export function PracticeSetTabs({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.slug);
  const current = sections.find((s) => s.slug === active) ?? sections[0];
  if (!current) return null;

  return (
    <div>
      <div role="tablist" aria-label="Exam section" className="flex flex-wrap gap-2">
        {sections.map((s) => (
          <button
            key={s.slug}
            type="button"
            role="tab"
            aria-selected={s.slug === current.slug}
            onClick={() => setActive(s.slug)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-semibold",
              s.slug === current.slug ? "border-ink-950 bg-ink-950 text-paper-50" : "border-ink-950/15 text-ink-800 hover:border-ink-950/40",
            )}
          >
            {s.shortName} <span className="font-normal opacity-70">({s.questions.length})</span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-ink-400">
        {current.name}: {current.questions.length} questions. In Tutor mode you check each answer as you go; in Exam mode you
        see the answers after you submit.
      </p>
      <div className="mt-6" role="tabpanel">
        {/* The key resets the set when the tab changes. */}
        <McqPractice key={current.slug} mode="CUSTOM" label={`${current.shortName} practice questions`} questions={current.questions} />
      </div>
    </div>
  );
}
