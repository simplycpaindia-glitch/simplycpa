"use client";

import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { SHEET_COLS, SHEET_ROWS, displayValue, evaluateSheet, type Raw } from "@/lib/tbs/sheet";

/**
 * A scratch spreadsheet. A cell shows its formula while you edit it and its value otherwise.
 * Enter moves down, Tab moves right, as in Excel.
 */
export function SimSpreadsheet({
  initialRaw,
  onRawChange,
}: {
  initialRaw?: Raw;
  onRawChange?: (raw: Raw) => void;
} = {}) {
  const [raw, setRaw] = useState<Raw>(initialRaw ?? {});
  const [active, setActive] = useState("A1");
  const [editing, setEditing] = useState<string | null>(null);
  const values = useMemo(() => evaluateSheet(raw), [raw]);
  const refs = useRef<Record<string, HTMLInputElement | null>>({});
  const updateRaw = (next: Raw | ((prev: Raw) => Raw)) => {
    setRaw((prev) => {
      const value = typeof next === "function" ? next(prev) : next;
      onRawChange?.(value);
      return value;
    });
  };

  const move = (ref: string, dc: number, dr: number) => {
    const c = SHEET_COLS.indexOf(ref[0] as (typeof SHEET_COLS)[number]);
    const r = Number(ref.slice(1));
    const nc = Math.min(SHEET_COLS.length - 1, Math.max(0, c + dc));
    const nr = Math.min(SHEET_ROWS, Math.max(1, r + dr));
    refs.current[`${SHEET_COLS[nc]}${nr}`]?.focus();
  };

  const activeValue = values[active];
  const hasAny = Object.values(raw).some((v) => v.trim() !== "");

  return (
    <div className="w-full sm:w-[34rem]">
      <div className="mb-2 flex items-center gap-2 text-sm">
        <span className="w-10 shrink-0 rounded bg-ink-950/5 px-2 py-1.5 text-center font-mono text-xs font-semibold text-ink-800">
          {active}
        </span>
        <input
          aria-label={`Contents of cell ${active}`}
          value={raw[active] ?? ""}
          onChange={(e) => updateRaw((prev) => ({ ...prev, [active]: e.target.value }))}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              refs.current[active]?.focus();
            }
          }}
          placeholder="Type a number or a formula, e.g. =SUM(A1:A5)"
          className="min-h-11 min-w-0 flex-1 rounded-md border border-ink-950/15 bg-paper-50 px-2 font-mono text-xs text-ink-950 sm:min-h-8"
        />
      </div>
      <div className="max-h-[50vh] overflow-auto rounded-md border border-ink-950/15 sm:max-h-80">
        <table className="border-collapse text-xs">
          <thead className="sticky top-0 z-10 bg-paper-100">
            <tr>
              <th className="sticky left-0 z-10 w-8 border-b border-r border-ink-950/10 bg-paper-100" aria-label="Row" />
              {SHEET_COLS.map((c) => (
                <th key={c} scope="col" className="border-b border-r border-ink-950/10 py-1 font-semibold text-ink-400">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: SHEET_ROWS }, (_, i) => i + 1).map((r) => (
              <tr key={r}>
                <th scope="row" className="sticky left-0 border-b border-r border-ink-950/10 bg-paper-100 px-1 text-center font-semibold text-ink-400">
                  {r}
                </th>
                {SHEET_COLS.map((c) => {
                  const ref = `${c}${r}`;
                  const v = values[ref];
                  const isEditing = editing === ref;
                  return (
                    <td key={ref} className={cn("border-b border-r border-ink-950/10 p-0", active === ref && "outline outline-2 -outline-offset-2 outline-ink-950/60")}>
                      <input
                        ref={(el) => {
                          refs.current[ref] = el;
                        }}
                        aria-label={`Cell ${ref}`}
                        value={isEditing ? (raw[ref] ?? "") : displayValue(v)}
                        onFocus={() => {
                          setActive(ref);
                          setEditing(ref);
                        }}
                        onBlur={() => setEditing((e) => (e === ref ? null : e))}
                        onChange={(e) => updateRaw((prev) => ({ ...prev, [ref]: e.target.value }))}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            move(ref, 0, e.shiftKey ? -1 : 1);
                          } else if (e.key === "Escape") {
                            e.currentTarget.blur();
                          }
                        }}
                        className={cn(
                          "h-9 w-24 bg-transparent px-1.5 tabular-nums text-ink-950 outline-none sm:h-7",
                          !isEditing && v.kind === "number" && "text-right",
                          !isEditing && v.kind === "error" && "text-signal-red"
                        )}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 text-xs text-ink-400">
        <span>
          {activeValue?.kind === "error"
            ? `${active}: ${activeValue.value} — check the formula.`
            : "Functions: SUM, AVERAGE, MIN, MAX, ROUND, ABS, POWER. Operators: + − * / ^ %."}
        </span>
        {hasAny && (
          <button type="button" onClick={() => updateRaw({})} className="min-h-11 shrink-0 underline underline-offset-2 hover:text-ink-950 sm:min-h-0">
            Clear sheet
          </button>
        )}
      </div>
    </div>
  );
}
