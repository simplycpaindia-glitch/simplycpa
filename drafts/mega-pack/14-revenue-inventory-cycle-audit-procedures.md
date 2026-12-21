---
title: "Revenue & Inventory Cycle Audit Procedures (AUD)"
meta_description: "Master revenue and inventory cycle audit procedures for CPA AUD: map existence, completeness, cutoff, and valuation assertions to concrete substantive tests."
url: /blog/revenue-inventory-cycle-audit-procedures
slug: revenue-inventory-cycle-audit-procedures
target_query: "revenue cycle audit procedures assertions"
last_reviewed: 2026-12-21
canonical: https://www.simplycpa.in/blog/revenue-inventory-cycle-audit-procedures
redirects_from: []
draft_type: new
status: draft (not published)
---
# Revenue & Inventory Cycle Audit Procedures (AUD)

**Short answer:** On CPA AUD, **transaction-cycle questions** almost always test one core skill: **matching a management assertion to the exact audit procedure that tests it**. Remember the universal directional rule:
- **Vouching** (accounting records → source documents) tests **Existence / Occurrence** (overstatement risk).
- **Tracing** (source documents → accounting records) tests **Completeness** (understatement risk).

Search data on SimplyCPA shows that audit assertions and balance sheet audit procedures generate thousands of monthly impressions — because candidates know the assertion names in theory but struggle when a Task-Based Simulation hands them shipping documents, AR confirmations, and inventory count tags.

**On this page**

1. The directional testing rule (Vouching vs Tracing)
2. Revenue & Accounts Receivable cycle: assertions → procedures
3. Inventory & Warehousing cycle: assertions → procedures
4. Key segregation of duties (ARC) in both cycles
5. Worked CPA AUD TBS-style mini scenarios

## 1. The Directional Testing Rule

Every revenue or inventory procedure starts with knowing **which direction** you are moving:

| Direction | Audit Term | Assertion Tested | Risk Addressed |
|---|---|---|---|
| **Ledger / Journal → Source Document** (e.g., Sales Journal → Bill of Lading) | **Vouching** | **Occurrence / Existence** | Overstatement (fictitious sales or phantom inventory) |
| **Source Document → Ledger / Journal** (e.g., Bill of Lading → Sales Journal) | **Tracing** | **Completeness** | Understatement (unrecorded sales or omitted inventory) |

For a deeper drill on directional testing, see [Vouching vs Tracing](/blog/vouching-vs-tracing) and [Management Assertions in Auditing](/blog/management-assertions-in-auditing).

## 2. Revenue & Accounts Receivable Cycle Procedures

Revenue carries a **presumed fraud risk** under AU-C 240 and PCAOB AS 2401 — specifically, the risk of **overstating revenue** through premature recognition or fictitious sales.

| Assertion | Primary Risk | Best Audit Procedures |
|---|---|---|
| **Existence / Occurrence** | Fictitious sales or non-existent AR | 1. Send **positive AR confirmations** to customers.<br>2. **Vouch** entries in the sales journal back to **shipping documents (bills of lading)** and customer purchase orders.<br>3. Inspect **subsequent cash receipts** after year-end (best alternative procedure when confirmations go unanswered!). |
| **Completeness** | Shipped goods never billed or recorded | **Trace** prenumbered **shipping documents (bills of lading)** forward to **sales invoices** and the **sales journal**; account for numerical sequence of shipping docs. |
| **Cutoff** | Next year's sales pulled into this year (or vice versa) | Inspect shipping documents for several days **before and after year-end**; compare shipping dates and FOB terms (**FOB Shipping Point** vs **FOB Destination**) against the date recorded in the sales journal. |
| **Valuation & Allocation** | Overstated AR due to inadequate allowance for credit losses | 1. Review the **aged AR trial balance** and recalculate the allowance.<br>2. Inspect **subsequent cash collections** and credit memos issued after year-end.<br>3. Compare bad debt expense ratios against prior years and industry peers. |
| **Rights & Obligations** | Pledged or factored receivables hidden | Read loan agreements and board minutes; confirm terms with lenders to verify whether AR is **pledged or assigned** as collateral (requires footnote disclosure). |

**Quick confirmation reminder:** **Positive confirmations** ask the customer to reply whether the balance is right or wrong (stronger evidence; mandatory when risk is high or balances are large). **Negative confirmations** ask for a reply only if the customer disagrees — permissible only when risk of material misstatement is **low**, there are **many small homogeneous balances**, and the exception rate is expected to be very low. See [Audit Confirmations Explained](/blog/audit-confirmations-explained).

## 3. Inventory & Warehousing Cycle Procedures

Because physical inventory directly drives **Cost of Goods Sold** and **Gross Margin**, **observing the physical inventory count** is a **presumed mandatory procedure** whenever inventory is material (AU-C 501 / AS 2510).

| Assertion | Primary Risk | Best Audit Procedures |
|---|---|---|
| **Existence** | Counting phantom inventory or double-counting | **Observe** the physical count; select items from the **perpetual inventory records / final inventory listing** and **vouch** them to the physical warehouse floor (floor check). |
| **Completeness** | Leaving goods out of final inventory count | Select physical items on the **warehouse floor**, make **independent test counts**, and **trace** them into the client's **count sheets** and final **inventory compilation**. |
| **Rights & Obligations** | Including **consigned-in** goods (owned by others) or excluding **consigned-out** goods | Inquire about consigned goods; inspect **consignment agreements** and shipping/receiving contracts; confirm **inventory held at third-party public warehouses** directly with the custodian. |
| **Valuation & Allocation** | Obsolete, damaged, or slow-moving stock valued above NRV (or market) | 1. During physical observation, look for **dusty, rusted, or damaged** stock.<br>2. Review **inventory turnover / aging reports**.<br>3. Compare inventory unit costs to **subsequent selling prices** after year-end to test **Lower of Cost and Net Realizable Value (LCNRV)**! |
| **Cutoff** | Recording goods in inventory without recording the related AP (or vice versa) | Record the **last receiving report number** and **last shipping document number** on the count date; verify receiving reports around year-end against purchase invoices and AP ledger. |

Review inventory valuation mechanics in [Lower of Cost and Net Realizable Value](/blog/lower-of-cost-and-net-realizable-value).

## 4. Segregation of Duties (ARC) in Revenue & Inventory

Remember **ARC** — separate **A**uthorization, **R**ecordkeeping, and **C**ustody:
- **Revenue cycle:** The **credit department** approves credit (**Authorization**); **accounts receivable / accounting** posts customer ledgers (**Recordkeeping**); the **treasurer / mailroom / cashier** handles cash receipts (**Custody**). Never let the AR clerk open mail or approve credit memos (classic **lapping** fraud risk!).
- **Inventory cycle:** **Purchasing** issues purchase orders (**Authorization**); **cost accounting / general ledger** maintains perpetual records (**Recordkeeping**); the **warehouse** holds physical goods (**Custody**).

## 5. Worked TBS-Style Mini Scenarios

1. **Scenario:** An auditor notices a spike in December sales followed by unusually large sales returns in January.
   - **What is happening?** Likely **channel stuffing** or improper **cutoff** (recording fake or premature year-end sales).
   - **Best procedure:** Inspect **credit memos issued after year-end** and perform **sales cutoff testing** on late-December shipping documents.
2. **Scenario:** Client holds $800,000 of inventory at an outside public warehouse (15% of total assets).
   - **Best procedure:** Obtain **written confirmation** directly from the public warehouse custodian. Because the amount is significant, also consider **observing a physical count** at the warehouse or obtaining a **SOC 1 Type 2 report** on the warehouse's controls.

Continue building your AUD command with [Tests of Controls vs Substantive Procedures](/blog/tests-of-controls-vs-substantive-procedures) and [Analytical Procedures in Auditing](/blog/analytical-procedures-in-auditing).

## Frequently asked questions

### How do you test the completeness assertion for revenue in an audit?

Trace a sample of prenumbered shipping documents (bills of lading) forward to sales invoices and the sales journal, and account for the numerical sequence of shipping documents to verify that every shipment was billed and recorded.

### What is the best alternative procedure when a customer does not reply to a positive AR confirmation?

Inspect subsequent cash receipts received from the customer after year-end, along with supporting shipping documents (bills of lading) and customer purchase orders to verify the receivable existed at year-end.

### Which direction do you test during a physical inventory count for existence vs completeness?

To test existence, select items from the inventory listing or perpetual records and vouch them to the physical warehouse floor. To test completeness, select physical items on the warehouse floor and trace your test counts into the client's final inventory compilation.

### How does an auditor test the valuation assertion for inventory?

Look for obsolete or damaged goods during the physical count, analyze slow-moving inventory turnover reports, and compare carrying cost to subsequent selling prices after year-end to verify inventory is stated at the lower of cost and net realizable value (or market for LIFO/retail).

## Sources

- [AICPA — AU-C Section 501 (Audit Evidence—Specific Considerations) & AU-C Section 505 (External Confirmations)](https://us.aicpa.org/research/standards/auditattest/clarifiedsas)
- [PCAOB — AS 2510 (Auditing Inventories) & AS 2310 (The Auditor's Use of Confirmation)](https://pcaobus.org/oversight/standards/auditing-standards)
- [AICPA — Uniform CPA Examination Blueprints (AUD)](https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam)

## FAQPage JSON-LD

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do you test the completeness assertion for revenue in an audit?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Trace a sample of prenumbered shipping documents (bills of lading) forward to sales invoices and the sales journal, and account for the numerical sequence of shipping documents to verify that every shipment was billed and recorded."
      }
    },
    {
      "@type": "Question",
      "name": "What is the best alternative procedure when a customer does not reply to a positive AR confirmation?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Inspect subsequent cash receipts received from the customer after year-end, along with supporting shipping documents (bills of lading) and customer purchase orders to verify the receivable existed at year-end."
      }
    },
    {
      "@type": "Question",
      "name": "Which direction do you test during a physical inventory count for existence vs completeness?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "To test existence, select items from the inventory listing or perpetual records and vouch them to the physical warehouse floor. To test completeness, select physical items on the warehouse floor and trace your test counts into the client's final inventory compilation."
      }
    },
    {
      "@type": "Question",
      "name": "How does an auditor test the valuation assertion for inventory?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Look for obsolete or damaged goods during the physical count, analyze slow-moving inventory turnover reports, and compare carrying cost to subsequent selling prices after year-end to verify inventory is stated at the lower of cost and net realizable value (or market for LIFO/retail)."
      }
    }
  ]
}
</script>
```
