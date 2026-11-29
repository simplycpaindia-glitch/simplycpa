"use client";

import { useMemo, useState } from "react";
import { InputPanel, NumberField, Note, Stat, Stats, money, num, pct } from "./shared";

/** Cost-volume-profit: contribution margin, break-even, target profit (before or after tax) and margin of safety. */
export function BreakEven() {
  const [price, setPrice] = useState("50");
  const [variable, setVariable] = useState("30");
  const [fixed, setFixed] = useState("120000");
  const [target, setTarget] = useState("40000");
  const [tax, setTax] = useState("0");
  const [expected, setExpected] = useState("9000");

  const r = useMemo(() => {
    const p = num(price);
    const v = num(variable);
    const F = num(fixed);
    if (![p, v, F].every(Number.isFinite) || p <= 0 || v < 0 || F < 0 || v >= p) return null;
    const cm = p - v;
    const cmr = cm / p;
    const beUnits = F / cm;
    const t = (num(tax) || 0) / 100;
    const T = num(target);
    const preTax = Number.isFinite(T) && t < 1 ? T / (1 - t) : NaN;
    const targetUnits = Number.isFinite(preTax) ? (F + preTax) / cm : NaN;
    const E = num(expected);
    const mos = Number.isFinite(E) && E > 0 ? (E - beUnits) / E : NaN;
    const profitAtE = Number.isFinite(E) ? E * cm - F : NaN;
    const dol = Number.isFinite(E) && profitAtE !== 0 ? (E * cm) / profitAtE : NaN;
    return { cm, cmr, beUnits, beSales: beUnits * p, targetUnits, targetSales: targetUnits * p, preTax, mos, profitAtE, dol, E };
  }, [price, variable, fixed, target, tax, expected]);

  return (
    <div>
      <InputPanel>
        <NumberField label="Selling price per unit" value={price} onChange={setPrice} suffix="$" />
        <NumberField label="Variable cost per unit" value={variable} onChange={setVariable} suffix="$" />
        <NumberField label="Total fixed costs" value={fixed} onChange={setFixed} suffix="$ per period" />
        <NumberField label="Target profit" value={target} onChange={setTarget} suffix="$, after tax" hint="Leave tax at 0 for a pre-tax target" />
        <NumberField label="Tax rate" value={tax} onChange={setTax} suffix="%" />
        <NumberField label="Expected sales" value={expected} onChange={setExpected} suffix="units" hint="For margin of safety and operating leverage" />
      </InputPanel>

      {r ? (
        <>
          <Stats>
            <Stat label="Contribution margin per unit" value={`$${money(r.cm)}`} />
            <Stat label="Contribution margin ratio" value={pct(r.cmr)} />
            <Stat label="Break-even units" value={Math.ceil(r.beUnits).toLocaleString("en-US")} />
            <Stat label="Break-even sales" value={`$${money(r.beSales)}`} />
          </Stats>
          <Stats>
            <Stat label="Units for target profit" value={Number.isFinite(r.targetUnits) ? Math.ceil(r.targetUnits).toLocaleString("en-US") : "–"} />
            <Stat label="Sales for target profit" value={Number.isFinite(r.targetSales) ? `$${money(r.targetSales)}` : "–"} />
            <Stat label="Margin of safety" value={pct(r.mos, 1)} tone={r.mos < 0 ? "bad" : undefined} />
            <Stat label="Degree of operating leverage" value={Number.isFinite(r.dol) ? r.dol.toFixed(2) : "–"} />
          </Stats>
          <Note>
            Break-even units = fixed costs ÷ contribution margin per unit. With tax, the target is grossed up first: pre-tax profit = after-tax
            target ÷ (1 − tax rate){Number.isFinite(r.preTax) && <> = ${money(r.preTax)}</>}. Units are rounded up because you can&apos;t sell part
            of a unit. Profit at expected sales: ${money(r.profitAtE)}.
          </Note>
        </>
      ) : (
        <Note>Enter a price above variable cost per unit, and fixed costs.</Note>
      )}
    </div>
  );
}
