"use client";

import { useReducer } from "react";
import { cn } from "@/lib/utils";
import { CALC_START, calcReducer, type CalcKey } from "@/lib/tbs/calculator";

type Key = { label: string; key: CalcKey; aria?: string; tone?: "op" | "fn" | "eq" };

const KEYS: Key[] = [
  { label: "MC", key: { k: "memClear" }, aria: "Memory clear", tone: "fn" },
  { label: "MR", key: { k: "memRecall" }, aria: "Memory recall", tone: "fn" },
  { label: "M−", key: { k: "memSub" }, aria: "Memory subtract", tone: "fn" },
  { label: "M+", key: { k: "memAdd" }, aria: "Memory add", tone: "fn" },
  { label: "C", key: { k: "clear" }, aria: "Clear all", tone: "fn" },
  { label: "CE", key: { k: "clearEntry" }, aria: "Clear entry", tone: "fn" },
  { label: "⌫", key: { k: "back" }, aria: "Backspace", tone: "fn" },
  { label: "÷", key: { k: "op", op: "/" }, aria: "Divide", tone: "op" },
  { label: "7", key: { k: "digit", d: "7" } },
  { label: "8", key: { k: "digit", d: "8" } },
  { label: "9", key: { k: "digit", d: "9" } },
  { label: "×", key: { k: "op", op: "*" }, aria: "Multiply", tone: "op" },
  { label: "4", key: { k: "digit", d: "4" } },
  { label: "5", key: { k: "digit", d: "5" } },
  { label: "6", key: { k: "digit", d: "6" } },
  { label: "−", key: { k: "op", op: "-" }, aria: "Subtract", tone: "op" },
  { label: "1", key: { k: "digit", d: "1" } },
  { label: "2", key: { k: "digit", d: "2" } },
  { label: "3", key: { k: "digit", d: "3" } },
  { label: "+", key: { k: "op", op: "+" }, aria: "Add", tone: "op" },
  { label: "±", key: { k: "negate" }, aria: "Change sign" },
  { label: "0", key: { k: "digit", d: "0" } },
  { label: ".", key: { k: "dot" }, aria: "Decimal point" },
  { label: "=", key: { k: "equals" }, aria: "Equals", tone: "eq" },
  { label: "√", key: { k: "sqrt" }, aria: "Square root", tone: "fn" },
  { label: "%", key: { k: "percent" }, aria: "Percent", tone: "fn" },
];

/** Keyboard: digits, . + - * / Enter or =, %, Backspace, Escape (clear). */
function keyFor(e: React.KeyboardEvent): CalcKey | null {
  const k = e.key;
  if (/^\d$/.test(k)) return { k: "digit", d: k };
  if (k === "." || k === ",") return { k: "dot" };
  if (k === "+" || k === "-" || k === "*" || k === "/") return { k: "op", op: k };
  if (k === "x" || k === "X") return { k: "op", op: "*" };
  if (k === "Enter" || k === "=") return { k: "equals" };
  if (k === "%") return { k: "percent" };
  if (k === "Backspace") return { k: "back" };
  if (k === "Escape" || k === "Delete") return { k: "clear" };
  return null;
}

export function SimCalculator() {
  const [s, dispatch] = useReducer(calcReducer, CALC_START);
  const opSign = s.op ? { "+": "+", "-": "−", "*": "×", "/": "÷" }[s.op] : "";

  return (
    <div
      tabIndex={0}
      aria-label="Calculator. Type numbers and operators on your keyboard, or use the buttons."
      onKeyDown={(e) => {
        const key = keyFor(e);
        if (!key) return;
        e.preventDefault();
        dispatch(key);
      }}
      className="w-full rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ink-950/30 sm:w-72"
    >
      <div className="mb-2 rounded-md bg-ink-950 px-3 py-2 text-right text-paper-50">
        <div className="flex h-4 justify-between text-[11px] text-paper-50/60">
          <span>{s.memory !== 0 ? "M" : ""}</span>
          <span>{s.acc !== null && s.op ? `${s.acc} ${opSign}` : ""}</span>
        </div>
        <output aria-live="polite" className="block truncate font-display text-2xl tabular-nums">
          {s.display}
        </output>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {KEYS.map((key) => (
          <button
            key={key.label}
            type="button"
            aria-label={key.aria ?? key.label}
            onClick={() => dispatch(key.key)}
            className={cn(
              "h-11 rounded-md text-base font-medium transition-colors sm:h-10",
              key.tone === "eq"
                ? "bg-brand text-on-brand hover:bg-brand-hover"
                : key.tone === "op"
                  ? "bg-gold-500/20 text-ink-950 hover:bg-gold-500/30"
                  : key.tone === "fn"
                    ? "bg-ink-950/5 text-sm text-ink-800 hover:bg-ink-950/10"
                    : "border border-ink-950/10 bg-paper-50 text-ink-950 hover:bg-ink-950/5"
            )}
          >
            {key.label}
          </button>
        ))}
      </div>
    </div>
  );
}
