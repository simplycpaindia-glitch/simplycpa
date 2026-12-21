"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type StudyPathSection = {
  code: string;
  slug: string;
  name: string;
  type: "CORE" | "DISCIPLINE";
  topics: number;
  mcqs: number;
  simulations: number;
};

/** Interactive FAR–TCP picker so a visitor can jump into a section from the hero. */
export function StudyPathSelector({ sections }: { sections: StudyPathSection[] }) {
  const [active, setActive] = useState(sections[0]?.slug ?? "far");
  const current = sections.find((s) => s.slug === active) ?? sections[0];
  if (!current) return null;

  return (
    <div className="surface-card rounded-2xl p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">Study path</p>
      <p className="mt-2 font-display text-2xl font-medium tracking-tight text-ink-950">Pick a section and start</p>
      <p className="mt-2 text-sm leading-relaxed text-ink-400">
        Three Core sections, then one Discipline. Counts below are live from the study library.
      </p>

      <div className="mt-5 grid grid-cols-3 gap-2" role="tablist" aria-label="Exam sections">
        {sections.map((s) => {
          const selected = s.slug === current.slug;
          return (
            <button
              key={s.slug}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="study-path-panel"
              id={`study-path-${s.slug}`}
              onClick={() => setActive(s.slug)}
              className={cn(
                "inline-flex min-h-11 items-center justify-center rounded-xl border px-2 text-sm font-semibold tabular-nums",
                selected
                  ? "border-ink-950 bg-ink-950 text-paper-50"
                  : "border-ink-950/10 bg-paper-100 text-ink-800 hover:border-ink-950/30 hover:text-ink-950",
              )}
            >
              {s.code}
            </button>
          );
        })}
      </div>

      <div
        id="study-path-panel"
        role="tabpanel"
        aria-labelledby={`study-path-${current.slug}`}
        className="mt-5 rounded-xl border border-ink-950/10 bg-paper-100/80 p-4"
      >
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-display text-xl font-medium text-ink-950">{current.code}</p>
          <span className="rounded-full bg-paper-50 px-2.5 py-0.5 text-xs font-medium text-ink-800">
            {current.type === "CORE" ? "Core" : "Discipline"}
          </span>
        </div>
        <p className="mt-1 text-sm text-ink-800">{current.name}</p>
        <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
          <Stat label="Topics" value={current.topics} />
          <Stat label="MCQs" value={current.mcqs} />
          <Stat label="Simulations" value={current.simulations} />
        </dl>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <Link
            href={`/cpa/${current.slug}`}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-ink-950 px-4 text-sm font-medium text-paper-50 hover:bg-ink-800"
          >
            Study {current.code}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          {current.simulations > 0 && (
            <Link
              href={`/cpa/${current.slug}/simulations`}
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border border-ink-950/15 bg-paper-50 px-4 text-sm font-medium text-ink-950 hover:border-ink-950/35"
            >
              Free {current.code} simulations
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-paper-50 px-2 py-2">
      <dt className="text-xs text-ink-400">{label}</dt>
      <dd className="mt-0.5 font-display text-lg font-medium tabular-nums text-ink-950">{value.toLocaleString("en-IN")}</dd>
    </div>
  );
}
