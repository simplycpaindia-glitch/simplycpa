/**
 * Checks the calculator and spreadsheet used in the simulation workspace.
 *
 *   npm run test:tbs
 */
import { CALC_START, calcReducer, type CalcKey, type CalcState } from "../src/lib/tbs/calculator";
import { displayValue, evaluateSheet, type Raw } from "../src/lib/tbs/sheet";

let failed = 0;
function eq(name: string, actual: unknown, expected: unknown) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) failed++;
  if (!ok) console.log(`FAIL  ${name}\n      expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
}

// ── Calculator: type a key sequence such as "12+3=" ──
function press(seq: string, from: CalcState = CALC_START): CalcState {
  const map: Record<string, CalcKey> = {
    "+": { k: "op", op: "+" }, "-": { k: "op", op: "-" }, "*": { k: "op", op: "*" }, "/": { k: "op", op: "/" },
    "=": { k: "equals" }, ".": { k: "dot" }, "%": { k: "percent" }, "r": { k: "sqrt" }, "n": { k: "negate" },
    "C": { k: "clear" }, "E": { k: "clearEntry" }, "<": { k: "back" },
    "M": { k: "memAdd" }, "m": { k: "memSub" }, "R": { k: "memRecall" }, "X": { k: "memClear" },
  };
  return [...seq].reduce((s, ch) => calcReducer(s, /\d/.test(ch) ? { k: "digit", d: ch } : map[ch]), from);
}
const show = (seq: string) => press(seq).display;

eq("add", show("12+3="), "15");
eq("chains left to right", show("2+3*4="), "20");
eq("decimals without float noise", show(".1+.2="), "0.3");
eq("divide", show("10/4="), "2.5");
eq("divide by zero is an error", show("5/0="), "Error");
eq("error ignores keys until cleared", show("5/0=7"), "Error");
eq("clear after error", show("5/0=C7"), "7");
eq("changing the operation", show("8+-3="), "5");
eq("percent of the running total", show("200+10%="), "220");
eq("percent alone", show("50%"), "0.5");
eq("square root", show("144r"), "12");
eq("negate", show("5n+2="), "-3");
eq("backspace", show("123<"), "12");
eq("clear entry keeps the sum", show("10+7E3="), "13");
eq("memory", show("20M5MCR"), "25");
eq("memory subtract", show("20M5mCR"), "15");
eq("one decimal point only", show("1..5"), "1.5");
eq("new number after =", show("2+2=7"), "7");
eq("operate on a result", show("2+2=*3="), "12");
eq("present value factor", show("1/1.05="), "0.952380952381");

// ── Spreadsheet ──
const sheet = (raw: Raw) => {
  const v = evaluateSheet(raw);
  return (ref: string) => displayValue(v[ref]);
};
const s = sheet({
  A1: "1,000", A2: "$2,500", A3: "(500)", A4: "=SUM(A1:A3)",
  B1: "=A4*5%", B2: "=ROUND(1/3,4)", B3: "=AVERAGE(A1:A3)", B4: "=MAX(A1:A3)-MIN(A1:A3)",
  C1: "=1000*(1+0.05)^3", C2: "=-A1+A2", C3: "=2*(3+4)", C4: "=A1/0",
  D1: "=D2", D2: "=D1", D3: "=Z9", D4: "=FOO(1)", D5: "Lease", D6: "=D5+1", D7: "=SUM(A1:A3,10)",
  E1: "=POWER(2,10)", E2: "=ABS(A3)", E3: "15%", E4: "=E3*200", E5: "=SUM(D5:D5)", E6: "=1+", E7: "=a1+a2",
});
eq("numbers with commas and $", s("A1"), "1,000");
eq("parentheses are negative", s("A3"), "-500");
eq("SUM over a range", s("A4"), "3,000");
eq("percent sign in a formula", s("B1"), "150");
eq("ROUND", s("B2"), "0.3333");
eq("AVERAGE", s("B3"), "1,000");
eq("MAX - MIN", s("B4"), "3,000");
eq("compound interest with ^", s("C1"), "1,157.625");
eq("unary minus", s("C2"), "1,500");
eq("parentheses", s("C3"), "14");
eq("divide by zero", s("C4"), "#DIV/0!");
eq("circular reference", [s("D1"), s("D2")], ["#CIRC!", "#CIRC!"]);
eq("reference off the sheet", s("D3"), "#REF!");
eq("unknown function", s("D4"), "#NAME?");
eq("text stays text", s("D5"), "Lease");
eq("text in arithmetic", s("D6"), "#VALUE!");
eq("SUM with a range and a number", s("D7"), "3,010");
eq("POWER", s("E1"), "1,024");
eq("ABS", s("E2"), "500");
eq("typed percent is a number", s("E4"), "30");
eq("ranges skip text", s("E5"), "0");
eq("unfinished formula", s("E6"), "#ERR");
eq("lowercase references", s("E7"), "3,500");
eq("blank cells count as zero", sheet({ A1: "=B1+5" })("A1"), "5");

if (failed) {
  console.log(`\n${failed} failed`);
  process.exit(1);
}
console.log("All passed");
