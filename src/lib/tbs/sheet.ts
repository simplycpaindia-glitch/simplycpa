/**
 * A small spreadsheet engine for the simulation workspace, like the one on the exam: numbers,
 * cell references (A1), + − × ÷ ^ %, parentheses, and SUM, AVERAGE, MIN, MAX, ROUND, ABS and
 * POWER over values and ranges (A1:B3). Parsed by hand, never eval()'d.
 */

export const SHEET_COLS = ["A", "B", "C", "D", "E", "F"] as const;
export const SHEET_ROWS = 12;

export type Raw = Record<string, string>;
export type CellValue = { kind: "empty" } | { kind: "number"; value: number } | { kind: "text"; value: string } | { kind: "error"; value: string };

class SheetError extends Error {}

const REF = /^([A-Z])(\d{1,2})$/;
export const isRef = (ref: string) => {
  const m = REF.exec(ref);
  return !!m && (SHEET_COLS as readonly string[]).includes(m[1]) && Number(m[2]) >= 1 && Number(m[2]) <= SHEET_ROWS;
};

/** "1,250", "$1,250", "(300)" and "15%" read as numbers when typed into a cell. */
function literalNumber(s: string): number | null {
  const t = s.trim().replace(/[$,\s]/g, "");
  if (t === "") return null;
  const pct = t.endsWith("%");
  const body = pct ? t.slice(0, -1) : t;
  const neg = /^\(.*\)$/.test(body);
  const n = Number(neg ? body.slice(1, -1) : body);
  if (!Number.isFinite(n) || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(neg ? body.slice(1, -1) : body)) return null;
  const v = neg ? -n : n;
  return pct ? v / 100 : v;
}

type Tok = { t: "num"; v: number } | { t: "ref"; v: string } | { t: "fn"; v: string } | { t: "op"; v: string };

function tokenize(src: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  const s = src.toUpperCase();
  while (i < s.length) {
    const c = s[i];
    if (c === " ") {
      i++;
      continue;
    }
    const num = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
    if (num) {
      out.push({ t: "num", v: Number(num[1]) });
      i += num[1].length;
      continue;
    }
    const word = /^[A-Z]+\d*/.exec(s.slice(i));
    if (word) {
      const w = word[0];
      if (isRef(w)) out.push({ t: "ref", v: w });
      else if (/^[A-Z]+$/.test(w)) out.push({ t: "fn", v: w });
      else throw new SheetError("#REF!");
      i += w.length;
      continue;
    }
    if ("+-*/^%(),:".includes(c)) {
      out.push({ t: "op", v: c });
      i++;
      continue;
    }
    // The × and ÷ signs people paste in.
    if (c === "×" || c === "÷") {
      out.push({ t: "op", v: c === "×" ? "*" : "/" });
      i++;
      continue;
    }
    throw new SheetError("#ERR");
  }
  return out;
}

function rangeRefs(a: string, b: string): string[] {
  const [, ac, ar] = REF.exec(a)!;
  const [, bc, br] = REF.exec(b)!;
  const c0 = Math.min(ac.charCodeAt(0), bc.charCodeAt(0));
  const c1 = Math.max(ac.charCodeAt(0), bc.charCodeAt(0));
  const r0 = Math.min(Number(ar), Number(br));
  const r1 = Math.max(Number(ar), Number(br));
  const refs: string[] = [];
  for (let c = c0; c <= c1; c++) for (let r = r0; r <= r1; r++) refs.push(`${String.fromCharCode(c)}${r}`);
  return refs;
}

const FUNCTIONS: Record<string, (args: number[][]) => number> = {
  SUM: (a) => a.flat().reduce((x, y) => x + y, 0),
  AVERAGE: (a) => {
    const f = a.flat();
    if (f.length === 0) throw new SheetError("#DIV/0!");
    return f.reduce((x, y) => x + y, 0) / f.length;
  },
  MIN: (a) => (a.flat().length ? Math.min(...a.flat()) : 0),
  MAX: (a) => (a.flat().length ? Math.max(...a.flat()) : 0),
  ABS: (a) => Math.abs(single(a, 1)[0]),
  ROUND: (a) => {
    const [x, d = 0] = single(a, 2, 1);
    const f = 10 ** Math.trunc(d);
    return Math.round((x + Math.sign(x) * Number.EPSILON) * f) / f;
  },
  POWER: (a) => {
    const [x, y] = single(a, 2);
    return x ** y;
  },
};

function single(args: number[][], max: number, min = max): number[] {
  if (args.length < min || args.length > max || args.some((a) => a.length !== 1)) throw new SheetError("#ERR");
  return args.map((a) => a[0]);
}

/** Evaluates every cell. Each formula sees the computed values of the cells it refers to. */
export function evaluateSheet(raw: Raw): Record<string, CellValue> {
  const out: Record<string, CellValue> = {};
  const visiting = new Set<string>();

  const valueOf = (ref: string): CellValue => {
    if (out[ref]) return out[ref];
    if (visiting.has(ref)) throw new SheetError("#CIRC!");
    visiting.add(ref);
    let v: CellValue;
    try {
      v = compute(raw[ref] ?? "");
    } catch (e) {
      if (e instanceof SheetError && e.message === "#CIRC!") {
        visiting.delete(ref);
        throw e;
      }
      v = { kind: "error", value: e instanceof SheetError ? e.message : "#ERR" };
    }
    visiting.delete(ref);
    out[ref] = v;
    return v;
  };

  const numberOf = (ref: string): number => {
    const v = valueOf(ref);
    if (v.kind === "number") return v.value;
    if (v.kind === "empty") return 0;
    if (v.kind === "error") throw new SheetError(v.value);
    throw new SheetError("#VALUE!");
  };

  function compute(text: string): CellValue {
    const t = text.trim();
    if (t === "") return { kind: "empty" };
    if (!t.startsWith("=")) {
      const n = literalNumber(t);
      return n === null ? { kind: "text", value: t } : { kind: "number", value: n };
    }
    const toks = tokenize(t.slice(1));
    let p = 0;
    const peek = () => toks[p];
    const isOp = (v: string) => peek()?.t === "op" && peek()!.v === v;
    const take = (v: string) => {
      if (!isOp(v)) throw new SheetError("#ERR");
      p++;
    };

    const expr = (): number => {
      let x = term();
      while (isOp("+") || isOp("-")) {
        const op = toks[p++].v;
        const y = term();
        x = op === "+" ? x + y : x - y;
      }
      return x;
    };
    const term = (): number => {
      let x = power();
      while (isOp("*") || isOp("/")) {
        const op = toks[p++].v;
        const y = power();
        if (op === "/" && y === 0) throw new SheetError("#DIV/0!");
        x = op === "*" ? x * y : x / y;
      }
      return x;
    };
    const power = (): number => {
      const x = unary();
      if (isOp("^")) {
        p++;
        return x ** power();
      }
      return x;
    };
    const unary = (): number => {
      if (isOp("-")) {
        p++;
        return -unary();
      }
      if (isOp("+")) {
        p++;
        return unary();
      }
      return postfix();
    };
    const postfix = (): number => {
      let x = primary();
      while (isOp("%")) {
        p++;
        x /= 100;
      }
      return x;
    };
    const primary = (): number => {
      const tok = toks[p];
      if (!tok) throw new SheetError("#ERR");
      if (tok.t === "num") {
        p++;
        return tok.v;
      }
      if (tok.t === "ref") {
        p++;
        if (isOp(":")) throw new SheetError("#ERR"); // ranges only inside functions
        return numberOf(tok.v);
      }
      if (tok.t === "fn") {
        const fn = FUNCTIONS[tok.v];
        if (!fn) throw new SheetError("#NAME?");
        p++;
        take("(");
        const args: number[][] = [];
        if (!isOp(")")) {
          do {
            const a = toks[p];
            const b = toks[p + 2];
            if (a?.t === "ref" && toks[p + 1]?.t === "op" && toks[p + 1].v === ":" && b?.t === "ref") {
              p += 3;
              // Blank and text cells in a range are skipped, as in Excel.
              args.push(
                rangeRefs(a.v, b.v).flatMap((r) => {
                  const v = valueOf(r);
                  if (v.kind === "error") throw new SheetError(v.value);
                  return v.kind === "number" ? [v.value] : [];
                }),
              );
            } else {
              args.push([expr()]);
            }
          } while (isOp(",") && ++p);
        }
        take(")");
        return fn(args);
      }
      if (isOp("(")) {
        p++;
        const x = expr();
        take(")");
        return x;
      }
      throw new SheetError("#ERR");
    };

    const value = expr();
    if (p !== toks.length) throw new SheetError("#ERR");
    if (!Number.isFinite(value)) throw new SheetError("#NUM!");
    return { kind: "number", value };
  }

  for (const c of SHEET_COLS) {
    for (let r = 1; r <= SHEET_ROWS; r++) {
      const ref = `${c}${r}`;
      try {
        valueOf(ref);
      } catch (e) {
        out[ref] = { kind: "error", value: e instanceof SheetError ? e.message : "#ERR" };
        visiting.clear();
      }
    }
  }
  return out;
}

/** How a computed value is shown in its cell. */
export function displayValue(v: CellValue): string {
  if (v.kind === "empty") return "";
  if (v.kind === "number") {
    const n = Number(v.value.toPrecision(12));
    return Math.abs(n) >= 1e15 ? n.toExponential(6) : n.toLocaleString("en-US", { maximumFractionDigits: 10 });
  }
  return v.value;
}
