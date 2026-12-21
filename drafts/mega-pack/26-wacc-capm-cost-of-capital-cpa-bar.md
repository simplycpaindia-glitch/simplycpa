---
title: "WACC, CAPM & Cost of Capital Formulas for CPA BAR"
meta_description: "Master WACC, CAPM, after-tax cost of debt, and dividend growth model formulas for CPA BAR with worked step-by-step calculations and common exam pitfalls."
url: /blog/wacc-capm-cost-of-capital-cpa-bar
slug: wacc-capm-cost-of-capital-cpa-bar
target_query: "wacc capm formula cpa bar"
last_reviewed: 2026-12-21
canonical: https://www.simplycpa.in/blog/wacc-capm-cost-of-capital-cpa-bar
redirects_from: []
draft_type: new
status: draft (not published)
---
# WACC, CAPM & Cost of Capital Formulas for CPA BAR

**Short answer:** On **CPA BAR (Business Analysis and Reporting)**, **Weighted Average Cost of Capital (WACC)** is the hurdle rate used to discount capital budgeting projects and value companies:

> **WACC** = (w_d × k_d × (1 − T)) + (w_p × k_p) + (w_e × k_e)

Remember three non-negotiable BAR rules: (1) always use **market-value weights** (or target capital structure weights), never book values; (2) multiply **cost of debt** by **(1 − Tax Rate)** because interest is tax-deductible, whereas preferred and common dividends are **not**; and (3) estimate **cost of equity (k_e)** using either **CAPM** or the **Dividend Growth Model (Gordon Growth)**.

**On this page**

1. Master WACC formula & component definitions
2. After-tax cost of debt & cost of preferred stock
3. Cost of common equity: CAPM vs Dividend Growth Model
4. Step-by-step worked CPA BAR WACC problem
5. Five classic CPA BAR exam traps

## 1. Master WACC Formula

WACC blends a firm's three financing sources in proportion to their **market value weights** (sum of weights = 100%):

| Capital Component | Weight | Cost Formula | Tax Shield? |
|---|---|---|---|
| **Long-Term Debt** | w_d = MV_debt ÷ Total MV | k_d (pre-tax YTM) × **(1 − T)** | **YES** (interest is tax-deductible!) |
| **Preferred Stock** | w_p = MV_pref ÷ Total MV | D_p ÷ P_0 *(or D_p ÷ [P_0 × (1 − F)] if newly issued)* | **NO** (dividends are not deductible) |
| **Common Equity** | w_e = MV_eq ÷ Total MV | **CAPM** or **Dividend Growth Model** | **NO** (dividends are not deductible) |

## 2. Cost of Debt & Cost of Preferred Stock

### After-Tax Cost of Debt
Always start with the **current market yield to maturity (YTM)** on the company's debt — NOT the historical coupon rate on old bonds — then apply the corporate tax shield:
> **After-Tax Cost of Debt** = Pre-Tax YTM × (1 − Corporate Tax Rate)

*(Example: If bonds yield 8% before tax and the corporate tax rate is 25%, After-Tax Cost of Debt = 8% × (1 − 0.25) = **6.0%**.)*

### Cost of Preferred Stock
Preferred stock pays a fixed dividend forever (a perpetuity):
> **k_p** = Annual Preferred Dividend (D_p) ÷ Current Market Price (P_0)

If the company issues **new** preferred stock with **flotation costs (F)**, subtract flotation costs from the net proceeds in the denominator: **k_p = D_p ÷ (P_0 − Flotation Cost per Share)**.

## 3. Cost of Common Equity: CAPM vs Dividend Growth Model

CPA BAR tests two primary models to calculate **k_e**:

### Method A — Capital Asset Pricing Model (CAPM)
> **k_e** = R_f + β × (R_m − R_f)

- **R_f** = Risk-free rate (typically US Treasury yield)
- **β (Beta)** = Systematic (market) risk of the stock (β = 1.0 moves with the market; β > 1.0 is more volatile; β < 1.0 is defensive)
- **(R_m − R_f)** = **Market Risk Premium (ERP)**

**CRITICAL CAPM WORDING TRAP:** Read the prompt like a hawk!
- If the problem says **"expected return on the market (R_m) is 10%"** and R_f = 4% → Market Risk Premium = 10% − 4% = **6%**.
- If the problem says **"the market risk premium is 6%"** → **DO NOT subtract R_f again!** Plug 6% directly into (R_m − R_f)!

### Method B — Dividend Growth Model (Constant Growth / Gordon Growth)
> **k_e** = (D_1 ÷ P_0) + g

- **D_1** = **NEXT year's** expected dividend = **D_0 × (1 + g)**!
- **P_0** = Current stock price per share
- **g** = Constant annual dividend growth rate *(often estimated as Retention Ratio × ROE)*

**CRITICAL DGM WORDING TRAP:** If the prompt says "just paid a dividend of $2.00" (**D_0**), you **must** multiply by (1 + g) to get **D_1**! If it says "is expected to pay a dividend of $2.00 next year" (**D_1**), use $2.00 directly.

## 4. Worked CPA BAR WACC Example

**Facts:** Zenith Corp. has the following market-value capital structure and market data:
- **Debt:** Market value **$40,000,000**; pre-tax yield to maturity = **8.0%**; corporate tax rate = **25%**.
- **Preferred Stock:** Market value **$10,000,000**; $100 par, 7% annual dividend ($7.00), currently trading at **$87.50** per share.
- **Common Equity:** Market value **$50,000,000**; Risk-free rate (R_f) = **4.0%**, Beta (β) = **1.2**, Expected market return (R_m) = **10.0%**.

**Step 1 — Market-Value Weights (Total MV = $40M + $10M + $50M = $100M):**
- w_d = 40%, w_p = 10%, w_e = 50%

**Step 2 — Component Costs:**
- **After-tax cost of debt:** 8.0% × (1 − 0.25) = **6.00%**
- **Cost of preferred stock:** $7.00 ÷ $87.50 = **8.00%**
- **Cost of common equity (CAPM):** 4.0% + 1.2 × (10.0% − 4.0%) = 4.0% + 7.2% = **11.20%**

**Step 3 — Multiply & Sum:**

| Component | Weight | Component Cost | Weighted Cost |
|---|---:|---:|---:|
| Debt (after-tax) | 40% | 6.00% | 2.40% |
| Preferred Stock | 10% | 8.00% | 0.80% |
| Common Equity | 50% | 11.20% | 5.60% |
| **Total WACC** | **100%** | | **8.80%** |

## 5. Five Classic CPA BAR Exam Traps

1. **Market value vs Book value weights:** Always compute weights using **market values** (or target weights), never balance-sheet historical book values.
2. **Flotation costs on Retained Earnings vs New Common Stock:** Retained earnings have **zero** flotation costs, so external new equity is slightly more expensive than retained earnings (D_1 ÷ [P_0 × (1 − F)] + g).
3. **Systematic vs Unsystematic Risk:** CAPM compensates investors **ONLY for systematic (non-diversifiable) risk** measured by Beta — unsystematic (firm-specific) risk can be diversified away.
4. **Using WACC for riskier projects:** WACC is the right discount rate **only** for projects with the **same risk profile** as the firm as a whole; riskier divisions require a higher risk-adjusted hurdle rate.
5. **Pair WACC with capital budgeting:** Once you compute WACC, use it as the discount rate in [NPV vs IRR vs Payback](/blog/npv-vs-irr-vs-payback) and review the full discipline blueprint in [BAR Exam Complete Guide](/blog/bar-exam-complete-guide).

## Frequently asked questions

### Why is only the cost of debt adjusted for taxes in the WACC formula?

Interest expense on debt is tax-deductible, creating a tax shield that lowers the company's effective borrowing cost to k_d × (1 minus the tax rate). Preferred and common stock dividends are not tax-deductible, so no tax adjustment is applied to them.

### What is the biggest wording trap in the CAPM formula on CPA BAR?

Confusing expected market return (R_m) with market risk premium (R_m minus R_f). If a question gives the expected market return, subtract R_f before multiplying by Beta; if it gives the market risk premium directly, do not subtract R_f a second time.

### Should WACC weights be based on book values or market values?

WACC weights should be based on current market values (or the company's target capital structure weights), not historical balance-sheet book values.

### When should you use D0 versus D1 in the Dividend Growth Model?

The Dividend Growth Model requires D1 — next year's expected dividend — in the numerator: k_e = (D1 / P0) + g. If a question gives the dividend just paid (D0), multiply it by (1 + g) first.

## Sources

- [AICPA — Uniform CPA Examination Blueprints (BAR — Business Analysis)](https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam)
- [CFA Institute — Cost of Capital & Corporate Issuers Reference](https://www.cfainstitute.org/)

## FAQPage JSON-LD

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Why is only the cost of debt adjusted for taxes in the WACC formula?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Interest expense on debt is tax-deductible, creating a tax shield that lowers the company's effective borrowing cost to k_d × (1 minus the tax rate). Preferred and common stock dividends are not tax-deductible, so no tax adjustment is applied to them."
      }
    },
    {
      "@type": "Question",
      "name": "What is the biggest wording trap in the CAPM formula on CPA BAR?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Confusing expected market return (R_m) with market risk premium (R_m minus R_f). If a question gives the expected market return, subtract R_f before multiplying by Beta; if it gives the market risk premium directly, do not subtract R_f a second time."
      }
    },
    {
      "@type": "Question",
      "name": "Should WACC weights be based on book values or market values?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "WACC weights should be based on current market values (or the company's target capital structure weights), not historical balance-sheet book values."
      }
    },
    {
      "@type": "Question",
      "name": "When should you use D0 versus D1 in the Dividend Growth Model?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Dividend Growth Model requires D1 — next year's expected dividend — in the numerator: k_e = (D1 / P0) + g. If a question gives the dividend just paid (D0), multiply it by (1 + g) first."
      }
    }
  ]
}
</script>
```
