---
title: "Troubled Debt Restructuring & Extinguishment (FAR)"
meta_description: "Master troubled debt restructuring (ASC 470-60) and debt extinguishment (ASC 470-50) for CPA FAR: asset transfers, term modifications, and gain calculations."
url: /blog/troubled-debt-restructuring-extinguishment-asc-470
slug: troubled-debt-restructuring-extinguishment-asc-470
target_query: "troubled debt restructuring asc 470 60"
last_reviewed: 2026-12-21
canonical: https://www.simplycpa.in/blog/troubled-debt-restructuring-extinguishment-asc-470
redirects_from: []
draft_type: new
status: draft (not published)
---
# Troubled Debt Restructuring & Extinguishment (FAR)

**Short answer:** Under **ASC 470-60**, a **Troubled Debt Restructuring (TDR)** occurs when a creditor grants a concession to a financially distressed debtor that it would not otherwise consider. For a **debtor**, the accounting depends on how the debt is settled:
- **Transfer of assets or equity:** Record a **restructuring gain** (carrying amount of debt minus fair value of asset/equity transferred) AND, for noncash assets, a separate **ordinary gain or loss on disposal** (fair value minus carrying amount of the asset).
- **Modification of terms:** Compare the debt's **carrying amount** to the **total undiscounted future cash payments** under the new terms. If undiscounted future payments are **less** than carrying amount, write the debt down to that undiscounted total and record a gain (with **0% future interest expense**!). If undiscounted future payments **exceed** carrying amount, record **no gain** and amortize using a new lower effective interest rate.

**On this page**

1. Troubled Debt Restructuring (TDR) vs Early Extinguishment of Debt
2. Debtor accounting: full settlement via asset or equity transfer
3. Debtor accounting: modification of terms (worked example)
4. Early extinguishment of debt (ASC 470-50)
5. Four classic CPA FAR exam traps

## 1. TDR vs Early Extinguishment of Debt

Do not confuse **ASC 470-60 (TDR)** with **ASC 470-50 (Early Extinguishment / Non-Troubled Modification)**:
- **TDR (ASC 470-60):** Debtor is experiencing financial difficulty **and** creditor grants a concession (reducing principal, cutting interest rate below market, extending maturity without market compensation, or accepting assets worth less than the debt).
- **Early Extinguishment (ASC 470-50):** Routine retirement of bonds/notes before maturity (e.g., calling bonds or repurchasing them on the open market). No financial distress is required.

## 2. Debtor Settlement via Asset or Equity Transfer

### A. Transfer of Noncash Assets (e.g., Land or Equipment)
Split the entry into **two distinct gains/losses**:
1. **Gain/Loss on Disposal of Asset** = Fair Value of Asset − Carrying Amount of Asset.
2. **Gain on Restructuring of Debt** = Carrying Amount of Debt (principal + accrued interest) − Fair Value of Asset.

**Worked Example:** Struggling Corp. owes Bank **$500,000** principal plus **$40,000** accrued interest (total carrying amount = **$540,000**). Bank agrees to accept a parcel of land with a **fair value of $420,000** and a **carrying amount (cost) of $350,000** in full settlement.
- Gain on disposal of land = $420,000 − $350,000 = **$70,000**
- Gain on debt restructuring = $540,000 − $420,000 = **$120,000**

| Account | Debit ($) | Credit ($) |
|---|---:|---:|
| Note Payable | 500,000 | |
| Accrued Interest Payable | 40,000 | |
| Land | | 350,000 |
| Gain on Disposal of Land | | 70,000 |
| Gain on Debt Restructuring | | 120,000 |

### B. Grant of Equity Interest
If the debtor issues its own common stock to settle the debt, there is **no disposal gain/loss** — only a single **Gain on Debt Restructuring** equal to Carrying Amount of Debt minus Fair Value of Shares Issued (credit Common Stock at par and APIC for the excess of fair value over par).

## 3. Debtor Accounting: Modification of Terms

When the debt stays alive under modified terms (reduced principal, lowered interest rate, extended maturity), compare:
- **A = Carrying Amount of Old Debt** (principal + unpaid accrued interest)
- **B = Total Undiscounted Future Cash Flows** (new principal + all future interest payments)

| Comparison | Gain on Restructuring? | New Carrying Amount of Debt | Future Interest Expense |
|---|---|---|---|
| **B < A** (Undiscounted cash flows < Carrying amount) | **Yes**: Gain = A − B | Reduced to **B** (total undiscounted cash flows) | **$0 every year**! Every future cash payment reduces the liability principal. |
| **B ≥ A** (Undiscounted cash flows ≥ Carrying amount) | **No ($0 gain)** | Stays at **A** (unchanged) | Compute a **new lower effective interest rate** equating PV of new cash flows to **A**. |

**Worked Example (Case B < A):** Debtor owes **$1,000,000** principal plus **$100,000** accrued interest (Carrying Amount **A = $1,100,000**). Creditor modifies the note to **$800,000** principal due in 3 years at **5%** annual interest ($40,000/year).
- Total undiscounted future cash flows **B** = $800,000 + ($40,000 × 3) = **$920,000**.
- Since **B ($920,000) < A ($1,100,000)**:
  - **Restructuring Gain** = $1,100,000 − $920,000 = **$180,000**.
  - Write the liability down to **$920,000**.
  - Each year for the next 3 years when Debtor pays $40,000 cash: Debit Note Payable **$40,000**, Credit Cash **$40,000** — **zero interest expense**!

## 4. Early Extinguishment of Debt (ASC 470-50)

When a company retires bonds or notes early (not a TDR), compute the gain or loss cleanly:

> **Gain (Loss) on Extinguishment** = Carrying Amount of Debt Retired − Reacquisition Price

Remember what goes into **Carrying Amount of Debt**:
- Face value of bonds retired
- **+** Unamortized bond premium (or **−** unamortized bond discount)
- **−** Unamortized **debt issuance costs** (presented as a direct deduction from the debt carrying amount under ASC 835-30!)

**Worked Example:** Beta Inc. calls **$1,000,000** face value bonds at **103** (reacquisition price = **$1,030,000**). At the call date, unamortized bond discount is **$20,000** and unamortized debt issuance costs are **$10,000**.
- Carrying amount = $1,000,000 − $20,000 − $10,000 = **$970,000**.
- Reacquisition price = **$1,030,000**.
- **Loss on Debt Extinguishment** = $970,000 − $1,030,000 = **($60,000)** (reported in **Income from Continuing Operations** — never "extraordinary", as US GAAP eliminated extraordinary items under ASU 2015-01).

## 5. Four Classic CPA FAR Exam Traps

1. **Undiscounted cash flows for TDR debtor:** Candidates constantly try to discount the new cash flows in a debtor TDR modification. Under ASC 470-60, the debtor compares carrying amount to **undiscounted** total future cash flows!
2. **Never forget unamortized debt issuance costs:** Forgetting to deduct unamortized bond issue costs from carrying amount is the most common mistake in early extinguishment MCQs.
3. **10% substantial modification rule (non-TDR):** For a **non-troubled** debt refinancing with the same lender (ASC 470-50), if the PV of new cash flows differs by **≥ 10%** from the PV of remaining old cash flows (discounted at the old effective rate), treat it as an **extinguishment** (recognize gain/loss). If < 10%, treat it as a **modification** (no gain/loss; adjust effective rate prospectively).
4. **Income statement classification:** Both TDR restructuring gains and early extinguishment gains/losses are reported in **Income from Continuing Operations**.

Pair this with [Bonds Payable & Effective Interest Method](/blog/bonds-payable-effective-interest-method) and use our [Bond Amortization Calculator](/tools/bond-amortization-calculator).

## Frequently asked questions

### How does a debtor test for a gain in a troubled debt restructuring modification of terms?

Under ASC 470-60, the debtor compares the carrying amount of the existing debt (principal plus accrued interest) to the total undiscounted future cash payments under the modified terms. A gain is recognized only if total undiscounted future payments are less than the carrying amount.

### Why is future interest expense zero when a debtor recognizes a TDR modification gain?

Because the debt is written down to the exact sum of all undiscounted future principal and interest payments, every subsequent cash payment simply reduces the carrying amount of the liability, leaving zero interest expense over the remaining term.

### How do unamortized debt issuance costs affect early debt extinguishment gain or loss?

Under ASC 835-30, unamortized debt issuance costs are deducted from the carrying amount of the debt, reducing carrying value just like an unamortized discount and therefore reducing a gain or increasing a loss upon extinguishment.

### Are gains or losses from troubled debt restructuring or early extinguishment reported as extraordinary items?

No. US GAAP eliminated the concept of extraordinary items. Both troubled debt restructuring gains and early debt extinguishment gains or losses are reported in Income from Continuing Operations.

## Sources

- [FASB — ASC 470-60 Troubled Debt Restructurings by Debtors & ASC 470-50 Modifications and Extinguishments](https://asc.fasb.org/)
- [PwC Viewpoint — Financing Transactions Guide (Chapter 3: Debt Modifications and Extinguishments)](https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/financing_transactio/financing_transactio_US/chapter_3_debt_modif/31_overview.html)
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
      "name": "How does a debtor test for a gain in a troubled debt restructuring modification of terms?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Under ASC 470-60, the debtor compares the carrying amount of the existing debt (principal plus accrued interest) to the total undiscounted future cash payments under the modified terms. A gain is recognized only if total undiscounted future payments are less than the carrying amount."
      }
    },
    {
      "@type": "Question",
      "name": "Why is future interest expense zero when a debtor recognizes a TDR modification gain?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Because the debt is written down to the exact sum of all undiscounted future principal and interest payments, every subsequent cash payment simply reduces the carrying amount of the liability, leaving zero interest expense over the remaining term."
      }
    },
    {
      "@type": "Question",
      "name": "How do unamortized debt issuance costs affect early debt extinguishment gain or loss?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Under ASC 835-30, unamortized debt issuance costs are deducted from the carrying amount of the debt, reducing carrying value just like an unamortized discount and therefore reducing a gain or increasing a loss upon extinguishment."
      }
    },
    {
      "@type": "Question",
      "name": "Are gains or losses from troubled debt restructuring or early extinguishment reported as extraordinary items?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. US GAAP eliminated the concept of extraordinary items. Both troubled debt restructuring gains and early debt extinguishment gains or losses are reported in Income from Continuing Operations."
      }
    }
  ]
}
</script>
```
