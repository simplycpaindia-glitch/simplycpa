"use client";

import { cn } from "@/lib/utils";

/** Shared inputs and result tables for the accounting calculators under /tools. */

export const inputClass =
  "w-full rounded-md border border-ink-950/15 bg-paper-50 px-3 py-2.5 text-sm text-ink-950 tabular-nums focus:border-gold-500 focus:outline-none";

export function NumberField({
  label,
  value,
  onChange,
  step = "any",
  min,
  suffix,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  step?: string;
  min?: number;
  suffix?: string;
  hint?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium text-ink-950">
      <span>
        {label}
        {suffix && <span className="ml-1 font-normal text-ink-400">({suffix})</span>}
      </span>
      <input type="number" inputMode="decimal" step={step} min={min} className={inputClass} value={value} onChange={(e) => onChange(e.target.value)} />
      {hint && <span className="text-xs font-normal text-ink-400">{hint}</span>}
    </label>
  );
}

export function SelectField<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium text-ink-950">
      {label}
      <select className={inputClass} value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function InputPanel({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 rounded-xl border border-gold-400/60 bg-gold-500/5 p-5 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}

export function Stat({ label, value, tone }: { label: string; value: string; tone?: "good" | "bad" }) {
  return (
    <div className="rounded-xl border border-ink-950/10 p-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">{label}</p>
      <p className={cn("mt-1 font-display text-2xl font-medium tabular-nums text-ink-950", tone === "bad" && "text-signal-red")}>{value}</p>
    </div>
  );
}

export function Stats({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
      {children}
    </div>
  );
}

export function ScheduleTable({ head, rows, foot }: { head: string[]; rows: (string | number)[][]; foot?: (string | number)[] }) {
  return (
    <div tabIndex={0} role="region" aria-label="Calculation schedule" className="relative mt-6 overflow-x-auto rounded-xl border border-ink-950/10">
      <table className="w-full min-w-[32rem] text-sm tabular-nums">
        <thead className="bg-paper-100 text-left text-xs uppercase tracking-wider text-ink-400">
          <tr>
            {head.map((h, i) => (
              <th key={h} scope="col" className={cn("px-3 py-2.5 font-semibold", i > 0 && "text-right")}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-ink-950/10">
              {r.map((c, j) => (
                <td key={j} className={cn("px-3 py-2 text-ink-800", j > 0 && "text-right")}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {foot && (
          <tfoot className="border-t-2 border-ink-950/20 font-semibold text-ink-950">
            <tr>
              {foot.map((c, j) => (
                <td key={j} className={cn("px-3 py-2", j > 0 && "text-right")}>
                  {c}
                </td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-sm text-ink-400">{children}</p>;
}

/** Parses a field; empty or invalid input becomes NaN so callers can show a prompt instead of nonsense. */
export const num = (v: string) => (v.trim() === "" ? NaN : Number(v));

export const money = (n: number) =>
  Number.isFinite(n) ? n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "–";

export const pct = (n: number, digits = 2) => (Number.isFinite(n) ? `${(n * 100).toFixed(digits)}%` : "–");

export const ratio = (n: number, digits = 2) => (Number.isFinite(n) ? n.toFixed(digits) : "–");
