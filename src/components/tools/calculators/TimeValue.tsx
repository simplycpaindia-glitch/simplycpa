"use client";

import { useMemo, useState } from "react";
import { InputPanel, NumberField, Note, ScheduleTable, Stat, Stats, money, num } from "./shared";

/** Present and future value of a single sum and of an annuity (ordinary and due), with the factors. */
export function TimeValue() {
  const [rate, setRate] = useState("8");
  const [periods, setPeriods] = useState("10");
  const [sum, setSum] = useState("10000");
  const [payment, setPayment] = useState("1000");

  const r = useMemo(() => {
    const i = num(rate) / 100;
    const n = num(periods);
    const S = num(sum) || 0;
    const A = num(payment) || 0;
    if (![i, n].every(Number.isFinite) || i < 0 || n <= 0 || n > 1000) return null;
    const pv1 = Math.pow(1 + i, -n);
    const fv1 = Math.pow(1 + i, n);
    const pva = i === 0 ? n : (1 - pv1) / i;
    const fva = i === 0 ? n : (fv1 - 1) / i;
    return {
      pvSum: S * pv1,
      fvSum: S * fv1,
      pvOrd: A * pva,
      pvDue: A * pva * (1 + i),
      fvOrd: A * fva,
      fvDue: A * fva * (1 + i),
      factors: [
        ["Present value of $1", pv1.toFixed(5)],
        ["Future value of $1", fv1.toFixed(5)],
        ["Present value of an ordinary annuity of $1", pva.toFixed(5)],
        ["Present value of an annuity due of $1", (pva * (1 + i)).toFixed(5)],
        ["Future value of an ordinary annuity of $1", fva.toFixed(5)],
        ["Future value of an annuity due of $1", (fva * (1 + i)).toFixed(5)],
      ],
    };
  }, [rate, periods, sum, payment]);

  return (
    <div>
      <InputPanel>
        <NumberField label="Interest rate per period" value={rate} onChange={setRate} suffix="%" />
        <NumberField label="Number of periods" value={periods} onChange={setPeriods} />
        <NumberField label="Single sum" value={sum} onChange={setSum} suffix="$" />
        <NumberField label="Payment each period (annuity)" value={payment} onChange={setPayment} suffix="$" />
      </InputPanel>
      {r ? (
        <>
          <Stats>
            <Stat label="PV of the single sum" value={`$${money(r.pvSum)}`} />
            <Stat label="FV of the single sum" value={`$${money(r.fvSum)}`} />
            <Stat label="PV of annuity (ordinary)" value={`$${money(r.pvOrd)}`} />
            <Stat label="PV of annuity (due)" value={`$${money(r.pvDue)}`} />
          </Stats>
          <Stats>
            <Stat label="FV of annuity (ordinary)" value={`$${money(r.fvOrd)}`} />
            <Stat label="FV of annuity (due)" value={`$${money(r.fvDue)}`} />
          </Stats>
          <ScheduleTable head={["Factor", "Value"]} rows={r.factors} />
          <Note>
            Ordinary annuity: payments at the end of each period. Annuity due: payments at the start, so each factor is multiplied by (1 + rate).
            For monthly payments, divide the annual rate by 12 and multiply the years by 12.
          </Note>
        </>
      ) : (
        <Note>Enter a rate and a number of periods.</Note>
      )}
    </div>
  );
}
