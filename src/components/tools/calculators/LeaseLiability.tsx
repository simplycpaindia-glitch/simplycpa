"use client";

import { useMemo, useState } from "react";
import { InputPanel, NumberField, Note, ScheduleTable, SelectField, Stat, Stats, money, num } from "./shared";

type Timing = "arrears" | "advance";
type Kind = "finance" | "operating";

/**
 * ASC 842 lessee measurement: lease liability = PV of fixed payments; ROU asset = liability +
 * initial direct costs + prepaid payments − incentives. Finance leases split cost into interest
 * and straight-line amortization; operating leases recognize one straight-line lease cost.
 */
export function LeaseLiability() {
  const [payment, setPayment] = useState("10000");
  const [rate, setRate] = useState("6");
  const [periods, setPeriods] = useState("5");
  const [freq, setFreq] = useState<"1" | "4" | "12">("1");
  const [timing, setTiming] = useState<Timing>("arrears");
  const [idc, setIdc] = useState("0");
  const [kind, setKind] = useState<Kind>("finance");

  const r = useMemo(() => {
    const P = num(payment);
    const k = Number(freq);
    const i = num(rate) / 100 / k;
    const n = Math.round(num(periods));
    const D = num(idc) || 0;
    if (![P, i, n].every(Number.isFinite) || P <= 0 || n < 1 || n > 600 || i < 0 || D < 0) return null;
    const ann = i === 0 ? n : (1 - Math.pow(1 + i, -n)) / i;
    const liability = P * ann * (timing === "advance" ? 1 + i : 1);
    const rou = liability + D;
    const totalCost = P * n + D;
    const straightLine = totalCost / n;
    let bal = liability;
    let rouBal = rou;
    const rows: string[][] = [];
    for (let p = 1; p <= n; p++) {
      // Payments in advance reduce the balance before interest accrues for the period.
      if (timing === "advance") bal -= P;
      let interest = bal * i;
      if (timing === "arrears") bal = bal + interest - P;
      else bal += interest;
      if (p === n) {
        interest -= bal;
        bal = 0;
      }
      const amort = kind === "finance" ? rou / n : straightLine - interest;
      rouBal -= amort;
      if (p === n) rouBal = 0;
      const cost = kind === "finance" ? interest + amort : straightLine;
      rows.push([String(p), money(P), money(interest), money(Math.max(bal, 0)), money(amort), money(Math.max(rouBal, 0)), money(cost)]);
    }
    return { liability, rou, totalCost, straightLine, rows };
  }, [payment, rate, periods, freq, timing, idc, kind]);

  return (
    <div>
      <InputPanel>
        <NumberField label="Fixed lease payment" value={payment} onChange={setPayment} suffix="$ per period" />
        <SelectField
          label="Payment frequency"
          value={freq}
          onChange={setFreq}
          options={[
            { value: "1", label: "Annual" },
            { value: "4", label: "Quarterly" },
            { value: "12", label: "Monthly" },
          ]}
        />
        <NumberField label="Number of payments" value={periods} onChange={setPeriods} step="1" min={1} />
        <NumberField label="Discount rate" value={rate} onChange={setRate} suffix="% a year" hint="Rate implicit in the lease if known, otherwise the incremental borrowing rate" />
        <SelectField
          label="Payments made"
          value={timing}
          onChange={setTiming}
          options={[
            { value: "arrears", label: "At the end of each period" },
            { value: "advance", label: "At the start of each period" },
          ]}
        />
        <NumberField label="Initial direct costs" value={idc} onChange={setIdc} suffix="$" />
        <SelectField
          label="Classification"
          value={kind}
          onChange={setKind}
          options={[
            { value: "finance", label: "Finance lease" },
            { value: "operating", label: "Operating lease" },
          ]}
        />
      </InputPanel>

      {r ? (
        <>
          <Stats>
            <Stat label="Lease liability at commencement" value={`$${money(r.liability)}`} />
            <Stat label="Right-of-use asset" value={`$${money(r.rou)}`} />
            <Stat label="Total lease cost" value={`$${money(r.totalCost)}`} />
            <Stat label={kind === "operating" ? "Straight-line cost per period" : "ROU amortization per period"} value={`$${money(kind === "operating" ? r.straightLine : r.rou / r.rows.length)}`} />
          </Stats>
          <ScheduleTable
            head={["Period", "Payment", "Interest", "Liability (end)", "ROU amortization", "ROU asset (end)", kind === "finance" ? "Total expense" : "Lease cost"]}
            rows={r.rows}
          />
          <Note>
            {kind === "finance"
              ? "Finance lease: interest expense on the liability plus straight-line amortization of the ROU asset, shown separately in the income statement, so total expense is higher in early periods."
              : "Operating lease: one straight-line lease cost each period. The ROU asset amortization is the plug (lease cost minus interest accretion on the liability)."}{" "}
            Assumes fixed payments, no incentives, no residual value guarantee and no purchase option. For learning, not for financial reporting.
          </Note>
        </>
      ) : (
        <Note>Enter a payment, a rate and the number of payments.</Note>
      )}
    </div>
  );
}
