/**
 * The basic calculator on the exam: enter a number, an operation, a number, then =.
 * Operations chain left to right (2 + 3 × 4 = 20), as on a desk calculator.
 */

export type CalcState = {
  display: string;
  /** The left-hand number waiting for the next operation. */
  acc: number | null;
  op: Op | null;
  /** The next digit starts a new number. */
  fresh: boolean;
  memory: number;
  error: boolean;
};

export type Op = "+" | "-" | "*" | "/";
export type CalcKey =
  | { k: "digit"; d: string }
  | { k: "dot" }
  | { k: "op"; op: Op }
  | { k: "equals" }
  | { k: "percent" }
  | { k: "sqrt" }
  | { k: "negate" }
  | { k: "clear" }
  | { k: "clearEntry" }
  | { k: "back" }
  | { k: "memAdd" }
  | { k: "memSub" }
  | { k: "memRecall" }
  | { k: "memClear" };

export const CALC_START: CalcState = { display: "0", acc: null, op: null, fresh: true, memory: 0, error: false };

const MAX_DIGITS = 15;

/** Rounds away binary noise (0.1 + 0.2 shows 0.3) and keeps the display short. */
export function formatCalc(n: number): string {
  if (!Number.isFinite(n)) return "Error";
  const r = Number(n.toPrecision(12));
  const s = String(r);
  return s.length > MAX_DIGITS + 2 ? r.toExponential(8) : s;
}

function apply(a: number, op: Op, b: number): number {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b === 0 ? NaN : a / b;
  }
}

const current = (s: CalcState) => Number(s.display);

function result(s: CalcState, n: number, rest: Partial<CalcState> = {}): CalcState {
  const display = formatCalc(n);
  return { ...s, ...rest, display, fresh: true, error: display === "Error" };
}

export function calcReducer(s: CalcState, key: CalcKey): CalcState {
  // After an error only clearing does anything.
  if (s.error && key.k !== "clear" && key.k !== "clearEntry") return s;

  switch (key.k) {
    case "digit": {
      if (s.fresh) return { ...s, display: key.d, fresh: false };
      if (s.display.replace(/[-.]/g, "").length >= MAX_DIGITS) return s;
      return { ...s, display: s.display === "0" ? key.d : s.display + key.d };
    }
    case "dot": {
      if (s.fresh) return { ...s, display: "0.", fresh: false };
      return s.display.includes(".") ? s : { ...s, display: s.display + "." };
    }
    case "op": {
      // Pressing a second operation in a row just changes it.
      if (s.op && s.acc !== null && !s.fresh) {
        const n = apply(s.acc, s.op, current(s));
        const next = result(s, n);
        return next.error ? next : { ...next, acc: Number(next.display), op: key.op };
      }
      return { ...s, acc: s.op && s.fresh && s.acc !== null ? s.acc : current(s), op: key.op, fresh: true };
    }
    case "equals": {
      if (!s.op || s.acc === null) return { ...s, fresh: true };
      return result(s, apply(s.acc, s.op, current(s)), { acc: null, op: null });
    }
    case "percent": {
      // 200 + 10 % → 200 + 20, as on a desk calculator; on its own, 10 % → 0.1.
      const x = current(s);
      const n = s.acc !== null && (s.op === "+" || s.op === "-") ? (s.acc * x) / 100 : x / 100;
      return { ...result(s, n), fresh: false };
    }
    case "sqrt":
      return result(s, current(s) < 0 ? NaN : Math.sqrt(current(s)));
    case "negate":
      if (s.display === "0") return s;
      return { ...s, display: s.display.startsWith("-") ? s.display.slice(1) : `-${s.display}` };
    case "clear":
      return { ...CALC_START, memory: s.memory };
    case "clearEntry":
      return { ...s, display: "0", fresh: true, error: false };
    case "back": {
      if (s.fresh) return s;
      const d = s.display.slice(0, -1);
      return { ...s, display: d === "" || d === "-" ? "0" : d };
    }
    case "memAdd":
      return { ...s, memory: Number(formatCalc(s.memory + current(s))), fresh: true };
    case "memSub":
      return { ...s, memory: Number(formatCalc(s.memory - current(s))), fresh: true };
    case "memRecall":
      return { ...s, display: formatCalc(s.memory), fresh: true };
    case "memClear":
      return { ...s, memory: 0 };
  }
}
