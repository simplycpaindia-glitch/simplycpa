"use client";

import { useMemo, useState } from "react";
import { InputPanel, NumberField, Note, ScheduleTable, Stat, Stats, num, ratio } from "./shared";

type Candidate = { name: string; numerator: number; shares: number };

/**
 * Basic and diluted EPS. Options use the treasury stock method; convertibles use the
 * if-converted method. Dilutive securities are added most-dilutive first and any that would
 * raise EPS (antidilutive) are left out, as ASC 260 requires.
 */
export function Eps() {
  const [netIncome, setNetIncome] = useState("1000000");
  const [prefDiv, setPrefDiv] = useState("100000");
  const [shares, setShares] = useState("500000");
  const [options, setOptions] = useState("40000");
  const [exercise, setExercise] = useState("20");
  const [market, setMarket] = useState("25");
  const [convPrefShares, setConvPrefShares] = useState("50000");
  const [bondShares, setBondShares] = useState("60000");
  const [bondInterest, setBondInterest] = useState("120000");
  const [tax, setTax] = useState("21");

  const r = useMemo(() => {
    const NI = num(netIncome);
    const PD = num(prefDiv) || 0;
    const W = num(shares);
    if (![NI, W].every(Number.isFinite) || W <= 0) return null;
    const basic = (NI - PD) / W;
    const cands: Candidate[] = [];
    const o = num(options) || 0;
    const ex = num(exercise);
    const mk = num(market);
    if (o > 0 && Number.isFinite(ex) && Number.isFinite(mk) && mk > ex) {
      cands.push({ name: "Options (treasury stock)", numerator: 0, shares: o - (o * ex) / mk });
    }
    const cps = num(convPrefShares) || 0;
    if (cps > 0) cands.push({ name: "Convertible preferred", numerator: PD, shares: cps });
    const bs = num(bondShares) || 0;
    const bi = num(bondInterest) || 0;
    const t = (num(tax) || 0) / 100;
    if (bs > 0) cands.push({ name: "Convertible bonds", numerator: bi * (1 - t), shares: bs });
    cands.sort((a, b) => a.numerator / a.shares - b.numerator / b.shares);

    let numer = NI - PD;
    let denom = W;
    let eps = basic;
    const rows: string[][] = [["Basic", "", "", ratio(basic)]];
    for (const c of cands) {
      const next = (numer + c.numerator) / (denom + c.shares);
      const used = next < eps;
      if (used) {
        numer += c.numerator;
        denom += c.shares;
        eps = next;
      }
      rows.push([c.name, Math.round(c.shares).toLocaleString("en-US"), ratio(c.numerator / c.shares), used ? ratio(next) : "Antidilutive: excluded"]);
    }
    return { basic, diluted: eps, rows, denom };
  }, [netIncome, prefDiv, shares, options, exercise, market, convPrefShares, bondShares, bondInterest, tax]);

  return (
    <div>
      <InputPanel>
        <NumberField label="Net income" value={netIncome} onChange={setNetIncome} suffix="$" />
        <NumberField label="Preferred dividends" value={prefDiv} onChange={setPrefDiv} suffix="$" hint="On the convertible preferred, if any" />
        <NumberField label="Weighted-average common shares" value={shares} onChange={setShares} />
        <NumberField label="Options and warrants outstanding" value={options} onChange={setOptions} />
        <NumberField label="Exercise price" value={exercise} onChange={setExercise} suffix="$" />
        <NumberField label="Average market price" value={market} onChange={setMarket} suffix="$" />
        <NumberField label="Shares from converting the preferred" value={convPrefShares} onChange={setConvPrefShares} />
        <NumberField label="Shares from converting the bonds" value={bondShares} onChange={setBondShares} />
        <NumberField label="Bond interest expense for the year" value={bondInterest} onChange={setBondInterest} suffix="$" />
        <NumberField label="Tax rate" value={tax} onChange={setTax} suffix="%" />
      </InputPanel>
      {r ? (
        <>
          <Stats>
            <Stat label="Basic EPS" value={`$${ratio(r.basic)}`} />
            <Stat label="Diluted EPS" value={`$${ratio(r.diluted)}`} />
            <Stat label="Diluted shares" value={Math.round(r.denom).toLocaleString("en-US")} />
            <Stat label="Dilution" value={`${((1 - r.diluted / r.basic) * 100).toFixed(1)}%`} />
          </Stats>
          <ScheduleTable head={["Step", "Incremental shares", "Incremental EPS", "EPS after this step"]} rows={r.rows} />
          <Note>
            Securities are added in order of their incremental EPS, lowest first. Any that would increase EPS are antidilutive and excluded.
            Options are dilutive only when the average market price is above the exercise price.
          </Note>
        </>
      ) : (
        <Note>Enter net income and weighted-average shares.</Note>
      )}
    </div>
  );
}
