"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { InputPanel, NumberField, Note, ScheduleTable, inputClass, money, num } from "./shared";

type Layer = { units: string; cost: string };

/** FIFO, LIFO and weighted-average cost under the periodic system, from purchase layers. */
export function InventoryCostFlow() {
  const [layers, setLayers] = useState<Layer[]>([
    { units: "100", cost: "10" },
    { units: "200", cost: "12" },
    { units: "150", cost: "13" },
  ]);
  const [sold, setSold] = useState("320");

  const r = useMemo(() => {
    const ls = layers.map((l) => ({ u: num(l.units), c: num(l.cost) }));
    const S = num(sold);
    if (ls.some((l) => !Number.isFinite(l.u) || !Number.isFinite(l.c) || l.u < 0 || l.c < 0) || !Number.isFinite(S) || S < 0) return null;
    const units = ls.reduce((s, l) => s + l.u, 0);
    const cost = ls.reduce((s, l) => s + l.u * l.c, 0);
    if (S > units || units === 0) return { error: `Units sold can't exceed the ${units.toLocaleString("en-US")} units available.` };
    const take = (order: typeof ls) => {
      let left = S;
      let cogs = 0;
      for (const l of order) {
        const q = Math.min(left, l.u);
        cogs += q * l.c;
        left -= q;
      }
      return cogs;
    };
    const fifo = take(ls);
    const lifo = take([...ls].reverse());
    const avgCost = cost / units;
    const wavg = S * avgCost;
    return { units, cost, avgCost, rows: [
      ["FIFO", money(fifo), money(cost - fifo)],
      ["LIFO", money(lifo), money(cost - lifo)],
      [`Weighted average ($${money(avgCost)} a unit)`, money(wavg), money(cost - wavg)],
    ] };
  }, [layers, sold]);

  const set = (i: number, k: keyof Layer, v: string) => setLayers((x) => x.map((l, j) => (j === i ? { ...l, [k]: v } : l)));

  return (
    <div>
      <fieldset className="rounded-xl border border-gold-400/60 bg-gold-500/5 p-5">
        <legend className="px-1 text-sm font-medium text-ink-950">Goods available for sale, oldest first (beginning inventory, then each purchase)</legend>
        <div className="flex flex-col gap-3">
          {layers.map((l, i) => (
            <div key={i} className="flex flex-wrap items-end gap-3">
              <span className="w-28 pb-2.5 text-sm text-ink-400">{i === 0 ? "Beginning" : `Purchase ${i}`}</span>
              <label className="flex flex-col gap-1 text-xs text-ink-400">
                Units
                <input type="number" inputMode="decimal" className={inputClass} value={l.units} onChange={(e) => set(i, "units", e.target.value)} />
              </label>
              <label className="flex flex-col gap-1 text-xs text-ink-400">
                Cost per unit ($)
                <input type="number" inputMode="decimal" className={inputClass} value={l.cost} onChange={(e) => set(i, "cost", e.target.value)} />
              </label>
              {layers.length > 1 && (
                <button type="button" aria-label={`Remove row ${i + 1}`} onClick={() => setLayers((x) => x.filter((_, j) => j !== i))} className="rounded-md p-2.5 text-ink-400 hover:bg-ink-950/5 hover:text-ink-950">
                  <Trash2 className="size-4" aria-hidden />
                </button>
              )}
            </div>
          ))}
        </div>
        {layers.length < 12 && (
          <button type="button" onClick={() => setLayers((x) => [...x, { units: "0", cost: "0" }])} className="mt-4 inline-flex items-center gap-1 rounded-md border border-ink-950/15 px-3 py-2 text-sm font-medium text-ink-950 hover:bg-ink-950/5">
            <Plus className="size-4" aria-hidden /> Add a purchase
          </button>
        )}
      </fieldset>
      <div className="mt-4">
        <InputPanel>
          <NumberField label="Units sold in the period" value={sold} onChange={setSold} />
        </InputPanel>
      </div>
      {!r ? (
        <Note>Enter units and costs for each layer, and units sold.</Note>
      ) : "error" in r ? (
        <Note>{r.error}</Note>
      ) : (
        <>
          <p className="mt-6 text-sm text-ink-800">
            Goods available: <strong className="tabular-nums">{r.units.toLocaleString("en-US")}</strong> units costing{" "}
            <strong className="tabular-nums">${money(r.cost)}</strong>.
          </p>
          <ScheduleTable head={["Method", "Cost of goods sold", "Ending inventory"]} rows={r.rows} />
          <Note>
            Periodic system: costs are assigned at the end of the period. When prices are rising, FIFO gives the lowest cost of goods sold and
            highest ending inventory, and LIFO the reverse. LIFO is allowed under US GAAP but not IFRS. A perpetual system can give different LIFO
            and average figures, because costs are assigned at each sale.
          </Note>
        </>
      )}
    </div>
  );
}
