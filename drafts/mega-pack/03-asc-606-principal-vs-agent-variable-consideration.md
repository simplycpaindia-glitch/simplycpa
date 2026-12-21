---
title: "ASC 606 Worked Examples: Principal vs Agent & More"
meta_description: "Practice ASC 606 revenue recognition with worked examples on principal vs agent, variable consideration constraints, contract modifications, and CPA FAR traps."
url: /blog/asc-606-principal-vs-agent-variable-consideration
slug: asc-606-principal-vs-agent-variable-consideration
target_query: "asc 606 revenue recognition examples"
last_reviewed: 2026-12-21
canonical: https://www.simplycpa.in/blog/asc-606-principal-vs-agent-variable-consideration
redirects_from: []
draft_type: new
status: draft (not published)
---
# ASC 606 Worked Examples: Principal vs Agent & More

**Short answer:** Most CPA FAR candidates can recite the five steps of **ASC 606** in their sleep — yet lose points on **application** questions covering **principal vs agent** (gross vs net revenue), **variable consideration** (expected value vs most likely amount plus the constraint), **contract modifications**, and **contract assets vs receivables**.

For Indian candidates who studied Ind AS 115, ASC 606 is largely converged with IFRS 15 / Ind AS 115. That gives you a major head start — as long as you master the exact worked-number mechanics tested in FAR Task-Based Simulations.

**On this page**

1. Quick recap of the ASC 606 five-step model
2. Principal vs Agent (gross vs net revenue)
3. Variable consideration and the constraint rule
4. Contract modifications (prospective vs cumulative catch-up)
5. Contract asset vs receivable vs contract liability
6. High-frequency FAR exam traps

## 1. Quick Recap of the Five-Step Model

Under ASC 606-10-05-4, an entity recognizes revenue when (or as) it transfers control of promised goods or services to a customer:
1. Identify the contract with a customer.
2. Identify the separate performance obligations (distinct goods/services).
3. Determine the transaction price.
4. Allocate the transaction price to performance obligations based on standalone selling prices (SSP).
5. Recognize revenue when (or as) each performance obligation is satisfied.

For the core walkthrough of all five steps, see [Revenue Recognition: The Five-Step Model](/blog/revenue-recognition-five-step-model). Below are the four advanced areas where FAR examiners actually separate passing from failing candidates.

## 2. Principal vs Agent (Gross vs Net Revenue)

When a third party is involved in providing goods or services to a customer, you must decide whether your company is a **Principal** or an **Agent**:

| Feature | Principal | Agent |
|---|---|---|
| **Core test** | Controls the specified good or service **before** transfer to the customer | Arranges for another party to provide the good or service |
| **Indicators** | Primarily responsible for fulfilling promise; bears **inventory risk**; has **discretion in establishing price** | Earns a commission/fee; no inventory risk; limited pricing discretion |
| **Revenue recognized** | **Gross** consideration expected from customer | **Net** fee or commission retained |

**Worked example:** TravelBridge operates an online portal selling airline tickets for $500 each. TravelBridge never owns seat inventory, does not set ticket prices, and keeps a 10% commission ($50), remitting $450 to the airline.
- Because TravelBridge lacks control before transfer, bears no inventory risk, and has no pricing discretion, it is an **Agent**.
- Revenue recognized = **$50** (net), not $500.

## 3. Variable Consideration & the Constraint

Transaction prices often include discounts, rebates, performance bonuses, penalties, or right-of-return refunds. Estimate variable consideration using whichever method better predicts the amount:
- **Expected value (probability-weighted average):** Best when there are many contracts with similar characteristics or multiple possible outcomes.
- **Most likely amount:** Best when there are only **two** possible outcomes (e.g., an all-or-nothing bonus for finishing on time).

**The Constraint (ASC 606-10-32-11):** Include variable consideration in the transaction price **only** to the extent it is **probable** that a **significant reversal** of cumulative revenue recognized will **not** occur when the uncertainty is resolved.

**Worked example (Expected Value):** BuildCo signs a fixed-price $200,000 construction contract with a schedule bonus: $40,000 if completed 2 weeks early (30% chance), $20,000 if completed 1 week early (50% chance), and $0 if on time (20% chance). BuildCo has extensive history with similar builds so no significant reversal is probable.
- Expected bonus = ($40,000 × 30%) + ($20,000 × 50%) + ($0 × 20%) = $12,000 + $10,000 + $0 = **$22,000**
- Total transaction price = $200,000 + $22,000 = **$222,000**.

## 4. Contract Modifications: Three Accounting Treatments

When scope or price changes mid-contract, ASC 606 prescribes three distinct treatments:

| Scenario | Are added goods/services distinct? | Does added price reflect standalone selling price (SSP)? | Accounting Treatment |
|---|---|---|---|
| **Separate contract** | Yes | Yes | Treat the modification as a **brand-new contract**; leave the original contract untouched. |
| **Prospective (termination & new contract)** | Yes | No | Blend remaining unrecognized revenue from old contract + new consideration, and allocate **prospectively** over remaining units. |
| **Cumulative catch-up** | No | N/A | Update total transaction price and measure of progress; record an **immediate catch-up adjustment** to revenue at the modification date. |

**Worked example (Prospective blend):** Vendor agrees to deliver 100 standard laptops at $1,000 each ($100,000 total). After delivering 60 laptops ($60,000 revenue recognized), the customer adds 40 more distinct laptops at a discounted $800 each ($32,000, below SSP).
- Remaining revenue to recognize = (40 remaining old × $1,000) + (40 new × $800) = $40,000 + $32,000 = **$72,000**.
- Remaining units = 40 + 40 = **80 laptops**.
- Blended revenue per remaining laptop = $72,000 ÷ 80 = **$900** per laptop delivered going forward.

## 5. Contract Asset vs Receivable vs Contract Liability

FAR MCQs love testing the distinction between a **contract asset** and an **accounts receivable**:
- **Receivable:** An **unconditional** right to consideration — only the **passage of time** is required before payment is due.
- **Contract asset:** A right to consideration that is **conditional on something other than time** (for example, completing a second performance obligation before you can bill the customer).
- **Contract liability (deferred revenue):** An obligation to transfer goods or services for which the entity has already received consideration (or an unconditional right to consideration).

**Worked example:** SoftwareCo delivers Product A (SSP $60,000) on 1 March and Product B (SSP $40,000) on 1 May. Under the contract, SoftwareCo cannot invoice the $100,000 total until **both** A and B are delivered.
- On 1 March (Product A delivered): Debit **Contract Asset $60,000**, Credit Revenue $60,000 (not Accounts Receivable, because billing is still conditional on delivering Product B).
- On 1 May (Product B delivered): Debit **Accounts Receivable $100,000**, Credit **Contract Asset $60,000**, Credit Revenue $40,000.

## 6. High-Frequency FAR Exam Traps

1. **Assurance-type vs service-type warranties:** An assurance warranty (product meets agreed specs) is a **cost accrual** under ASC 450, not a separate performance obligation. A separately priced or extended **service-type warranty** is a **separate performance obligation** recognized over the warranty period.
2. **Nonrefundable upfront fees:** Activation or setup fees generally do **not** transfer a distinct good or service; recognize them over the contract period (or renewal period if a material right exists).
3. **Bill-and-hold arrangements:** Revenue can be recognized before delivery only if the reason is substantive, the product is separately identified, ready for physical transfer, and the seller cannot use or redirect it.
4. **Over-time recognition (3 criteria):** Recognize revenue over time if **any one** holds: (a) customer simultaneously receives and consumes benefits, (b) entity creates/enhances an asset the customer controls, or (c) asset has **no alternative use** AND entity has an **enforceable right to payment** for performance completed to date.

Continue building your FAR edge with [FAR Exam Complete Guide](/blog/far-exam-complete-guide) and [US GAAP vs Ind AS: Key Differences](/blog/us-gaap-vs-ind-as-key-differences).

## Frequently asked questions

### What is the main difference between a principal and an agent under ASC 606?

A principal controls the specified good or service before it is transferred to the customer and recognizes gross revenue. An agent merely arranges for another party to provide the good or service and recognizes only its net fee or commission.

### How does a contract asset differ from an accounts receivable under ASC 606?

An accounts receivable is an unconditional right to payment where only the passage of time is required before payment is due. A contract asset is a conditional right to consideration that depends on fulfilling another performance obligation or condition before billing.

### When do you use expected value versus most likely amount for variable consideration?

Use expected value (probability-weighted average) when there are multiple possible outcomes or many similar contracts. Use most likely amount when a contract has only two possible outcomes, such as hitting or missing a single deadline bonus.

### How is a contract modification accounted for when added goods are distinct but priced below standalone selling price?

It is accounted for prospectively as a termination of the existing contract and creation of a new contract. Combine the remaining unrecognized revenue from the old contract with the new consideration and allocate the blended amount over the remaining units.

## Sources

- [FASB — ASC 606 Revenue from Contracts with Customers](https://asc.fasb.org/)
- [KPMG FRV — Handbook: Revenue Recognition (ASC 606)](https://kpmg.com/us/en/frv/reference-library/2024/handbook-revenue-recognition.html)
- [PwC Viewpoint — Revenue from Contracts with Customers Guide](https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/revenue_from_contrac/revenue_from_contrac_US/chapter_1_overview/11_overview.html)

## FAQPage JSON-LD

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the main difference between a principal and an agent under ASC 606?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A principal controls the specified good or service before it is transferred to the customer and recognizes gross revenue. An agent merely arranges for another party to provide the good or service and recognizes only its net fee or commission."
      }
    },
    {
      "@type": "Question",
      "name": "How does a contract asset differ from an accounts receivable under ASC 606?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "An accounts receivable is an unconditional right to payment where only the passage of time is required before payment is due. A contract asset is a conditional right to consideration that depends on fulfilling another performance obligation or condition before billing."
      }
    },
    {
      "@type": "Question",
      "name": "When do you use expected value versus most likely amount for variable consideration?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use expected value (probability-weighted average) when there are multiple possible outcomes or many similar contracts. Use most likely amount when a contract has only two possible outcomes, such as hitting or missing a single deadline bonus."
      }
    },
    {
      "@type": "Question",
      "name": "How is a contract modification accounted for when added goods are distinct but priced below standalone selling price?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It is accounted for prospectively as a termination of the existing contract and creation of a new contract. Combine the remaining unrecognized revenue from the old contract with the new consideration and allocate the blended amount over the remaining units."
      }
    }
  ]
}
</script>
```
