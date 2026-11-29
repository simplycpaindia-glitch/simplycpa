"use client";

import { useEffect, useMemo, useState } from "react";
import { InputPanel, Note, ScheduleTable, SelectField, Stat, Stats, inputClass } from "./shared";

const SECTIONS = ["FAR", "AUD", "REG", "Discipline (BAR, ISC or TCP)"] as const;
const KEY = "simplycpa.creditWindow.v1";

const addMonths = (iso: string, m: number) => {
  const [y, mo, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, mo - 1 + m, d));
  // Keep end-of-month dates in range (e.g. 31 August + 30 months).
  if (dt.getUTCDate() !== d) dt.setUTCDate(0);
  return dt.toISOString().slice(0, 10);
};
const fmt = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const daysUntil = (iso: string) => Math.ceil((new Date(`${iso}T00:00:00Z`).getTime() - Date.now()) / 86_400_000);

/** Credit expiry under a rolling credit window (most boards: 30 months). Saved in the browser only. */
export function CreditWindow() {
  const [months, setMonths] = useState<"30" | "36" | "18">("30");
  const [dates, setDates] = useState<Record<string, string>>({});

  useEffect(() => {
    let saved: { dates?: Record<string, string>; months?: "30" | "36" | "18" } | null = null;
    try {
      saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    } catch {
      // nothing saved, or storage unavailable
    }
    if (!saved) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once after mount so server and client HTML match
    if (saved.dates && typeof saved.dates === "object") setDates(saved.dates);
    if (saved.months === "30" || saved.months === "36" || saved.months === "18") setMonths(saved.months);
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ months, dates }));
    } catch {
      // storage unavailable (private mode): the calculator still works until the page is closed
    }
  }, [months, dates]);

  const r = useMemo(() => {
    const passed = SECTIONS.filter((s) => dates[s]).map((s) => ({ s, start: dates[s], expires: addMonths(dates[s], Number(months)) }));
    passed.sort((a, b) => a.start.localeCompare(b.start));
    const remaining = SECTIONS.filter((s) => !dates[s]);
    const deadline = passed[0]?.expires;
    return { passed, remaining, deadline };
  }, [dates, months]);

  return (
    <div>
      <InputPanel>
        <SelectField
          label="Your board's credit window"
          value={months}
          onChange={setMonths}
          options={[
            { value: "30", label: "30 months (most boards)" },
            { value: "36", label: "36 months (e.g. Indiana, South Carolina, Washington)" },
            { value: "18", label: "18 months (e.g. Hawaii)" },
          ]}
        />
        {SECTIONS.map((s) => (
          <label key={s} className="flex flex-col gap-1.5 text-sm font-medium text-ink-950">
            {s}: date credit starts
            <span className="flex gap-1">
              <input type="date" className={inputClass} value={dates[s] ?? ""} onChange={(e) => setDates((d) => ({ ...d, [s]: e.target.value }))} />
              {dates[s] && (
                <button type="button" onClick={() => setDates((d) => ({ ...d, [s]: "" }))} className="rounded-md px-2 text-xs text-ink-400 hover:bg-ink-950/5">
                  Clear
                </button>
              )}
            </span>
          </label>
        ))}
        <p className="text-xs text-ink-400 sm:col-span-2 lg:col-span-3">
          Leave a section blank if you haven&apos;t passed it. Boards differ on whether credit starts on the exam date or the score release
          date: check your board&apos;s rule. Saved in this browser only.
        </p>
      </InputPanel>

      {r.passed.length === 0 ? (
        <Note>Enter the date credit started for each section you have passed.</Note>
      ) : r.remaining.length === 0 ? (
        <Stats>
          <Stat label="Status" value="All four passed" />
        </Stats>
      ) : (
        <>
          <Stats>
            <Stat label="Sections passed" value={`${r.passed.length} of 4`} />
            <Stat label="Pass the rest by" value={fmt(r.deadline!)} tone={daysUntil(r.deadline!) < 0 ? "bad" : undefined} />
            <Stat label="Days left" value={daysUntil(r.deadline!) < 0 ? "Expired" : daysUntil(r.deadline!).toLocaleString("en-US")} tone={daysUntil(r.deadline!) < 90 ? "bad" : undefined} />
            <Stat label="Still to pass" value={String(r.remaining.length)} />
          </Stats>
          <ScheduleTable
            head={["Section", "Credit starts", "Credit expires", "Days left"]}
            rows={r.passed.map((p) => {
              const left = daysUntil(p.expires);
              return [p.s, fmt(p.start), fmt(p.expires), left < 0 ? "Expired" : left.toLocaleString("en-US")];
            })}
          />
          <Note>
            The window rolls: if you don&apos;t pass all four before the earliest credit expires, you lose that section&apos;s credit and the
            window restarts from your next-oldest pass. An estimate only; your board&apos;s records decide.
          </Note>
        </>
      )}
    </div>
  );
}
