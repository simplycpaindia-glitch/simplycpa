---
title: "Treasury Stock: Cost vs Par Value Method (FAR)"
meta_description: "Master treasury stock journal entries for CPA FAR under the cost method vs par value method, including reissuance below cost, retirement, and APIC rules."
url: /blog/treasury-stock-cost-vs-par-value-method
slug: treasury-stock-cost-vs-par-value-method
target_query: "treasury stock cost method vs par value method"
last_reviewed: 2026-12-21
canonical: https://www.simplycpa.in/blog/treasury-stock-cost-vs-par-value-method
redirects_from: []
draft_type: new
status: draft (not published)
---
# Treasury Stock: Cost vs Par Value Method (FAR)

**Short answer:** **Treasury stock** is a company's own shares repurchased and held in treasury; it is a **contra-equity account** (normal **debit** balance), never an asset. Crucially, **no gain or loss is ever recorded on the income statement** from buying, reissuing, or retiring treasury stock — all differences flow through **APIC–Treasury Stock** and, if that balance runs out, **Retained Earnings**.

CPA FAR loves testing the two acceptable US GAAP methods under **ASC 505-30**: the **Cost Method** (most common) and the **Par Value Method**. Here is how both work side by side with clean journal entries.

**On this page**

1. Golden rules of treasury stock under ASC 505-30
2. Cost method: purchase and reissuance (worked example)
3. Par value method: purchase and reissuance (worked example)
4. Cost method vs Par value method comparison table
5. Retirement of treasury stock & FAR exam traps

## 1. Golden Rules of Treasury Stock

Before memorizing entries, lock in four unbreakable US GAAP rules:
1. **Contra-equity, not an asset:** Treasury stock reduces total stockholders' equity.
2. **Zero income statement impact:** You can **never** credit a gain or debit a loss on treasury stock transactions.
3. **Retained Earnings can only go down, never up:** Excess "credits" go to **APIC–Treasury Stock**. Excess "debits" reduce APIC–Treasury Stock first (down to $0), and any remaining debit reduces **Retained Earnings**.
4. **Effect on shares:** Treasury shares remain **issued**, but they are **no longer outstanding** (so they receive no dividends, carry no voting rights, and reduce the denominator in [Basic vs Diluted EPS](/blog/basic-vs-diluted-eps)).

## 2. Cost Method (Worked Example)

Under the **cost method**, record Treasury Stock at the **full repurchase price** paid — completely ignoring par value and original issue price.

**Facts:** Zenith Corp. originally issued 10,000 shares of **$1 par** common stock at **$12 per share** (Common Stock = $10,000; APIC–Common Stock = $110,000).
- **Transaction A (Repurchase):** Zenith buys back **1,000 shares** at **$15 per share** ($15,000 cash).
- **Transaction B (Reissue above cost):** Zenith reissues **400 shares** at **$18 per share** ($7,200 cash).
- **Transaction C (Reissue below cost):** Zenith reissues **500 shares** at **$11 per share** ($5,500 cash).

**Journal Entries (Cost Method):**

| Event | Account | Debit ($) | Credit ($) |
|---|---|---:|---:|
| **A. Buy 1,000 @ $15** | Treasury Stock (1,000 × $15) | 15,000 | |
| | Cash | | 15,000 |
| **B. Reissue 400 @ $18** | Cash (400 × $18) | 7,200 | |
| | Treasury Stock (400 × $15 cost) | | 6,000 |
| | APIC–Treasury Stock | | 1,200 |
| **C. Reissue 500 @ $11** | Cash (500 × $11) | 5,500 | |
| | APIC–Treasury Stock (wipe out existing balance) | 1,200 | |
| | **Retained Earnings** (plug) | 800 | |
| | Treasury Stock (500 × $15 cost) | | 7,500 |

Look closely at Transaction C: the shortfall is 500 × ($15 − $11) = **$2,000**. You absorb the first **$1,200** against the existing APIC–Treasury Stock balance from Transaction B, and charge the remaining **$800** to **Retained Earnings**.

## 3. Par Value Method (Worked Example)

Under the **par value method**, the repurchase is treated almost like a constructive retirement: debit Treasury Stock at **par value**, remove the **pro-rata original APIC–Common Stock**, and put any difference into APIC–Treasury Stock (credit) or Retained Earnings (debit).

Using the **exact same facts** (original issue: $1 par, $11 original APIC per share = $12 original issue price):

**Transaction A — Buy 1,000 shares @ $15 ($3 above original $12 issue price):**

| Account | Debit ($) | Credit ($) |
|---|---:|---:|
| Treasury Stock (1,000 × $1 par) | 1,000 | |
| APIC–Common Stock (1,000 × $11 original APIC) | 11,000 | |
| **Retained Earnings** (1,000 × $3 excess over $12) | 3,000 | |
| Cash | | 15,000 |

*(Note: if Zenith had repurchased the shares at **$10** — $2 below the $12 original issue price — it would credit **APIC–Treasury Stock $2,000** instead of debiting Retained Earnings!)*

**Transaction B — Reissue 400 shares @ $18:**
Reissuance under the par value method looks just like a brand-new stock issuance:

| Account | Debit ($) | Credit ($) |
|---|---:|---:|
| Cash (400 × $18) | 7,200 | |
| Treasury Stock (400 × $1 par) | | 400 |
| APIC–Common Stock (plug) | | 6,800 |

## 4. Cost Method vs Par Value Method Side by Side

| Feature | Cost Method | Par Value Method |
|---|---|---|
| **Debit to Treasury Stock on purchase** | Full purchase price paid | Par value only |
| **Effect on APIC–Common Stock on purchase** | None | Reduced pro-rata for original APIC |
| **When is Retained Earnings hit?** | On reissuance below cost (after APIC–T/S = $0) or retirement | Immediately on purchase if buyback price > original issue price (and APIC–T/S = $0) |
| **Total Stockholders' Equity** | **Identical** under both methods! | **Identical** under both methods! |

Notice that last row: **total stockholders' equity is always identical** under both methods after every single transaction — only the split among Treasury Stock, APIC, and Retained Earnings changes.

## 5. Retirement of Treasury Stock & FAR Exam Traps

When a company formally **retires** shares held under the **cost method**:
- Debit **Common Stock** (par value) and **APIC–Common Stock** (pro-rata original APIC).
- Credit **Treasury Stock** (at cost).
- If cost < original issue price → Credit **APIC–Retirement (or APIC–Treasury Stock)**.
- If cost > original issue price → Debit APIC–Treasury Stock first, then **Retained Earnings** (or allocate between APIC and Retained Earnings under ASC 505-30-30-8).

**Three FAR Exam Traps:**
1. **Donated treasury stock:** If a shareholder donates shares back to the company, under the cost method make a **memo entry only** (zero dollar entry; total equity is unchanged). When later resold, debit Cash and credit APIC–Donated Capital.
2. **Stock dividends on treasury shares:** Generally, treasury shares do **not** receive cash or stock dividends — always compute dividends on **outstanding** shares (Issued − Treasury).
3. **Appropriated Retained Earnings:** Some states legally restrict Retained Earnings equal to the cost of treasury stock held; this is a balance-sheet disclosure or equity reclassification, never an expense.

Review related equity and FAR staples in [FAR Exam Complete Guide](/blog/far-exam-complete-guide) and [Stock-Based Compensation (ASC 718)](/blog/stock-based-compensation-asc-718).

## Frequently asked questions

### Does buying or reissuing treasury stock ever affect net income under US GAAP?

No. Under ASC 505-30, treasury stock transactions are capital transactions with owners and never create income statement gains or losses. Any differences are recorded in APIC–Treasury Stock or, if insufficient, as a reduction to Retained Earnings.

### Does total stockholders' equity differ between the cost method and par value method?

No. Total stockholders' equity is always identical under both the cost method and the par value method after every purchase and reissuance; only the internal equity line items (Treasury Stock, APIC, and Retained Earnings) differ.

### How does repurchasing treasury stock affect Earnings Per Share (EPS)?

Repurchasing shares reduces the number of outstanding common shares (the denominator of EPS) without changing net income, which increases basic EPS.

### What happens if treasury stock is reissued below cost when APIC–Treasury Stock is zero?

Under the cost method, when reissuance proceeds are below cost and no APIC–Treasury Stock balance exists, the entire shortfall is debited directly to Retained Earnings.

## Sources

- [FASB — ASC 505-30 Treasury Stock](https://asc.fasb.org/)
- [PwC Viewpoint — Financing Transactions Guide (Treasury Stock)](https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/financing_transactio/financing_transactio_US/chapter_9_treasury_s/91_overview.html)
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
      "name": "Does buying or reissuing treasury stock ever affect net income under US GAAP?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Under ASC 505-30, treasury stock transactions are capital transactions with owners and never create income statement gains or losses. Any differences are recorded in APIC–Treasury Stock or, if insufficient, as a reduction to Retained Earnings."
      }
    },
    {
      "@type": "Question",
      "name": "Does total stockholders' equity differ between the cost method and par value method?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Total stockholders' equity is always identical under both the cost method and the par value method after every purchase and reissuance; only the internal equity line items (Treasury Stock, APIC, and Retained Earnings) differ."
      }
    },
    {
      "@type": "Question",
      "name": "How does repurchasing treasury stock affect Earnings Per Share (EPS)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Repurchasing shares reduces the number of outstanding common shares (the denominator of EPS) without changing net income, which increases basic EPS."
      }
    },
    {
      "@type": "Question",
      "name": "What happens if treasury stock is reissued below cost when APIC–Treasury Stock is zero?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Under the cost method, when reissuance proceeds are below cost and no APIC–Treasury Stock balance exists, the entire shortfall is debited directly to Retained Earnings."
      }
    }
  ]
}
</script>
```
