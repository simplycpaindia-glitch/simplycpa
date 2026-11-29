"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { InputPanel, NumberField, Note, ScheduleTable, Stat, Stats, inputClass, money, num, pct, ratio } from "./shared";

const npv = (r: number, flows: number[]) => flows.reduce((s, cf, t) => s + cf / Math.pow(1 + r, t), 0);

/** IRR by bisection between −99% and 1,000%; returns NaN when NPV doesn't change sign. */
function irr(flows: number[]) {
  let lo = -0.99;
  let hi = 10;
  let fLo = npv(lo, flows);
  if (fLo * npv(hi, flows) > 0) return NaN;
  for (let k = 0; k < 200; k++) {
    const mid = (lo + hi) / 2;
    const f = npv(mid, flows);
    if (Math.abs(f) < 1e-7) return mid;
    if (f * fLo < 0) hi = mid;
    else {
      lo = mid;
      fLo = f;
    }
  }
  return (lo + hi) / 2;
}

/** Years until cumulative (optionally discounted) cash flow turns non-negative, interpolated within the year. */
function payback(flows: number[], r = 0) {
  let cum = 0;
  for (let t = 0; t < flows.length; t++) {
    const cf = flows[t] / Math.pow(1 + r, t);
    if (cum < 0 && cum + cf >= 0) return t - 1 + -cum / cf;
    cum += cf;
  }
  return NaN;
}

export function NpvIrr() {
  const [initial, setInitial] = useState("100000");
  const [rate, setRate] = useState("10");
  const [flows, setFlows] = useState(["30000", "35000", "40000", "25000", "20000"]);

  const r = useMemo(() => {
    const I = num(initial);
    const k = num(rate) / 100;
    const cfs = flows.map(num);
    if (!Number.isFinite(I) || !Number.isFinite(k) || I <= 0 || cfs.some((c) => !Number.isFinite(c))) return null;
    const all = [-I, ...cfs];
    const value = npv(k, all);
    const pvIn = npv(k, [0, ...cfs]);
    let cum = -I;
    let dcum = -I;
    const rows = cfs.map((cf, t) => {
      const pv = cf / Math.pow(1 + k, t + 1);
      cum += cf;
      dcum += pv;
      return [String(t + 1), money(cf), money(pv), money(cum), money(dcum)];
    });
    return { value, irr: irr(all), pb: payback(all), dpb: payback(all, k), pi: pvIn / I, rows };
  }, [initial, rate, flows]);

  const setFlow = (i: number, v: string) => setFlows((f) => f.map((x, j) => (j === i ? v : x)));

  return (
    <div>
      <InputPanel>
        <NumberField label="Initial investment" value={initial} onChange={setInitial} suffix="$ at year 0" />
        <NumberField label="Discount rate (cost of capital)" value={rate} onChange={setRate} suffix="% a year" />
      </InputPanel>
      <fieldset className="mt-4 rounded-xl border border-ink-950/10 p-5">
        <legend className="px-1 text-sm font-medium text-ink-950">Cash inflows by year (end of year; use a minus sign for an outflow)</legend>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {flows.map((f, i) => (
            <label key={i} className="flex flex-col gap-1 text-xs text-ink-400">
              Year {i + 1}
              <span className="flex gap-1">
                <input type="number" inputMode="decimal" className={inputClass} value={f} onChange={(e) => setFlow(i, e.target.value)} />
                {flows.length > 1 && (
                  <button type="button" aria-label={`Remove year ${i + 1}`} onClick={() => setFlows((x) => x.filter((_, j) => j !== i))} className="rounded-md px-2 text-ink-400 hover:bg-ink-950/5 hover:text-ink-950">
                    <Trash2 className="size-4" aria-hidden />
                  </button>
                )}
              </span>
            </label>
          ))}
        </div>
        {flows.length < 30 && (
          <button type="button" onClick={() => setFlows((x) => [...x, "0"])} className="mt-4 inline-flex items-center gap-1 rounded-md border border-ink-950/15 px-3 py-2 text-sm font-medium text-ink-950 hover:bg-ink-950/5">
            <Plus className="size-4" aria-hidden /> Add a year
          </button>
        )}
      </fieldset>

      {r ? (
        <>
          <Stats>
            <Stat label="Net present value" value={`$${money(r.value)}`} tone={r.value < 0 ? "bad" : undefined} />
            <Stat label="Internal rate of return" value={Number.isFinite(r.irr) ? pct(r.irr) : "No single IRR"} />
            <Stat label="Payback period" value={Number.isFinite(r.pb) ? `${ratio(r.pb)} years` : "Not reached"} />
            <Stat label="Discounted payback" value={Number.isFinite(r.dpb) ? `${ratio(r.dpb)} years` : "Not reached"} />
          </Stats>
          <p className="mt-3 text-sm text-ink-800">
            Profitability index: <strong className="tabular-nums">{ratio(r.pi)}</strong>.{" "}
            {r.value >= 0 ? "NPV is positive: at this discount rate the project adds value." : "NPV is negative: at this discount rate the project destroys value."}
          </p>
          <ScheduleTable head={["Year", "Cash flow", "Present value", "Cumulative", "Cumulative (discounted)"]} rows={r.rows} />
          <Note>Payback assumes cash arrives evenly through each year. IRR is found numerically; projects whose cash flows change sign more than once can have more than one IRR.</Note>
        </>
      ) : (
        <Note>Enter the investment, a discount rate and every year&apos;s cash flow.</Note>
      )}
    </div>
  );
}
