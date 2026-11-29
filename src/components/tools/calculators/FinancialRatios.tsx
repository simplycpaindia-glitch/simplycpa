"use client";

import { useMemo, useState } from "react";
import { NumberField, Note, ScheduleTable, num, pct, ratio } from "./shared";

type Field = { key: string; label: string; initial: string };

const BALANCE: Field[] = [
  { key: "cash", label: "Cash and equivalents", initial: "40000" },
  { key: "securities", label: "Marketable securities", initial: "10000" },
  { key: "receivables", label: "Accounts receivable", initial: "60000" },
  { key: "inventory", label: "Inventory", initial: "90000" },
  { key: "currentAssets", label: "Total current assets", initial: "210000" },
  { key: "totalAssets", label: "Total assets", initial: "600000" },
  { key: "currentLiabilities", label: "Total current liabilities", initial: "120000" },
  { key: "totalLiabilities", label: "Total liabilities", initial: "320000" },
  { key: "equity", label: "Total shareholders' equity", initial: "280000" },
];

const INCOME: Field[] = [
  { key: "revenue", label: "Revenue (net sales)", initial: "900000" },
  { key: "cogs", label: "Cost of goods sold", initial: "540000" },
  { key: "ebit", label: "Operating income (EBIT)", initial: "110000" },
  { key: "interest", label: "Interest expense", initial: "20000" },
  { key: "netIncome", label: "Net income", initial: "70000" },
];

const initial = Object.fromEntries([...BALANCE, ...INCOME].map((f) => [f.key, f.initial]));

/** Common financial statement ratios from one balance sheet and one income statement (year-end balances). */
export function FinancialRatios() {
  const [v, setV] = useState<Record<string, string>>(initial);
  const set = (k: string) => (x: string) => setV((s) => ({ ...s, [k]: x }));

  const rows = useMemo(() => {
    const g = (k: string) => num(v[k] ?? "");
    const d = (a: number, b: number) => (b === 0 ? NaN : a / b);
    const quick = g("cash") + g("securities") + g("receivables");
    return [
      ["Liquidity", "Current ratio", "Current assets ÷ current liabilities", ratio(d(g("currentAssets"), g("currentLiabilities")))],
      ["Liquidity", "Quick (acid-test) ratio", "(Cash + securities + receivables) ÷ current liabilities", ratio(d(quick, g("currentLiabilities")))],
      ["Liquidity", "Cash ratio", "(Cash + securities) ÷ current liabilities", ratio(d(g("cash") + g("securities"), g("currentLiabilities")))],
      ["Liquidity", "Working capital", "Current assets − current liabilities", `$${(g("currentAssets") - g("currentLiabilities")).toLocaleString("en-US")}`],
      ["Solvency", "Debt-to-equity", "Total liabilities ÷ equity", ratio(d(g("totalLiabilities"), g("equity")))],
      ["Solvency", "Debt ratio", "Total liabilities ÷ total assets", pct(d(g("totalLiabilities"), g("totalAssets")), 1)],
      ["Solvency", "Times interest earned", "EBIT ÷ interest expense", `${ratio(d(g("ebit"), g("interest")))}×`],
      ["Profitability", "Gross margin", "(Revenue − COGS) ÷ revenue", pct(d(g("revenue") - g("cogs"), g("revenue")), 1)],
      ["Profitability", "Operating margin", "EBIT ÷ revenue", pct(d(g("ebit"), g("revenue")), 1)],
      ["Profitability", "Net profit margin", "Net income ÷ revenue", pct(d(g("netIncome"), g("revenue")), 1)],
      ["Profitability", "Return on assets", "Net income ÷ total assets", pct(d(g("netIncome"), g("totalAssets")), 1)],
      ["Profitability", "Return on equity", "Net income ÷ equity", pct(d(g("netIncome"), g("equity")), 1)],
      ["Activity", "Asset turnover", "Revenue ÷ total assets", ratio(d(g("revenue"), g("totalAssets")))],
      ["Activity", "Receivables turnover", "Revenue ÷ receivables", ratio(d(g("revenue"), g("receivables")))],
      ["Activity", "Days sales outstanding", "365 ÷ receivables turnover", `${ratio(d(365 * g("receivables"), g("revenue")), 1)} days`],
      ["Activity", "Inventory turnover", "COGS ÷ inventory", ratio(d(g("cogs"), g("inventory")))],
      ["Activity", "Days in inventory", "365 ÷ inventory turnover", `${ratio(d(365 * g("inventory"), g("cogs")), 1)} days`],
    ];
  }, [v]);

  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-2">
        <fieldset className="grid gap-3 rounded-xl border border-gold-400/60 bg-gold-500/5 p-5 sm:grid-cols-2">
          <legend className="px-1 text-sm font-semibold text-ink-950">Balance sheet ($)</legend>
          {BALANCE.map((f) => (
            <NumberField key={f.key} label={f.label} value={v[f.key]} onChange={set(f.key)} />
          ))}
        </fieldset>
        <fieldset className="grid content-start gap-3 rounded-xl border border-gold-400/60 bg-gold-500/5 p-5 sm:grid-cols-2">
          <legend className="px-1 text-sm font-semibold text-ink-950">Income statement ($)</legend>
          {INCOME.map((f) => (
            <NumberField key={f.key} label={f.label} value={v[f.key]} onChange={set(f.key)} />
          ))}
        </fieldset>
      </div>
      <ScheduleTable head={["Group", "Ratio", "Formula", "Result"]} rows={rows} />
      <Note>
        Uses year-end balances. Exam questions and analysts often use the average of opening and closing balances for turnover and return
        ratios; if you have both, enter the average. Some texts use 360 days instead of 365.
      </Note>
    </div>
  );
}
