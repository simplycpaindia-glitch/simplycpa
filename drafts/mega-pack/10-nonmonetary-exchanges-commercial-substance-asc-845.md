---
title: "Nonmonetary Exchanges (ASC 845): Commercial Substance"
meta_description: "Master nonmonetary exchanges under ASC 845 for CPA FAR: commercial substance vs lacking commercial substance, boot paid or received, and worked examples."
url: /blog/nonmonetary-exchanges-commercial-substance-asc-845
slug: nonmonetary-exchanges-commercial-substance-asc-845
target_query: "nonmonetary exchanges commercial substance"
last_reviewed: 2026-12-21
canonical: https://www.simplycpa.in/blog/nonmonetary-exchanges-commercial-substance-asc-845
redirects_from: []
draft_type: new
status: draft (not published)
---
# Nonmonetary Exchanges (ASC 845): Commercial Substance

**Short answer:** Under **ASC 845**, how you record a **nonmonetary exchange** of productive assets depends on one threshold question: **does the exchange have commercial substance?**
- **Has commercial substance:** Record the new asset at **fair value** and recognize **100% of any gain or loss** immediately.
- **Lacks commercial substance:** Recognize **100% of any loss** immediately (conservatism!), but **defer gains** — unless you **receive cash ("boot")**, in which case you recognize a **pro-rata portion of the gain** (or 100% of the gain if boot is ≥ 25% of total consideration).

CPA FAR tests nonmonetary exchanges relentlessly because candidates mix up the **boot received** and **boot paid** formulas. Master the clean decision tree below and you will never miss one.

**On this page**

1. What is "commercial substance" under ASC 845?
2. Case 1: Exchange HAS commercial substance (worked example)
3. Case 2: Exchange LACKS commercial substance (no boot, boot paid, boot received)
4. The 25% monetary exchange rule
5. Master decision table & CPA FAR exam traps

## 1. What Is Commercial Substance? (ASC 845-10-30-4)

An exchange has **commercial substance** if the entity's **future cash flows are expected to change significantly** as a result of the exchange — specifically, if the configuration (**risk, timing, and amount**) of the future cash flows of the asset received differs significantly from that of the asset transferred, OR the entity-specific value of the portion of operations affected changes significantly relative to the fair values exchanged.

Most real-world business exchanges have commercial substance. Exchanges that **lack commercial substance** are typically swaps of similar inventory/assets to facilitate sales to customers or swaps of nearly identical equipment with identical cash-flow profiles.

## 2. Case 1: Exchange HAS Commercial Substance

When commercial substance exists, treat the exchange just like a cash sale of the old asset followed by a cash purchase of the new asset:
- **Gain or Loss Recognized** = Fair Value of Asset Given Up − Carrying Amount of Asset Given Up.
- **New Asset Recorded At** = Fair Value of Asset Given Up + Cash Paid (or − Cash Received). *(Use Fair Value of Asset Received only if it is more clearly evident than the fair value of the asset given up.)*

**Worked Example:** Alpha Co. trades an old crane (Carrying Amount = **$60,000**, Fair Value = **$75,000**) plus **$15,000 cash** for a new delivery truck. The exchange has commercial substance.
- **Gain recognized** = $75,000 − $60,000 = **$15,000**.
- **Cost of new truck** = $75,000 + $15,000 cash paid = **$90,000**.

| Account | Debit ($) | Credit ($) |
|---|---:|---:|
| New Delivery Truck | 90,000 | |
| Old Crane (net carrying amount) | | 60,000 |
| Cash | | 15,000 |
| Gain on Exchange | | 15,000 |

## 3. Case 2: Exchange LACKS Commercial Substance

Always compute the **indicated gain or loss** first:
> Indicated Gain (Loss) = Fair Value of Asset Given Up − Carrying Amount of Asset Given Up

### Subcase A — Indicated Loss (Always Recognized in Full!)
Under US GAAP conservatism, **never defer a loss** (even when commercial substance is lacking). Record the new asset at fair value and recognize **100% of the loss** immediately.

### Subcase B — Indicated Gain, No Boot OR Boot Paid
If you pay **no cash** or you **pay cash (boot paid)**, recognize **$0 gain**. The entire gain is deferred by reducing the basis of the new asset:
- **New Asset Basis** = Carrying Amount of Old Asset + Cash Paid *(equivalently: Fair Value of New Asset − Deferred Gain)*.

### Subcase C — Indicated Gain, Boot RECEIVED (Less than 25%)
When you **receive cash (boot)** that is **less than 25%** of the total consideration received (Boot Received ÷ [Boot Received + Fair Value of Asset Received] < 25%), you have partially cashed out — so recognize a **pro-rata portion** of the gain:

> **Gain Recognized** = Indicated Gain × [Boot Received ÷ (Boot Received + Fair Value of New Asset Received)]

**Worked Example (Boot Received < 25%):** Beta Co. swaps a warehouse (Carrying Amount = **$120,000**, Fair Value = **$200,000**) for a similar warehouse (Fair Value = **$180,000**) plus **$20,000 cash**. The exchange **lacks commercial substance**.
1. **Check 25% threshold:** Boot % = $20,000 ÷ ($20,000 + $180,000) = $20,000 ÷ $200,000 = **10%** (< 25%, so pro-rata rule applies).
2. **Indicated gain:** $200,000 − $120,000 = **$80,000**.
3. **Gain recognized:** $80,000 × 10% = **$8,000** (remaining $72,000 gain is deferred).
4. **Basis of new warehouse:** Fair Value ($180,000) − Deferred Gain ($72,000) = **$108,000** *(check: Old Carrying Amount $120,000 − Cash Received $20,000 + Gain Recognized $8,000 = **$108,000**!)*.

| Account | Debit ($) | Credit ($) |
|---|---:|---:|
| Cash | 20,000 | |
| New Warehouse | 108,000 | |
| Old Warehouse (net) | | 120,000 |
| Gain on Exchange | | 8,000 |

## 4. The 25% Monetary Exchange Rule (ASC 845-10-25-6)

If cash boot is **25% or more** of the total fair value of the exchange, ASC 845 treats the entire transaction as a **monetary exchange** for **both** parties (both the payer and the receiver of boot!). Both sides record the assets at fair value and recognize **100% of any gain or loss**, regardless of commercial substance.

## 5. Master Decision Table & Exam Traps

| Scenario | Loss Recognized? | Gain Recognized? | Basis of New Asset |
|---|---|---|---|
| **Has commercial substance** | 100% | 100% | FV of asset given up + Cash paid (− Cash received) |
| **Lacks commercial substance — No boot / Boot paid (<25%)** | 100% | **$0** (all deferred) | Carrying amount of old asset + Cash paid |
| **Lacks commercial substance — Boot received (<25%)** | 100% | Pro-rata: Indicated Gain × (Boot ÷ Total FV) | FV of new asset − Deferred gain |
| **Boot ≥ 25% of total consideration** | 100% | **100%** (both parties!) | Fair value (monetary exchange) |

**Three FAR Exam Traps:**
1. **Forgotten accumulated depreciation:** Always use **Net Carrying Amount** (Historical Cost − Accumulated Depreciation) when computing indicated gain or loss, and remember to debit Accumulated Depreciation off the books in journal entry TBSs.
2. **Boot paid vs boot received (<25%):** The **payer** of boot (<25%) recognizes **$0 gain** when commercial substance is lacking — only the **receiver** of boot recognizes a pro-rata gain!
3. **Tax vs Book difference:** Do not confuse ASC 845 book rules with IRS Section 1031 like-kind exchange tax rules (which apply only to real property after TCJA). See [Like-Kind Exchanges & Property Transactions (CPA REG)](/blog/like-kind-exchanges-property-transactions-cpa-reg).

## Frequently asked questions

### When does a nonmonetary exchange have commercial substance under ASC 845?

An exchange has commercial substance when the entity's future cash flows are expected to change significantly in risk, timing, or amount as a result of the transaction, or when entity-specific value changes significantly relative to the fair values exchanged.

### Are losses ever deferred in a nonmonetary exchange that lacks commercial substance?

No. Under US GAAP, indicated losses on nonmonetary exchanges are always recognized in full immediately, even when the exchange lacks commercial substance.

### What is the 25% boot rule under ASC 845?

If cash (boot) represents 25% or more of the total fair value of the exchange, ASC 845 classifies the entire transaction as a monetary exchange for both parties, requiring full recognition of gains and losses at fair value regardless of commercial substance.

### Does the party paying boot (<25%) recognize any gain if commercial substance is lacking?

No. When boot is under 25% and commercial substance is lacking, the party paying cash recognizes zero gain and records the new asset at the carrying amount of the old asset plus cash paid. Only the party receiving boot recognizes a pro-rata gain.

## Sources

- [FASB — ASC 845 Nonmonetary Transactions](https://asc.fasb.org/)
- [PwC Viewpoint — Property, Plant, Equipment and Other Assets Guide (Nonmonetary Exchanges)](https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/property_plant_equip/property_plant_equip_US/chapter_2_capitaliza/26_nonmonetary_excha.html)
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
      "name": "When does a nonmonetary exchange have commercial substance under ASC 845?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "An exchange has commercial substance when the entity's future cash flows are expected to change significantly in risk, timing, or amount as a result of the transaction, or when entity-specific value changes significantly relative to the fair values exchanged."
      }
    },
    {
      "@type": "Question",
      "name": "Are losses ever deferred in a nonmonetary exchange that lacks commercial substance?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Under US GAAP, indicated losses on nonmonetary exchanges are always recognized in full immediately, even when the exchange lacks commercial substance."
      }
    },
    {
      "@type": "Question",
      "name": "What is the 25% boot rule under ASC 845?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If cash (boot) represents 25% or more of the total fair value of the exchange, ASC 845 classifies the entire transaction as a monetary exchange for both parties, requiring full recognition of gains and losses at fair value regardless of commercial substance."
      }
    },
    {
      "@type": "Question",
      "name": "Does the party paying boot (<25%) recognize any gain if commercial substance is lacking?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. When boot is under 25% and commercial substance is lacking, the party paying cash recognizes zero gain and records the new asset at the carrying amount of the old asset plus cash paid. Only the party receiving boot recognizes a pro-rata gain."
      }
    }
  ]
}
</script>
```
