---
title: "Long-Lived Asset Impairment (ASC 360) Explained"
meta_description: "Master ASC 360 long-lived asset impairment for CPA FAR: two-step recoverability test, undiscounted cash flows vs fair value, held-for-sale, and Ind AS 36."
url: /blog/long-lived-asset-impairment-asc-360-us-gaap
slug: long-lived-asset-impairment-asc-360-us-gaap
target_query: "asc 360 asset impairment test"
last_reviewed: 2026-12-21
canonical: https://www.simplycpa.in/blog/long-lived-asset-impairment-asc-360-us-gaap
redirects_from: []
draft_type: new
status: draft (not published)
---
# Long-Lived Asset Impairment (ASC 360) Explained

**Short answer:** Under **ASC 360**, impairment of **long-lived assets held and used** (property, plant, and equipment and finite-lived intangibles) uses a **two-step test**:
1. **Step 1 (Recoverability Test):** Compare the asset's **carrying amount** to the sum of **undiscounted** expected future net cash flows. If undiscounted cash flows ≥ carrying amount, **stop** — there is no impairment.
2. **Step 2 (Measurement):** Only if Step 1 fails, write the asset down to **fair value** (Impairment Loss = Carrying Amount − Fair Value). Once written down, **reversal of impairment is prohibited** for held-for-use assets under US GAAP.

For Indian CAs coming from **Ind AS 36 / IAS 36**, this is one of the sharpest GAAP-vs-IFRS divergences on CPA FAR. Ind AS 36 uses a **one-step** discounted test (comparing carrying amount to the higher of fair value less costs of disposal or value in use) and **allows reversals** of PP&E impairment. US GAAP does neither for held-for-use assets!

**On this page**

1. Scope of ASC 360 vs ASC 350
2. Triggering events (when to test)
3. Two-step impairment test for assets held and used (worked example)
4. Assets held for sale (different rule — reversal allowed!)
5. Master comparison: ASC 360 vs ASC 350 vs Ind AS 36
6. High-frequency CPA FAR exam traps

## 1. Scope: Which Assets Follow ASC 360?

Never mix up your impairment standards on FAR:
- **ASC 360 (this guide):** Depreciable **PP&E** (buildings, machinery, equipment), **ROU lease assets**, and **finite-lived intangible assets** (patents, copyrights, customer lists with definite lives).
- **ASC 350:** **Goodwill** and **indefinite-lived intangible assets** (e.g., renewable trademarks). These do **not** use the undiscounted cash flow recoverability test! See [Goodwill Impairment under US GAAP](/blog/goodwill-impairment-us-gaap).

## 2. When to Test: Triggering Events

Unlike goodwill and indefinite-lived intangibles (which must be tested **at least annually**), ASC 360 long-lived assets are tested **only when events or changes in circumstances ("triggering events")** indicate that the carrying amount may not be recoverable — such as a significant drop in market price, adverse regulatory change, physical damage, or sustained operating losses associated with the asset group.

## 3. Two-Step Test for Assets Held and Used

### Step 1 — Recoverability Test (Undiscounted Cash Flows)
Compare:
- **Carrying Amount** (Cost − Accumulated Depreciation/Amortization)
- vs. **Sum of Undiscounted Future Net Cash Flows** expected from using the asset and its eventual disposal.

If **Undiscounted Cash Flows ≥ Carrying Amount** → **Not impaired ($0 loss)**, even if fair value is below carrying amount!

### Step 2 — Impairment Loss Measurement (Fair Value)
If **Undiscounted Cash Flows < Carrying Amount** → The asset is impaired. Measure the loss as:
> **Impairment Loss** = Carrying Amount − Fair Value

*(Notice: you use **undiscounted** cash flows in Step 1 to decide **if** impaired, and **fair value** — often discounted cash flows — in Step 2 to measure **how much**!)*

### Worked CPA FAR Example
**Facts:** At 31 December 2026, a manufacturing machine has:
- Carrying amount: **$500,000** (remaining life: 5 years, straight-line, $0 salvage)
- Expected **undiscounted** future net cash flows: **$460,000**
- **Fair value** (present value of future cash flows): **$380,000**

**Solution:**
- **Step 1:** Undiscounted cash flows ($460,000) < Carrying amount ($500,000) → **Impaired!**
- **Step 2:** Impairment Loss = $500,000 − $380,000 = **$120,000** (reported in **Income from Continuing Operations**).
- **Journal Entry:** Debit Impairment Loss **$120,000**, Credit Accumulated Depreciation (or Machine) **$120,000**.
- **New depreciable basis:** **$380,000** depreciated over the remaining 5 years = **$76,000/year** going forward.
- **If fair value rebounds to $430,000 in 2027:** Record **$0** recovery! Reversal is strictly **prohibited** for held-for-use assets under US GAAP.

*(Now change one number: suppose undiscounted cash flows were **$510,000** while fair value was still **$380,000**. Because $510,000 ≥ $500,000, Step 1 passes → Impairment Loss = **$0**!)*

## 4. Assets Held for Sale (ASC 360-10-35-43)

When an asset (or disposal group) meets the six **held-for-sale** criteria (covered in [Discontinued Operations & Held-for-Sale (ASC 205)](/blog/discontinued-operations-held-for-sale-asc-205-20)), three rules change immediately:
1. **Stop depreciating** the asset.
2. Measure at the **lower of Carrying Amount or Fair Value Less Cost to Sell (FVLCTS)** — there is **no** undiscounted cash flow Step 1 test.
3. **Subsequent recoveries ARE allowed**, up to the cumulative impairment loss previously recognized! (You can never write the asset up above its carrying amount before it was classified as held for sale.)

## 5. Master Comparison: ASC 360 vs ASC 350 vs Ind AS 36

| Feature | ASC 360 Held-for-Use | ASC 360 Held-for-Sale | ASC 350 Goodwill / Indef. Intangibles | Ind AS 36 / IAS 36 (PP&E) |
|---|---|---|---|---|
| **Frequency** | Triggering event only | Upon classification & each period | At least annually + triggers | Triggering event |
| **Test Type** | 2-step (Undiscounted CF → FV) | 1-step (Carrying vs FVLCTS) | Qualitative option → 1-step (CV vs FV) | 1-step (CV vs Recoverable Amount) |
| **Loss Formula** | CV − Fair Value | CV − (FV − Cost to Sell) | CV − Fair Value | CV − Higher of (FVLCD or Value in Use) |
| **Depreciation** | Continues on new basis | **Stopped** | None (not amortized) | Continues on new basis |
| **Reversal Allowed?** | **No** | **Yes** (up to prior loss) | **No** | **Yes** (up to depreciated historical cost) |

## 6. Three Classic FAR Exam Traps

1. **Cost to sell ignored for held-for-use:** For held-for-use assets, Step 2 compares Carrying Amount to **Fair Value** — do **not** subtract cost to sell! Subtract cost to sell **only** for **held-for-sale** assets.
2. **Asset group level:** If an individual machine does not generate cash flows largely independent of other assets, test impairment at the **lowest asset group level** with identifiable independent cash flows, and allocate any loss pro-rata to the long-lived assets in the group (never below any individual asset's fair value if determinable).
3. **Income statement placement:** Impairment losses on held-for-use assets are part of **Income from Continuing Operations** (typically operating expenses), never OCI and never discontinued operations.

Pair this with [Depreciation Methods Explained](/blog/depreciation-methods-explained) and [US GAAP vs Ind AS: Key Differences](/blog/us-gaap-vs-ind-as-key-differences).

## Frequently asked questions

### What is the two-step impairment test under ASC 360 for held-for-use assets?

Step 1 compares carrying amount to the sum of undiscounted expected future net cash flows; if undiscounted cash flows equal or exceed carrying amount, there is no impairment. Only if Step 1 fails does Step 2 measure the impairment loss as carrying amount minus fair value.

### Can an impairment loss on PP&E be reversed under US GAAP?

No for assets held and used — US GAAP strictly prohibits reversing impairment losses once recognized. However, for assets classified as held for sale, subsequent increases in fair value less cost to sell may be recognized as a gain up to the cumulative impairment loss previously recorded.

### Do you subtract cost to sell when measuring impairment of a held-for-use asset under ASC 360?

No. Cost to sell is deducted only for assets classified as held for sale (measured at fair value less cost to sell). Held-for-use assets are written down to fair value.

### How does ASC 360 impairment differ from Ind AS 36 / IAS 36?

ASC 360 uses a two-step test with undiscounted cash flows in Step 1 and forbids impairment reversals for held-for-use assets. Ind AS 36 and IAS 36 use a single-step test comparing carrying amount to recoverable amount (higher of fair value less costs of disposal or value in use) and allow reversals of PP&E impairment.

## Sources

- [FASB — ASC 360 Property, Plant, and Equipment (Impairment)](https://asc.fasb.org/)
- [PwC Viewpoint — Property, Plant, Equipment and Other Assets Guide (Chapter 5)](https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/property_plant_equip/property_plant_equip_US/chapter_5_impairment/51_overview.html)
- [KPMG FRV — Handbook: Impairment of Nonfinancial Assets](https://kpmg.com/us/en/frv/reference-library/2024/handbook-impairment-of-nonfinancial-assets.html)

## FAQPage JSON-LD

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the two-step impairment test under ASC 360 for held-for-use assets?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Step 1 compares carrying amount to the sum of undiscounted expected future net cash flows; if undiscounted cash flows equal or exceed carrying amount, there is no impairment. Only if Step 1 fails does Step 2 measure the impairment loss as carrying amount minus fair value."
      }
    },
    {
      "@type": "Question",
      "name": "Can an impairment loss on PP&E be reversed under US GAAP?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No for assets held and used — US GAAP strictly prohibits reversing impairment losses once recognized. However, for assets classified as held for sale, subsequent increases in fair value less cost to sell may be recognized as a gain up to the cumulative impairment loss previously recorded."
      }
    },
    {
      "@type": "Question",
      "name": "Do you subtract cost to sell when measuring impairment of a held-for-use asset under ASC 360?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Cost to sell is deducted only for assets classified as held for sale (measured at fair value less cost to sell). Held-for-use assets are written down to fair value."
      }
    },
    {
      "@type": "Question",
      "name": "How does ASC 360 impairment differ from Ind AS 36 / IAS 36?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "ASC 360 uses a two-step test with undiscounted cash flows in Step 1 and forbids impairment reversals for held-for-use assets. Ind AS 36 and IAS 36 use a single-step test comparing carrying amount to recoverable amount (higher of fair value less costs of disposal or value in use) and allow reversals of PP&E impairment."
      }
    }
  ]
}
</script>
```
