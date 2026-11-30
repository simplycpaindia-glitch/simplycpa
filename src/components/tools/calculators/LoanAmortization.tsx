"use client";

import { useMemo, useState } from "react";
import { InputPanel, NumberField, Note, ScheduleTable, SelectField, Stat, Stats, money, num } from "./shared";

/** Level-payment loan schedule, with an optional extra principal payment each period. */
export function LoanAmortization() {
  const [principal, setPrincipal] = useState("250000");
  const [rate, setRate] = useState("6.5");
  const [years, setYears] = useState("30");
  const [freq, setFreq] = useState<"12" | "4" | "1">("12");
  const [extra, setExtra] = useState("0");

  const r = useMemo(() => {
    const P = num(principal);
    const k = Number(freq);
    const i = num(rate) / 100 / k;
    const n = Math.round(num(years) * k);
    const X = num(extra) || 0;
    if (![P, i, n].every(Number.isFinite) || P <= 0 || i < 0 || n < 1 || n > 1200 || X < 0) return null;
    const pmt = i === 0 ? P / n : (P * i) / (1 - Math.pow(1 + i, -n));
    let bal = P;
    let totalInterest = 0;
    let periods = 0;
    const rows: string[][] = [];
    while (bal > 0.005 && periods < n) {
      periods++;
      const interest = bal * i;
      let princ = Math.min(pmt - interest + X, bal);
      if (periods === n) princ = bal;
      bal -= princ;
      totalInterest += interest;
      rows.push([String(periods), money(interest + princ), money(interest), money(princ), money(Math.max(bal, 0))]);
    }
    return { pmt, totalInterest, periods, rows, n, k };
  }, [principal, rate, years, freq, extra]);

  return (
    <div>
      <InputPanel>
        <NumberField label="Loan amount" value={principal} onChange={setPrincipal} suffix="$" />
        <NumberField label="Interest rate" value={rate} onChange={setRate} suffix="% a year" />
        <NumberField label="Term" value={years} onChange={setYears} suffix="years" />
        <SelectField
          label="Payments"
          value={freq}
          onChange={setFreq}
          options={[
            { value: "12", label: "Monthly" },
            { value: "4", label: "Quarterly" },
            { value: "1", label: "Annually" },
          ]}
        />
        <NumberField label="Extra principal each payment" value={extra} onChange={setExtra} suffix="$" hint="Optional: see how much interest it saves" />
      </InputPanel>
      {r ? (
        <>
          <Stats>
            <Stat label="Scheduled payment" value={`$${money(r.pmt)}`} />
            <Stat label="Total interest" value={`$${money(r.totalInterest)}`} />
            <Stat label="Payments made" value={`${r.periods} of ${r.n}`} />
            <Stat label="Paid off in" value={`${(r.periods / r.k).toFixed(1)} years`} />
          </Stats>
          <ScheduleTable head={["Payment", "Amount paid", "Interest", "Principal", "Balance"]} rows={r.rows} />
          <Note>Interest each period = opening balance × annual rate ÷ payments per year. The rest of the payment reduces the balance.</Note>
        </>
      ) : (
        <Note>Enter a loan amount, a rate and a term.</Note>
      )}
    </div>
  );
}
