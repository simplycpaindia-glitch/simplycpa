"use client";

import { useMemo, useState } from "react";
import { InputPanel, NumberField, Note, ScheduleTable, SelectField, Stat, Stats, money, num } from "./shared";

type Method = "sl" | "ddb" | "db150" | "syd";

const LABEL: Record<Method, string> = {
  sl: "Straight-line",
  ddb: "Double-declining balance (200%)",
  db150: "150% declining balance",
  syd: "Sum-of-the-years'-digits",
};

/** Book depreciation schedules (not MACRS tax depreciation). */
export function Depreciation() {
  const [cost, setCost] = useState("50000");
  const [salvage, setSalvage] = useState("5000");
  const [life, setLife] = useState("5");
  const [method, setMethod] = useState<Method>("ddb");
  const [switchToSl, setSwitchToSl] = useState(true);

  const r = useMemo(() => {
    const C = num(cost);
    const S = num(salvage);
    const n = Math.round(num(life));
    if (![C, S, n].every(Number.isFinite) || C <= 0 || S < 0 || S >= C || n < 1 || n > 100) return null;
    const base = C - S;
    let book = C;
    let accum = 0;
    const rows: string[][] = [];
    let first = 0;
    const sydTotal = (n * (n + 1)) / 2;
    for (let y = 1; y <= n; y++) {
      let dep: number;
      if (method === "sl") dep = base / n;
      else if (method === "syd") dep = (base * (n - y + 1)) / sydTotal;
      else {
        const rate = (method === "ddb" ? 2 : 1.5) / n;
        dep = book * rate;
        const sl = (book - S) / (n - y + 1);
        if (switchToSl && sl > dep) dep = sl;
      }
      // Never depreciate below salvage; the final year takes whatever is left.
      if (book - dep < S || y === n) dep = book - S;
      if (y === 1) first = dep;
      book -= dep;
      accum += dep;
      rows.push([String(y), money(dep), money(accum), money(book)]);
    }
    return { rows, base, accum, first };
  }, [cost, salvage, life, method, switchToSl]);

  const declining = method === "ddb" || method === "db150";

  return (
    <div>
      <InputPanel>
        <NumberField label="Cost" value={cost} onChange={setCost} suffix="$" />
        <NumberField label="Salvage (residual) value" value={salvage} onChange={setSalvage} suffix="$" />
        <NumberField label="Useful life" value={life} onChange={setLife} suffix="years" step="1" min={1} />
        <SelectField label="Method" value={method} onChange={setMethod} options={(Object.keys(LABEL) as Method[]).map((m) => ({ value: m, label: LABEL[m] }))} />
        {declining && (
          <label className="flex items-center gap-2 self-end pb-2.5 text-sm text-ink-950">
            <input type="checkbox" checked={switchToSl} onChange={(e) => setSwitchToSl(e.target.checked)} className="size-4 accent-gold-600" />
            Switch to straight-line when it gives more
          </label>
        )}
      </InputPanel>

      {r ? (
        <>
          <Stats>
            <Stat label="Depreciable base" value={`$${money(r.base)}`} />
            <Stat label="Year 1 depreciation" value={`$${money(r.first)}`} />
            <Stat label="Total depreciation" value={`$${money(r.accum)}`} />
            <Stat label="Method" value={method === "sl" ? "SL" : method === "ddb" ? "DDB" : method === "db150" ? "150% DB" : "SYD"} />
          </Stats>
          <ScheduleTable head={["Year", "Depreciation", "Accumulated", "Book value (end)"]} rows={r.rows} />
          <Note>
            Full-year convention: each year gets a full year of depreciation. Declining-balance methods apply the rate to book value and
            ignore salvage until the asset reaches it. This is book (US GAAP) depreciation, not MACRS tax depreciation.
          </Note>
        </>
      ) : (
        <Note>Enter a cost above salvage value and a useful life of at least one year.</Note>
      )}
    </div>
  );
}
