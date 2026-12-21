---
title: "Section 351 Transfers & Corporate Reorgs (CPA TCP)"
meta_description: "Master IRC Section 351 tax-free corporate formations (80% control, boot, Sec 357(c) debt) and Type A, B, and C reorganizations for CPA TCP with worked math."
url: /blog/section-351-transfers-corporate-reorganizations-tcp
slug: section-351-transfers-corporate-reorganizations-tcp
target_query: "section 351 transfer corporate reorganization cpa tcp"
last_reviewed: 2026-12-21
canonical: https://www.simplycpa.in/blog/section-351-transfers-corporate-reorganizations-tcp
redirects_from: []
draft_type: new
status: draft (not published)
---
# Section 351 Transfers & Corporate Reorgs (CPA TCP)

**Short answer:** On **CPA TCP (Tax Compliance and Planning)**, corporate formations (**IRC § 351**) and tax-free reorganizations (**IRC § 368**) let owners transfer property or merge companies without triggering immediate federal income tax — **provided** strict continuity and control tests are met:
- **Section 351 Formation:** Transferors of **property** (NOT pure services!) must receive **stock** and collectively hold **at least 80% control** immediately after the exchange. Receiving **boot** (cash or non-stock property) or transferring **liabilities exceeding adjusted basis (§ 357(c))** triggers gain — **never a loss**!
- **Corporate Reorganizations (§ 368):** **Type A** (statutory merger/consolidation — most flexible on boot), **Type B** (stock-for-stock — **solely voting stock**, ZERO boot allowed!), and **Type C** (stock-for-assets — "substantially all" assets acquired).

**On this page**

1. Section 351 requirements: the 80% control test & services trap
2. Shareholder gain, shareholder basis & corporation basis formulas
3. Liabilities assumed by the corporation (IRC § 357(b) & § 357(c))
4. Worked CPA TCP Section 351 example
5. Tax-free Corporate Reorganizations: Type A, B, C, D, E, F, G

## 1. IRC Section 351 Formation Requirements

A transfer of property to a corporation is **mandatory non-recognition** (not optional!) when **all three** conditions are met:
1. **Property** (cash, inventory, equipment, land, accounts receivable) is transferred to a corporation. **Services are NOT property!**
2. Transferors receive **stock** of the corporation in exchange.
3. The **property transferors as a group** possess **Control** immediately after the exchange: **≥ 80% of total combined voting power** AND **≥ 80% of each class of non-voting stock**!

**The Services Trap (TCP Favorite!):** If an attorney contributes pure **services** for 25% of the stock while two cash investors take 75%, the property transferors own only **75% (< 80%)** → **§ 351 FAILS for EVERYBODY!** Every investor recognizes full gain/loss on their contributed property. *(Fix: If the service provider ALSO contributes property worth ≥ 10% of the value of stock received for services, all of their shares count toward the 80% control group — though they still report ordinary income for the services portion!)*

## 2. Section 351 Basis & Gain Formulas

- **Shareholder's Realized Gain/(Loss)** = FMV of Stock + Boot Received + Liabilities Assumed − Adjusted Basis of Property Transferred.
- **Shareholder's Recognized Gain** = **Lesser of** Realized Gain OR **Boot Received** *(plus any § 357(c) excess liability!)*. **Recognized Loss is ALWAYS $0!**
- **Shareholder's Stock Basis:**
  > Adjusted Basis of Property Contributed **+** Gain Recognized **−** Boot Received (FMV) **−** Liabilities Assumed by Corporation
- **Corporation's Basis in Property Received:**
  > **GREATER of**: (1) Transferor's Adjusted Basis **+** Gain Recognized by Transferor, OR (2) Debt Assumed by Corporation *(note: anti-loss-duplication rules cap basis at FMV if net built-in loss exists!)*.

## 3. Liabilities Assumed: § 357(b) vs § 357(c)

Normally, a corporation assuming a shareholder's mortgage is **NOT boot** (it simply reduces shareholder stock basis). Two exceptions trigger gain:
1. **§ 357(c) — Liabilities Exceed Basis:** If **total liabilities assumed** exceed the **total adjusted basis** of all property contributed by that shareholder, the **excess (Liabilities − Total Basis)** is recognized as **taxable gain** — and the shareholder's ending stock basis is **$0**!
2. **§ 357(b) — Tax Avoidance Purpose:** If the principal purpose of transferring a liability was tax avoidance (e.g., mortgaging property right before incorporation and pocketing the cash), **100% of ALL liabilities assumed** become taxable boot!

## 4. Worked CPA TCP Section 351 Example

**Facts:** Maya contributes land (Adjusted Basis = **$60,000**, FMV = **$150,000**) subject to a **$80,000 mortgage** assumed by NewCo, in exchange for 100% of NewCo's stock (FMV = **$70,000**). No cash boot is paid.
1. **Control check:** Maya owns 100% (≥ 80%) → **§ 351 applies**.
2. **§ 357(c) excess liability gain:** Liabilities ($80,000) − Basis ($60,000) = **$20,000 recognized gain** (capital or § 1231 depending on character of the land!).
3. **Maya's stock basis:** $60,000 basis + $20,000 gain recognized − $80,000 liability assumed = **$0**.
4. **NewCo's basis in the land:** $60,000 carryover basis + $20,000 gain recognized by Maya = **$80,000** *(equals debt assumed!)*.

## 5. Tax-Free Corporate Reorganizations (IRC § 368)

To qualify as a tax-free reorganization, the deal must satisfy **Continuity of Business Enterprise (COBE)**, **Continuity of Shareholder Interest (COSI)**, and a valid **business purpose**. Memorize the **Type A, B, and C** rules:

| Reorg Type | Structure | Consideration Rule (Boot Allowed?) | Key CPA TCP Rule |
|---|---|---|---|
| **Type A** | Statutory **Merger** (Target merges into Acquirer) or **Consolidation** (both into NewCo) | **Most flexible!** Cash/boot allowed as long as ≥ ~40%–50% of total consideration is Acquirer stock (COSI) | Target's shareholders recognize gain ONLY up to boot received; NOLs carry over subject to **§ 382**! |
| **Type B** | **Stock-for-Stock** acquisition (Acquirer acquires Target stock → Target becomes subsidiary) | **SOLELY VOTING STOCK — ZERO boot allowed!** (Even $1 of cash ruins Type B!) | Acquirer must own **≥ 80% control** of Target immediately after (even if acquired in stages/"creeping B") |
| **Type C** | **Stock-for-Assets** acquisition (Acquirer acquires **"substantially all"** Target assets — ≥ 90% net / ≥ 70% gross FMV) | Primarily voting stock (**80% rule**: up to 20% boot allowed, **but** assumed liabilities count toward the 20% limit if ANY other boot is paid!) | Target must liquidate and distribute the Acquirer stock to its shareholders |

*(Quick recap of D–G: **Type D** = corporate divisions/spin-offs/split-offs; **Type E** = recapitalization of a single corporation; **Type F** = mere change in identity, form, or state of incorporation; **Type G** = bankruptcy reorganization.)*

Pair this with [C Corporation Taxation: Taxable Income & Distributions](/blog/c-corporation-taxation-taxable-income-distributions) and [TCP Exam Complete Guide](/blog/tcp-exam-complete-guide).

## Frequently asked questions

### What happens if a shareholder contributes pure services for 25% of stock in a Section 351 formation?

Services do not count as property under Section 351. Because the property transferors receive only 75% of the stock (below the mandatory 80% control threshold), Section 351 fails for all transferors, making the entire formation taxable.

### What is the Section 357(c) rule when liabilities transferred exceed basis in a Section 351 exchange?

When the total liabilities assumed by the corporation exceed the total adjusted basis of all property contributed by a shareholder, the shareholder must recognize taxable gain equal to the excess of liabilities over basis, and their ending stock basis becomes zero.

### Is any cash boot allowed in a Type B stock-for-stock corporate reorganization?

No. A Type B reorganization requires that the acquiring corporation exchange solely voting stock for at least 80% control of the target corporation. Paying even one dollar of cash boot disqualifies a Type B reorganization.

### Can a shareholder recognize a loss in a qualifying Section 351 transfer?

No. Section 351 is a mandatory non-recognition provision for losses as well as gains (except to the extent of boot or excess liabilities); realized losses are never recognized by the shareholder on a qualifying Section 351 transfer.

## Sources

- [Internal Revenue Code — 26 U.S.C. §§ 351, 357, 358, 362, and 368](https://uscode.house.gov/)
- [IRS — Publication 542: Corporations](https://www.irs.gov/publications/p542)
- [AICPA — Uniform CPA Examination Blueprints (TCP — Entity Tax Planning)](https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam)

## FAQPage JSON-LD

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What happens if a shareholder contributes pure services for 25% of stock in a Section 351 formation?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Services do not count as property under Section 351. Because the property transferors receive only 75% of the stock (below the mandatory 80% control threshold), Section 351 fails for all transferors, making the entire formation taxable."
      }
    },
    {
      "@type": "Question",
      "name": "What is the Section 357(c) rule when liabilities transferred exceed basis in a Section 351 exchange?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "When the total liabilities assumed by the corporation exceed the total adjusted basis of all property contributed by a shareholder, the shareholder must recognize taxable gain equal to the excess of liabilities over basis, and their ending stock basis becomes zero."
      }
    },
    {
      "@type": "Question",
      "name": "Is any cash boot allowed in a Type B stock-for-stock corporate reorganization?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. A Type B reorganization requires that the acquiring corporation exchange solely voting stock for at least 80% control of the target corporation. Paying even one dollar of cash boot disqualifies a Type B reorganization."
      }
    },
    {
      "@type": "Question",
      "name": "Can a shareholder recognize a loss in a qualifying Section 351 transfer?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Section 351 is a mandatory non-recognition provision for losses as well as gains (except to the extent of boot or excess liabilities); realized losses are never recognized by the shareholder on a qualifying Section 351 transfer."
      }
    }
  ]
}
</script>
```
