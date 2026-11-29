"use client";

import { useMemo, useState } from "react";
import { InputPanel, NumberField, Note, ScheduleTable, SelectField, Stat, Stats, money, num } from "./shared";

type Freq = "1" | "2" | "4" | "12";

/** Effective-interest bond amortization: issue price, then period-by-period interest, amortization and carrying value. */
export function BondAmortization() {
  const [face, setFace] = useState("100000");
  const [coupon, setCoupon] = useState("8");
  const [market, setMarket] = useState("10");
  const [years, setYears] = useState("5");
  const [freq, setFreq] = useState<Freq>("2");

  const r = useMemo(() => {
    const F = num(face);
    const c = num(coupon) / 100;
    const m = num(market) / 100;
    const n = Math.round(num(years) * Number(freq));
    const k = Number(freq);
    if (![F, c, m, n].every(Number.isFinite) || F <= 0 || n <= 0 || n > 600 || c < 0 || m < 0) return null;
    const i = m / k;
    const pmt = (F * c) / k;
    const pvFactor = i === 0 ? 1 : Math.pow(1 + i, -n);
    const annuity = i === 0 ? n : (1 - pvFactor) / i;
    const price = pmt * annuity + F * pvFactor;
    let carrying = price;
    let totalInterest = 0;
    const rows: (string | number)[][] = [["0", "", "", "", money(carrying)]];
    for (let p = 1; p <= n; p++) {
      let expense = carrying * i;
      let amort = expense - pmt;
      if (p === n) {
        // Last period: absorb rounding so the carrying value lands exactly on face.
        amort = F - carrying;
        expense = pmt + amort;
      }
      carrying += amort;
      totalInterest += expense;
      rows.push([String(p), money(pmt), money(expense), money(amort), money(carrying)]);
    }
    return { price, pmt, n, rows, totalInterest, diff: price - F };
  }, [face, coupon, market, years, freq]);

  return (
    <div>
      <InputPanel>
        <NumberField label="Face value" value={face} onChange={setFace} suffix="$" />
        <NumberField label="Coupon (stated) rate" value={coupon} onChange={setCoupon} suffix="% a year" />
        <NumberField label="Market (effective) rate" value={market} onChange={setMarket} suffix="% a year" />
        <NumberField label="Term" value={years} onChange={setYears} suffix="years" />
        <SelectField
          label="Interest paid"
          value={freq}
          onChange={setFreq}
          options={[
            { value: "1", label: "Annually" },
            { value: "2", label: "Semi-annually" },
            { value: "4", label: "Quarterly" },
            { value: "12", label: "Monthly" },
          ]}
        />
      </InputPanel>

      {r ? (
        <>
          <Stats>
            <Stat label="Issue price" value={`$${money(r.price)}`} />
            <Stat label={r.diff >= 0 ? "Premium" : "Discount"} value={`$${money(Math.abs(r.diff))}`} />
            <Stat label="Cash interest per period" value={`$${money(r.pmt)}`} />
            <Stat label="Total interest expense" value={`$${money(r.totalInterest)}`} />
          </Stats>
          <ScheduleTable head={["Period", "Cash paid", "Interest expense", r.diff >= 0 ? "Premium amortized" : "Discount amortized", "Carrying value"]} rows={r.rows} />
          <Note>
            Interest expense = opening carrying value × market rate per period. The difference from the cash payment amortizes the{" "}
            {r.diff >= 0 ? "premium (carrying value falls)" : "discount (carrying value rises)"} until it equals face value at maturity. The
            last period absorbs rounding.
          </Note>
        </>
      ) : (
        <Note>Enter a face value, both rates and a term to see the schedule.</Note>
      )}
    </div>
  );
}
