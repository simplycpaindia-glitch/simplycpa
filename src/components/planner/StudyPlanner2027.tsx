"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Copy, Printer } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { addDays, istDate } from "@/lib/qotd";
import { BLACKOUT_SOURCE, buildPlan2027, examDateBlocked, plan2027ToText } from "@/lib/study-planner-2027";

const CORE = [
  { slug: "far", label: "FAR" },
  { slug: "aud", label: "AUD" },
  { slug: "reg", label: "REG" },
];
const DISC = [
  { slug: "bar", label: "BAR" },
  { slug: "isc", label: "ISC" },
  { slug: "tcp", label: "TCP" },
];
const KEY = "study-planner-2027";

type Form = { sections: string[]; discipline: string; start: string; exam: string; hours: number };

export function StudyPlanner2027() {
  const today = istDate(new Date());
  const [form, setForm] = useState<Form>({ sections: ["far"], discipline: "bar", start: today, exam: addDays(today, 12 * 7), hours: 12 });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<Form> | null;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restoring browser-only settings once on mount
      if (saved) setForm((f) => ({ ...f, ...saved }));
    } catch {}
  }, []);

  const update = (patch: Partial<Form>) =>
    setForm((f) => {
      const next = { ...f, ...patch };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });

  const sections = useMemo(
    () => [...form.sections.filter((s) => s !== "bar" && s !== "isc" && s !== "tcp"), form.discipline],
    [form.sections, form.discipline],
  );
  const plan = useMemo(() => buildPlan2027({ sections, start: form.start, exam: form.exam, hoursPerWeek: form.hours }), [sections, form.start, form.exam, form.hours]);

  const toggle = (slug: string) => {
    const has = form.sections.includes(slug);
    update({ sections: has ? form.sections.filter((s) => s !== slug) : [...form.sections, slug] });
  };

  const copy = async () => {
    await navigator.clipboard.writeText(plan2027ToText(plan, sections));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const field = "mt-1 w-full rounded-md border border-ink-950/20 bg-paper-50 px-3 py-2 text-sm";

  return (
    <div className="mt-10 rounded-xl border border-ink-950/10 p-5">
      <h2 className="font-display text-2xl font-medium text-ink-950">2027 multi-section planner</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-400">
        Pick the sections you still need, your Discipline, weekly hours and dates. The plan flags the July 1–11, 2027 testing blackout and the adjusted score-release windows.
      </p>
      <form className="mt-4 grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className="text-sm font-medium text-ink-950">Core sections</legend>
          <div className="mt-2 flex flex-wrap gap-3">
            {CORE.map((s) => (
              <label key={s.slug} className="inline-flex min-h-11 items-center gap-2 text-sm">
                <input type="checkbox" checked={form.sections.includes(s.slug)} onChange={() => toggle(s.slug)} />
                {s.label}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="text-sm font-medium text-ink-950">
          Discipline
          <select className={field} value={form.discipline} onChange={(e) => update({ discipline: e.target.value })}>
            {DISC.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-ink-950">
          Start date
          <input type="date" className={field} value={form.start} onChange={(e) => e.target.value && update({ start: e.target.value })} />
        </label>
        <label className="text-sm font-medium text-ink-950">
          Target exam date
          <input type="date" className={field} value={form.exam} onChange={(e) => e.target.value && update({ exam: e.target.value })} />
        </label>
        <label className="text-sm font-medium text-ink-950">
          Hours a week
          <input type="number" min={1} max={60} className={field} value={form.hours} onChange={(e) => update({ hours: Math.min(60, Math.max(1, Number(e.target.value) || 1)) })} />
        </label>
      </form>

      {examDateBlocked(form.exam) && (
        <p role="alert" className="mt-4 rounded-lg border border-signal-red/30 bg-signal-red/5 p-3 text-sm text-ink-800">
          That exam date falls in the July 1–11, 2027 blackout. Testing resumes July 12, 2027.
        </p>
      )}
      {plan.blackoutWarning && <p className="mt-4 rounded-lg border border-gold-500/40 bg-brand-soft p-3 text-sm text-ink-800">{plan.blackoutWarning}</p>}
      <ul className="mt-3 list-disc pl-5 text-sm text-ink-800">
        {plan.scoreNotes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-ink-400">
        Blackout source:{" "}
        <a href={BLACKOUT_SOURCE} className="underline underline-offset-2">
          AICPA Professional Insights
        </a>
        . Target dates can change.
      </p>

      <div className="mt-4 flex flex-wrap gap-2 print:hidden">
        <Button size="sm" variant="outline" onClick={copy}>
          <Copy className="size-4" /> {copied ? "Copied" : "Copy plan"}
        </Button>
        <Button size="sm" variant="outline" onClick={() => window.print()}>
          <Printer className="size-4" /> Print
        </Button>
      </div>

      <ol className="mt-6 flex flex-col gap-3">
        {plan.weeks.map((wk) => (
          <li key={wk.index} className="rounded-lg border border-ink-950/10 p-4">
            <p className="font-medium text-ink-950">
              Week {wk.index}: {wk.start} – {wk.end}
              {wk.blackout ? " · blackout overlap" : ""}
            </p>
            <ul className="mt-2 flex flex-col gap-1 text-sm text-ink-800">
              {wk.items.map((it, i) => (
                <li key={i}>
                  {it.kind === "study" && (
                    <>
                      Study {it.section.toUpperCase()} · {it.hours} h ·{" "}
                      <Link href={`/cpa/${it.section}`} className="underline underline-offset-2">
                        notes
                      </Link>
                    </>
                  )}
                  {it.kind === "simulator" && (
                    <Link href={`/exam-simulator/${it.section}?mode=${it.mode}`} className="font-medium underline underline-offset-2">
                      {it.mode === "full" ? "Full" : "60-min"} {it.section.toUpperCase()} simulator
                    </Link>
                  )}
                  {it.kind === "review" && <>Review week · {it.hours} h</>}
                  {it.kind === "blackout" && <>No Prometric appointments (July 1–11, 2027 blackout)</>}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
