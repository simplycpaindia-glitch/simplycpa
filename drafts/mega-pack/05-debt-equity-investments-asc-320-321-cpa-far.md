---
title: "Debt & Equity Investments (ASC 320 & 321) Explained"
meta_description: "Understand Trading, AFS, and HTM debt securities under ASC 320 plus equity securities under ASC 321 with valuation tables, OCI rules, and CPA FAR traps."
url: /blog/debt-equity-investments-asc-320-321-cpa-far
slug: debt-equity-investments-asc-320-321-cpa-far
target_query: "trading afs htm debt securities us gaap"
last_reviewed: 2026-12-21
canonical: https://www.simplycpa.in/blog/debt-equity-investments-asc-320-321-cpa-far
redirects_from: []
draft_type: new
status: draft (not published)
---
# Debt & Equity Investments (ASC 320 & 321) Explained

**Short answer:** Under US GAAP, **debt securities (ASC 320)** fall into three categories — **Trading** (fair value through net income), **Available-for-Sale (AFS)** (fair value through Other Comprehensive Income, OCI), and **Held-to-Maturity (HTM)** (amortized cost). **Equity securities without significant influence (ASC 321)** are measured at **fair value through net income (FVTPL)** — there is no "Available-for-Sale" OCI category for equity investments under US GAAP.

For Indian CAs trained on Ind AS 109 (IFRS 9), that last sentence is a huge FAR exam trap: Ind AS 109 lets entities irrevocably elect FVOCI for equity investments, whereas US GAAP under ASC 321 does **not** allow OCI treatment for unrealized gains/losses on equity securities.

**On this page**

1. Master summary table: ASC 320 (Debt) & ASC 321 (Equity)
2. Debt securities: Trading, AFS, and HTM rules
3. Equity securities without significant influence (ASC 321)
4. Transfers between debt categories
5. Credit losses (CECL) on AFS vs HTM debt securities
6. Worked CPA FAR example & exam traps

## 1. Master Summary Table (ASC 320 & ASC 321)

| Security Type & Classification | Balance Sheet Measurement | Unrealized Holding Gains / Losses | Realized Gains / Losses & Interest / Dividends |
|---|---|---|---|
| **Debt — Trading** | Fair Value | **Net Income** | Net Income |
| **Debt — Available-for-Sale (AFS)** | Fair Value | **OCI** (Accumulated OCI) | Net Income (reclassify AOCI on sale) |
| **Debt — Held-to-Maturity (HTM)** | Amortized Cost | Ignored (not recognized) | Net Income (interest via effective interest method) |
| **Equity — < 20% (Readily Determinable FV)** | Fair Value | **Net Income** | Net Income |
| **Equity — < 20% (No Readily Determinable FV)** | Measurement Alternative: Cost − Impairment ± Observable Price Changes | **Net Income** (on observable price change or impairment) | Net Income |

## 2. Debt Securities Under ASC 320

### Held-to-Maturity (HTM)
Only **debt securities** can be HTM (equity securities have no maturity date). Classification requires both **positive intent** and **ability** to hold the bonds to maturity. HTM securities are carried at **amortized cost** (face value plus unamortized premium or minus unamortized discount). Temporary fair value swings are ignored.

### Trading Securities
Debt securities bought and held principally for selling in the near term. Measured at **fair value** at each balance sheet date, with unrealized holding gains and losses flowing directly into **Net Income**. Cash flows from buying and selling trading securities are classified based on the nature and purpose for which the securities were acquired (typically **operating**, though ASU 2016-15 clarified it follows nature/purpose rather than a rigid default).

### Available-for-Sale (AFS)
The default residual category for debt securities that are neither trading nor HTM. Measured at **fair value**, with unrealized holding gains and losses reported in **Other Comprehensive Income (OCI)** (net of tax) and accumulated in **AOCI** inside stockholders' equity. When an AFS bond is sold, the cumulative unrealized gain or loss sitting in AOCI is **reclassified out of OCI into Net Income** (a reclassification adjustment).

## 3. Equity Securities Under ASC 321

For equity investments representing less than 20% voting ownership (no significant influence and no control), ASC 321 requires:
- **Readily determinable fair value:** Carry at fair value with all unrealized gains and losses reported in **Net Income**.
- **Measurement alternative (no readily determinable fair value, e.g., private company shares):** Carry at **cost minus impairment**, adjusted upward or downward for **observable price changes** in orderly transactions for an identical or similar investment of the same issuer (through Net Income).

For investments with 20%–50% ownership, switch to [Equity Method Accounting (ASC 323)](/blog/equity-method-accounting-asc-323-cpa-far).

## 4. Transfers Between Debt Categories

Whenever a debt security is transferred between Trading, AFS, and HTM, it is transferred at **fair value on the transfer date**:

| Transfer | Accounting Treatment of Unrealized Gain/Loss at Transfer Date |
|---|---|
| **From Trading** to AFS or HTM | Already recognized in Net Income; **do not reverse**. |
| **To Trading** from AFS or HTM | Recognize unrealized gain/loss in **Net Income immediately**. |
| **HTM → AFS** | Recognize unrealized gain/loss in **OCI**. |
| **AFS → HTM** | Leave existing unrealized gain/loss in **AOCI** and amortize it over the remaining life of the bond (offsetting the amortization of the new premium/discount). |

## 5. Credit Losses: HTM vs AFS (ASC 326 / CECL)

Under ASC 326, impairment works differently for HTM and AFS debt securities:
- **HTM:** Apply the **CECL (Current Expected Credit Losses)** lifetime allowance model, reducing the carrying amount via an Allowance for Credit Losses through Net Income.
- **AFS:** Do **not** use the general CECL lifetime model. Instead, evaluate each impaired security individually when Fair Value < Amortized Cost:
  - If the entity **intends to sell** or it is **more likely than not** it will be required to sell before recovery, write down amortized cost directly to fair value through Net Income.
  - Otherwise, split the decline: the **credit loss portion** (PV of expected cash flows below amortized cost, capped at amortized cost minus fair value) goes through an **Allowance for Credit Losses** in Net Income, and the **non-credit portion** stays in **OCI**.

See [CECL Credit Losses (ASC 326) Explained](/blog/cecl-credit-losses-asc-326-explained) for the full impairment walkthrough.

## 6. Worked CPA FAR Example

**Facts:** On 1 January 2026, Meridian Corp. buys corporate bonds (classified as **AFS**) at par for **$100,000**. On 31 December 2026, fair value rises to **$106,000** (no credit loss). On 15 February 2027, Meridian sells the bonds for **$108,000**. Ignore income taxes.

- **31 Dec 2026 (Year-End Fair Value Adjustment):**
  - Debit Fair Value Adjustment (AFS) **$6,000** / Credit Unrealized Holding Gain — OCI **$6,000**.
  - Income statement impact in 2026 = **$0** (OCI = +$6,000).
- **15 Feb 2027 (Sale & Reclassification):**
  - Cash received = **$108,000** vs original amortized cost = **$100,000** → **Realized Gain in Net Income = $8,000**.
  - Clear the **$6,000** sitting in AOCI via a **reclassification adjustment** (Debit OCI $6,000 / Credit Fair Value Adjustment $6,000).
  - Net impact on 2027 Comprehensive Income = +$8,000 (Net Income) − $6,000 (OCI reclassification) = **+$2,000** (the incremental gain earned in 2027).

**Exam Trap to Remember:** On **AFS debt**, interest income is still calculated on **amortized cost** using the effective interest method — never on fair value! Pair this with [Bonds Payable & Effective Interest Method](/blog/bonds-payable-effective-interest-method) and [Fair Value Hierarchy (Level 1, 2, 3)](/blog/fair-value-hierarchy-level-1-2-3).

## Frequently asked questions

### Can equity securities be classified as Available-for-Sale (OCI) under US GAAP?

No. Under ASC 321, equity securities without significant influence or control are measured at fair value with unrealized gains and losses recognized in net income. Only debt securities under ASC 320 can be classified as Available-for-Sale with unrealized gains and losses in OCI.

### What happens to AOCI when an Available-for-Sale debt security is sold?

The cumulative unrealized holding gain or loss previously recorded in Accumulated Other Comprehensive Income (AOCI) is reclassified out of OCI and recognized in net income as part of the realized gain or loss on sale.

### How is interest income calculated on an Available-for-Sale debt security?

Interest income on an AFS debt security is always calculated using the effective interest method based on its amortized cost, not its fair value.

### How does impairment differ between HTM and AFS debt securities under ASC 326?

HTM debt securities use the lifetime CECL expected credit loss allowance model. AFS debt securities are evaluated individually when fair value is below amortized cost, with only the credit-related loss recognized in net income (via an allowance capped at the fair value decline) and non-credit declines remaining in OCI.

## Sources

- [FASB — ASC 320 Investments—Debt Securities & ASC 321 Investments—Equity Securities](https://asc.fasb.org/)
- [PwC Viewpoint — Loans and Investments Guide](https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/loans_and_investment/loans_and_investment_US/chapter_1_overview/11_overview.html)
- [AICPA — Uniform CPA Examination Blueprints (FAR)](https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam)

## FAQPage JSON-LD

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can equity securities be classified as Available-for-Sale (OCI) under US GAAP?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Under ASC 321, equity securities without significant influence or control are measured at fair value with unrealized gains and losses recognized in net income. Only debt securities under ASC 320 can be classified as Available-for-Sale with unrealized gains and losses in OCI."
      }
    },
    {
      "@type": "Question",
      "name": "What happens to AOCI when an Available-for-Sale debt security is sold?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The cumulative unrealized holding gain or loss previously recorded in Accumulated Other Comprehensive Income (AOCI) is reclassified out of OCI and recognized in net income as part of the realized gain or loss on sale."
      }
    },
    {
      "@type": "Question",
      "name": "How is interest income calculated on an Available-for-Sale debt security?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Interest income on an AFS debt security is always calculated using the effective interest method based on its amortized cost, not its fair value."
      }
    },
    {
      "@type": "Question",
      "name": "How does impairment differ between HTM and AFS debt securities under ASC 326?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "HTM debt securities use the lifetime CECL expected credit loss allowance model. AFS debt securities are evaluated individually when fair value is below amortized cost, with only the credit-related loss recognized in net income (via an allowance capped at the fair value decline) and non-credit declines remaining in OCI."
      }
    }
  ]
}
</script>
```
