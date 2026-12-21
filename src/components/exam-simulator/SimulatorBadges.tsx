"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { inProgressModes, loadBest } from "@/lib/exam-simulator-store";
import type { SimSection } from "@/lib/exam-simulator";

export function SimulatorBadges({ section }: { section: SimSection }) {
  const [best, setBest] = useState<number | null>(null);
  const [resume, setResume] = useState<string | null>(null);

  useEffect(() => {
    const b = loadBest(section);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser-only badges once on mount
    setBest(b?.weighted ?? null);
    const modes = inProgressModes(section);
    setResume(modes[0] ?? null);
  }, [section]);

  if (best == null && !resume) return null;
  return (
    <p className="mt-2 flex flex-wrap gap-2 text-xs">
      {best != null && <span className="rounded-full bg-brand-soft px-2 py-0.5 font-medium text-brand-soft-text">Best practice score {best}%</span>}
      {resume && (
        <Link href={`/exam-simulator/${section}?mode=${resume}`} className="rounded-full bg-paper-100 px-2 py-0.5 font-medium text-ink-800 underline-offset-2 hover:underline">
          Resume {resume} attempt
        </Link>
      )}
    </p>
  );
}
