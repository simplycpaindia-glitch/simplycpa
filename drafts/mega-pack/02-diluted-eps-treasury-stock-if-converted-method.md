---
title: "Diluted EPS: Treasury Stock & If-Converted Methods"
meta_description: "Master CPA FAR diluted EPS calculations with worked treasury stock method and if-converted method examples, antidilution ranking rules, and common exam traps."
url: /blog/diluted-eps-treasury-stock-if-converted-method
slug: diluted-eps-treasury-stock-if-converted-method
target_query: "if converted method"
last_reviewed: 2026-12-21
canonical: https://www.simplycpa.in/blog/diluted-eps-treasury-stock-if-converted-method
redirects_from: []
draft_type: new
status: draft (not published)
---
# Diluted EPS: Treasury Stock & If-Converted Methods

**Short answer:** To compute **diluted earnings per share (EPS)** under ASC 260, start with basic EPS and test each potentially dilutive security separately: use the **treasury stock method** for stock options and warrants, and the **if-converted method** for convertible bonds and convertible preferred stock. Include a security in diluted EPS **only** if its incremental EPS effect is **less than basic EPS** (dilutive); exclude any security that would raise EPS (antidilutive).

Search data on SimplyCPA shows candidates repeatedly stumble on the **if-converted method** and **antidilution ranking** in FAR multiple-choice questions and simulations. This walkthrough breaks down every step with clean numbers.

**On this page**

1. Basic EPS baseline formula
2. Treasury stock method (options and warrants)
3. If-converted method (convertible bonds and preferred stock)
4. Ranking multiple securities and checking antidilution
5. Worked comprehensive CPA FAR example
6. Five classic FAR exam traps

## 1. Basic EPS Baseline

Before testing any dilutive security, lock in **Basic EPS** for a complex capital structure:

> **Basic EPS** = (Net Income − Preferred Dividends) ÷ Weighted-Average Common Shares Outstanding (WACSO)

Remember two quick rules for preferred dividends:
- **Cumulative preferred stock:** Subtract the current year's dividend **whether or not declared** (ignore dividends in arrears from prior years).
- **Noncumulative preferred stock:** Subtract only dividends **declared** in the current period.

For stock splits and stock dividends, restate shares retroactively to the **beginning of the earliest period presented**, even if the split happens after year-end before financial statements are issued. Review the fundamentals in [Basic vs Diluted EPS](/blog/basic-vs-diluted-eps) and practice with our [EPS Calculator](/tools/eps-calculator).

## 2. Treasury Stock Method (Options and Warrants)

Options and warrants are dilutive **only when they are in-the-money** — meaning the **average market price** during the period exceeds the **exercise price**. (Never use ending market price for the treasury stock method.)

**Three-step formula:**
1. Assume all in-the-money options/warrants are exercised at the beginning of the period (or issuance date if later): compute **proceeds** = Options × Exercise Price.
2. Assume the company uses those proceeds to repurchase its own shares at the **average market price**: Shares Repurchased = Proceeds ÷ Average Market Price.
3. **Incremental shares added to denominator** = Options Exercised − Shares Repurchased.

**Shortcut formula:**
> Incremental Shares = Options × [(Average Market Price − Exercise Price) ÷ Average Market Price]

**Worked example:** A company has 10,000 stock options outstanding all year with an exercise price of **$20**. The average market price of common stock during the year is **$25**.
- Proceeds = 10,000 × $20 = $200,000
- Shares repurchased = $200,000 ÷ $25 = 8,000 shares
- Net incremental shares = 10,000 − 8,000 = **2,000 shares**
- Numerator impact = **$0** (incremental EPS = $0 ÷ 2,000 = **$0.00**, which is almost always the most dilutive security when income from continuing operations is positive).

## 3. If-Converted Method (Convertible Debt & Preferred Stock)

The **if-converted method** assumes convertible securities were converted into common stock at the **beginning of the year** (or the date of issuance, if issued mid-year).

### A. Convertible Bonds
If bonds had been converted at the start of the year, the company would **not** have paid bond interest — which increases net income **after tax** — and would have issued additional common shares:
- **Numerator adjustment:** + Bond Interest Expense × (1 − Tax Rate)
- **Denominator adjustment:** + Common Shares Issuable upon Conversion (prorated if issued mid-year)

**Worked example:** On 1 January 2026, Delta Inc. has $1,000,000 of 6% convertible bonds issued at par, convertible into 25,000 common shares. The corporate tax rate is 25%.
- Interest saved (pre-tax) = $1,000,000 × 6% = $60,000
- After-tax numerator addition = $60,000 × (1 − 0.25) = **$45,000**
- Denominator addition = **25,000 shares**
- Incremental EPS = $45,000 ÷ 25,000 = **$1.80 per share**

### B. Convertible Preferred Stock
Preferred dividends are **not** tax-deductible, so there is **no tax adjustment**:
- **Numerator adjustment:** + Convertible Preferred Dividends (previously subtracted in Basic EPS)
- **Denominator adjustment:** + Common Shares Issuable upon Conversion

**Worked example:** 5,000 shares of 8%, $100 par cumulative convertible preferred stock, each convertible into 4 common shares.
- Preferred dividend saved = 5,000 × $100 × 8% = **$40,000**
- Denominator addition = 5,000 × 4 = **20,000 shares**
- Incremental EPS = $40,000 ÷ 20,000 = **$2.00 per share**

## 4. Ranking Multiple Securities & Checking Antidilution

When a company has **two or more** potentially dilutive securities, you cannot simply dump all of them into diluted EPS at once. Follow the ASC 260 sequence:

1. Compute each security's **incremental EPS** (Numerator Effect ÷ Denominator Effect).
2. **Rank from lowest (most dilutive) to highest** incremental EPS.
3. Start with **Basic EPS** and add securities one by one in ranked order.
4. Keep adding as long as a security's incremental EPS is **less than the running diluted EPS**. The moment a security's incremental EPS equals or exceeds the running diluted EPS, **stop** — that security and every security ranked after it are **antidilutive** and must be excluded.

## 5. Worked Comprehensive CPA FAR Example

**Facts:** Net income = **$400,000**. WACSO = **100,000 shares**. Non-convertible preferred dividends = $0. Tax rate = 25%. The company has three securities outstanding all year:
- **Options:** 10,000 options, exercise price $20, average market price $25 → +$0 / +2,000 shares → Incremental EPS = **$0.00** (Rank 1)
- **Convertible Bonds:** $1,000,000 at 6%, convertible into 25,000 shares → +$45,000 / +25,000 shares → Incremental EPS = **$1.80** (Rank 2)
- **Convertible Preferred:** $40,000 dividend (already deducted from NI below; assume NI available to common before convertible preferred = $400,000, so Basic numerator = $360,000), convertible into 10,000 shares → +$40,000 / +10,000 shares → Incremental EPS = **$4.00** (Rank 3)

| Step | Security Added | Numerator ($) | Denominator (Shares) | Running EPS ($) | Dilutive? |
|---|---|---:|---:|---:|---|
| Baseline | Basic EPS | 360,000 | 100,000 | **3.60** | Baseline |
| Rank 1 | Stock Options ($0.00) | 360,000 | 102,000 | **3.53** | Yes ($0.00 < $3.60) |
| Rank 2 | Conv. Bonds ($1.80) | 405,000 | 127,000 | **3.19** | Yes ($1.80 < $3.53) |
| Rank 3 | Conv. Preferred ($4.00) | — | — | — | **No** ($4.00 > $3.19) |

**Result:** Report **Basic EPS = $3.60** and **Diluted EPS = $3.19**.

## 6. Five Classic FAR Exam Traps

1. **Net loss from continuing operations:** When a company reports a **loss from continuing operations**, ALL potential common shares are **antidilutive** because adding shares reduces the loss per share (making EPS less negative). Diluted EPS equals Basic EPS!
2. **Control number is Income from Continuing Operations:** Even if total Net Income is positive (due to a big discontinued operations gain), if **Income from Continuing Operations** is a loss, securities are antidilutive. See [Discontinued Operations & Held-for-Sale (ASC 205)](/blog/discontinued-operations-held-for-sale-asc-205-20).
3. **Mid-year issuance:** If convertible bonds were issued on 1 July, add only 6 months of after-tax interest to the numerator and prorate the conversion shares by 6/12 in the denominator.
4. **Effective interest vs coupon interest:** If convertible bonds were issued at a **discount or premium**, the numerator add-back uses **interest expense** (effective interest method), not just cash coupon paid! See [Bonds Payable & Effective Interest Method](/blog/bonds-payable-effective-interest-method).
5. **Ind AS 33 / IAS 33 alignment:** Good news for Indian CAs — ASC 260 and Ind AS 33 share the same core treasury stock and if-converted mechanics, so your CA Final intuition transfers cleanly here.

## Frequently asked questions

### When are stock options included in diluted EPS under the treasury stock method?

Stock options and warrants are included in diluted EPS only when they are in-the-money — meaning the average market price of the common stock for the period exceeds the option exercise price — and the company has positive income from continuing operations.

### Why do convertible bonds require a tax adjustment in the if-converted method while convertible preferred stock does not?

Bond interest expense is tax-deductible, so eliminating interest upon assumed conversion increases taxable income and tax expense; therefore you add back interest expense multiplied by (1 minus the tax rate). Preferred dividends are not tax-deductible, so you add back the full preferred dividend with no tax adjustment.

### What happens to diluted EPS if a company has a loss from continuing operations?

When income from continuing operations is a loss, including any potential common shares would reduce the loss per share and therefore be antidilutive. Under ASC 260, all potential common shares are excluded and diluted EPS equals basic EPS.

### Which market price is used in the treasury stock method for diluted EPS?

Use the average market price of the common stock during the reporting period, not the ending market price at the balance sheet date.

## Sources

- [FASB — ASC 260 Earnings Per Share](https://asc.fasb.org/)
- [PwC Viewpoint — Financing Transactions Guide (EPS, Chapter 7)](https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/financing_transactio/financing_transactio_US/chapter_7_earnings_p/71_overview.html)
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
      "name": "When are stock options included in diluted EPS under the treasury stock method?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Stock options and warrants are included in diluted EPS only when they are in-the-money — meaning the average market price of the common stock for the period exceeds the option exercise price — and the company has positive income from continuing operations."
      }
    },
    {
      "@type": "Question",
      "name": "Why do convertible bonds require a tax adjustment in the if-converted method while convertible preferred stock does not?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Bond interest expense is tax-deductible, so eliminating interest upon assumed conversion increases taxable income and tax expense; therefore you add back interest expense multiplied by (1 minus the tax rate). Preferred dividends are not tax-deductible, so you add back the full preferred dividend with no tax adjustment."
      }
    },
    {
      "@type": "Question",
      "name": "What happens to diluted EPS if a company has a loss from continuing operations?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "When income from continuing operations is a loss, including any potential common shares would reduce the loss per share and therefore be antidilutive. Under ASC 260, all potential common shares are excluded and diluted EPS equals basic EPS."
      }
    },
    {
      "@type": "Question",
      "name": "Which market price is used in the treasury stock method for diluted EPS?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use the average market price of the common stock during the reporting period, not the ending market price at the balance sheet date."
      }
    }
  ]
}
</script>
```
