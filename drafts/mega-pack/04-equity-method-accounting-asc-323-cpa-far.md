---
title: "Equity Method Accounting (ASC 323) for CPA FAR"
meta_description: "Learn equity method accounting under ASC 323 for CPA FAR: significant influence, basis differential amortization, dividends, and intercompany profit rules."
url: /blog/equity-method-accounting-asc-323-cpa-far
slug: equity-method-accounting-asc-323-cpa-far
target_query: "equity method accounting asc 323"
last_reviewed: 2026-12-21
canonical: https://www.simplycpa.in/blog/equity-method-accounting-asc-323-cpa-far
redirects_from: []
draft_type: new
status: draft (not published)
---
# Equity Method Accounting (ASC 323) for CPA FAR

**Short answer:** Under **ASC 323**, an investor uses the **equity method** when it exercises **significant influence** over an investee — presumptively **20% to 50%** of voting common stock. Record the investment initially at cost, **increase** it for your share of the investee's net income, **decrease** it for dividends received (a return of capital, not dividend income), and **amortize** any excess of purchase price over book value attributable to depreciable/amortizable net assets.

Equity method accounting is one of the highest-yield topics on CPA FAR because it sits right between fair value securities ([ASC 320 & 321](/blog/debt-equity-investments-asc-320-321-cpa-far)) and full consolidation ([ASC 805](/blog/business-combinations-asc-805-consolidation-basics)).

**On this page**

1. When to apply the equity method (significant influence)
2. Core equity method journal entries (the BASE formula)
3. Purchase price above book value: basis differentials & goodwill
4. Intercompany profit eliminations (upstream & downstream)
5. Step-by-step worked CPA FAR example
6. Losses exceeding basis, fair value option & exam traps

## 1. When to Apply the Equity Method (ASC 323-10-15)

Ownership of **20% to 50%** of voting stock creates a **rebuttable presumption** of significant influence. However, qualitative factors can override the percentage:
- **Board representation** or participation in policy-making processes.
- **Material intercompany transactions** or interchange of managerial personnel.
- **Technological dependency** or extent of ownership in relation to other shareholders' concentration.

Conversely, owning 25% does **not** trigger the equity method if the investee is in bankruptcy, operates under strict foreign restrictions, or a single majority owner blocks the investor from board representation and financial data.

## 2. Core Equity Method Mechanics

Think of the **Investment in Investee** asset account using a clean roll-forward:

| Event | Impact on Investment Account | Impact on Investor's Income Statement |
|---|---|---|
| Initial purchase | + Cost (includes acquisition costs!) | None |
| Share of investee net income | + (% × Investee NI) | + Equity in Earnings of Investee |
| Share of investee net loss | − (% × Investee Loss) | − Equity in Loss of Investee |
| Dividends received | **−** (% × Cash Dividends) | **None** (reduces investment balance) |
| Amortization of FV > BV differential | − (% × Excess ÷ Useful Life) | − Equity in Earnings of Investee |
| Share of investee OCI | +/− (% × Investee OCI) | Investor OCI (not Net Income) |

Notice an important contrast with ASC 805 consolidations: under the equity method, **direct acquisition costs** (such as legal or brokerage fees) are **capitalized** into the investment cost rather than expensed.

## 3. Purchase Price vs Book Value: Basis Differentials

When an investor pays **more** than its proportionate share of the investee's book value of net assets, allocate the excess in two layers:
1. **Identifiable assets with FV > BV** (e.g., equipment, inventory, patents): **Amortize** your share of the excess over each asset's remaining useful life (or expense when inventory is sold). This **reduces** both Equity in Earnings and the Investment account.
2. **Remaining excess = Equity-method goodwill:** Goodwill is **not amortized** and is **not** tested separately under ASC 350; instead, the entire equity-method investment is tested for **other-than-temporary impairment (OTTI)** as a single unit.

Land is never depreciated, so any excess allocated to land is not amortized.

## 4. Intercompany Profit Eliminations

If the investor sells inventory to the investee (**downstream**) or the investee sells inventory to the investor (**upstream**), any **unrealized gross profit** sitting in ending inventory at year-end must be eliminated **to the extent of the investor's ownership percentage**:

> Deferred Profit Adjustment = Ending Intercompany Inventory × Gross Profit % × Investor Ownership %

- **Year of sale:** Debit Equity in Earnings, Credit Investment in Investee (reduces income).
- **Next year (when inventory is sold to outsiders):** Reverse it — Debit Investment in Investee, Credit Equity in Earnings.

*(Unlike full consolidation, you do **not** eliminate sales and COGS line-by-line; everything flows through the single Equity in Earnings line.)*

## 5. Worked CPA FAR Example

**Facts:** On 1 January 2026, Orion Corp. buys **30%** of Vega Inc.'s voting common stock for **$450,000** cash. On that date, Vega's book value of net assets is **$1,200,000**. Vega's equipment has a fair value **$100,000** higher than book value and a **5-year** remaining life. Any remaining excess is goodwill. During 2026, Vega reports net income of **$200,000** and pays cash dividends of **$50,000**.

**Step 1 — Allocate the purchase price differential:**
- Purchase price: **$450,000**
- Share of book value (30% × $1,200,000): **($360,000)**
- Total excess paid: **$90,000**
- Excess attributable to equipment (30% × $100,000): **$30,000** → Amortize over 5 years = **$6,000/year**
- Remaining excess = Goodwill: $90,000 − $30,000 = **$60,000** (not amortized)

**Step 2 — 2026 Equity in Earnings:**
- Share of net income (30% × $200,000): **$60,000**
- Less: Equipment differential amortization: **($6,000)**
- **Net Equity in Earnings (2026) = $54,000**

**Step 3 — Ending Investment Balance (31 Dec 2026):**
- Beginning cost: $450,000
- Add: Equity in Earnings: +$54,000
- Less: Dividends received (30% × $50,000): ($15,000)
- **Ending Investment in Vega = $489,000**

## 6. Losses Exceeding Basis, Fair Value Option & Exam Traps

1. **Zero-floor rule for losses:** Stop recording equity-method losses once the Investment account (plus any advances or loans to the investee) hits **$0** — unless the investor has guaranteed obligations or committed to provide further financial support. Keep tracking suspended losses off-book and resume recognizing income only after future earnings absorb all suspended losses.
2. **Preferred stock never uses the equity method:** Significant influence applies strictly to **voting common stock** (or in-substance common stock). Even owning 40% of non-voting preferred stock does not trigger ASC 323.
3. **Fair Value Option (ASC 825):** An investor may irrevocably elect the **Fair Value Option** at initial recognition for an equity-method investment, measuring it at fair value through net income each period instead of applying ASC 323.
4. **Mid-year acquisition:** Prorate the investee's net income and basis differential amortization for the months owned (e.g., bought 1 July → 6/12 of annual amortization).
5. **Transitioning from Fair Value (<20%) to Equity Method (≥20%):** Under US GAAP (ASU 2016-07), there is **no retrospective restatement**! Simply add the cost of the new shares to the carrying amount of the previously held interest and begin applying the equity method prospectively.

Next, compare this with [Debt & Equity Investments (ASC 320 & 321)](/blog/debt-equity-investments-asc-320-321-cpa-far) and [Business Combinations (ASC 805) & Consolidation Basics](/blog/business-combinations-asc-805-consolidation-basics).

## Frequently asked questions

### How are cash dividends recorded under the equity method in US GAAP?

Cash dividends received from an equity-method investee are not recorded as dividend income. Instead, they are treated as a return of investment: debit Cash and credit Investment in Investee.

### Is goodwill amortized under the equity method (ASC 323)?

No. Equity-method goodwill is neither amortized nor tested separately under ASC 350. Instead, the entire equity-method investment carrying amount is evaluated as a single unit for other-than-temporary impairment.

### What happens when an investor's share of losses reduces an equity-method investment to zero?

The investor stops recognizing further losses once the investment balance (and any loans or advances to the investee) reaches zero, unless the investor has guaranteed the investee's obligations or committed to provide additional funding.

### Do you restate prior periods when increasing ownership from 10% to 25% under US GAAP?

No. Under ASC 323 (as amended by ASU 2016-07), stepping up to significant influence is accounted for prospectively: add the cost of the additional shares to the existing carrying amount and apply the equity method going forward.

## Sources

- [FASB — ASC 323 Investments—Equity Method and Joint Ventures](https://asc.fasb.org/)
- [PwC Viewpoint — Equity Method of Accounting Guide](https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/equity_method_of_acc/equity_method_of_acc_US/chapter_1_overview/1_1_overview.html)
- [KPMG FRV — Handbook: Equity Method of Accounting](https://kpmg.com/us/en/frv/reference-library/2024/handbook-equity-method-of-accounting.html)

## FAQPage JSON-LD

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How are cash dividends recorded under the equity method in US GAAP?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Cash dividends received from an equity-method investee are not recorded as dividend income. Instead, they are treated as a return of investment: debit Cash and credit Investment in Investee."
      }
    },
    {
      "@type": "Question",
      "name": "Is goodwill amortized under the equity method (ASC 323)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Equity-method goodwill is neither amortized nor tested separately under ASC 350. Instead, the entire equity-method investment carrying amount is evaluated as a single unit for other-than-temporary impairment."
      }
    },
    {
      "@type": "Question",
      "name": "What happens when an investor's share of losses reduces an equity-method investment to zero?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The investor stops recognizing further losses once the investment balance (and any loans or advances to the investee) reaches zero, unless the investor has guaranteed the investee's obligations or committed to provide additional funding."
      }
    },
    {
      "@type": "Question",
      "name": "Do you restate prior periods when increasing ownership from 10% to 25% under US GAAP?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Under ASC 323 (as amended by ASU 2016-07), stepping up to significant influence is accounted for prospectively: add the cost of the additional shares to the existing carrying amount and apply the equity method going forward."
      }
    }
  ]
}
</script>
```
