"use client";

import { useMemo, useState } from "react";
import { InputPanel, NumberField, Note, Stat, Stats, money, num, ratio } from "./shared";

/** Working capital and the cash conversion cycle (DIO + DSO − DPO). */
export function CashConversionCycle() {
  const [revenue, setRevenue] = useState("1200000");
  const [cogs, setCogs] = useState("800000");
  const [ar, setAr] = useState("150000");
  const [inv, setInv] = useState("120000");
  const [ap, setAp] = useState("90000");
  const [ca, setCa] = useState("330000");
  const [cl, setCl] = useState("180000");
  const [days, setDays] = useState("365");

  const r = useMemo(() => {
    const R = num(revenue);
    const C = num(cogs);
    const D = num(days) || 365;
    if (![R, C].every(Number.isFinite) || R <= 0 || C <= 0) return null;
    const dso = (num(ar) / R) * D;
    const dio = (num(inv) / C) * D;
    const dpo = (num(ap) / C) * D;
    return { dso, dio, dpo, ccc: dio + dso - dpo, wc: num(ca) - num(cl), cr: num(ca) / num(cl) };
  }, [revenue, cogs, ar, inv, ap, ca, cl, days]);

  return (
    <div>
      <InputPanel>
        <NumberField label="Revenue (credit sales)" value={revenue} onChange={setRevenue} suffix="$" />
        <NumberField label="Cost of goods sold" value={cogs} onChange={setCogs} suffix="$" />
        <NumberField label="Average accounts receivable" value={ar} onChange={setAr} suffix="$" />
        <NumberField label="Average inventory" value={inv} onChange={setInv} suffix="$" />
        <NumberField label="Average accounts payable" value={ap} onChange={setAp} suffix="$" />
        <NumberField label="Days in the period" value={days} onChange={setDays} hint="365, or 360 if your course uses it" />
        <NumberField label="Current assets" value={ca} onChange={setCa} suffix="$" />
        <NumberField label="Current liabilities" value={cl} onChange={setCl} suffix="$" />
      </InputPanel>
      {r ? (
        <>
          <Stats>
            <Stat label="Days inventory outstanding" value={`${ratio(r.dio, 1)} days`} />
            <Stat label="Days sales outstanding" value={`${ratio(r.dso, 1)} days`} />
            <Stat label="Days payables outstanding" value={`${ratio(r.dpo, 1)} days`} />
            <Stat label="Cash conversion cycle" value={`${ratio(r.ccc, 1)} days`} />
          </Stats>
          <Stats>
            <Stat label="Working capital" value={Number.isFinite(r.wc) ? `$${money(r.wc)}` : "–"} tone={r.wc < 0 ? "bad" : undefined} />
            <Stat label="Current ratio" value={ratio(r.cr)} />
          </Stats>
          <Note>
            The cash conversion cycle is how long cash is tied up between paying suppliers and collecting from customers: days to sell
            inventory plus days to collect, minus days you take to pay. Shorter is better; negative means suppliers finance your operations.
          </Note>
        </>
      ) : (
        <Note>Enter revenue and cost of goods sold, then the balances.</Note>
      )}
    </div>
  );
}
