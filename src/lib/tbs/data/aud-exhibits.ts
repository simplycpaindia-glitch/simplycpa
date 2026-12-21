import type { Simulation } from "../types";
import { num, pick, row } from "../build";

const ASSERTION = ["Existence", "Completeness", "Valuation", "Rights and obligations", "Cutoff", "Presentation"] as const;
const OPINION = ["Unmodified", "Qualified", "Adverse", "Disclaimer"] as const;

export const audExhibitSimulations: Simulation[] = [
  {
    slug: "inventory-count-workpaper-aud",
    subject: "aud",
    topic: "evidence-types-and-procedures",
    title: "Inventory count workpaper",
    format: "classification",
    minutes: 18,
    scenario: ["You observed the December 31 inventory count at Tarrant Supply. Use the count sheet, the warehouse notes and the subsequent receiving log."],
    exhibits: [
      {
        title: "Count sheet extract",
        table: {
          head: ["Tag", "SKU", "Count qty", "Book qty", "Location"],
          rows: [
            ["441", "BR-20", "120", "120", "Aisle 4"],
            ["442", "BR-21", "18", "40", "Aisle 4"],
            ["443", "CX-09", "0", "25", "Aisle 7 — empty bin"],
            ["444", "LM-02", "60", "60", "Receiving dock"],
          ],
        },
      },
      {
        title: "Observer notes",
        text: [
          "Tag 442: 22 units were in a quality-hold cage that the count team skipped.",
          "Tag 443: goods were shipped on December 30; the invoice is dated January 2.",
          "Tag 444: goods arrived December 31 at 16:40. The receiving report is dated January 2. The vendor invoice is dated December 30.",
        ],
      },
      {
        title: "Subsequent receiving log",
        table: {
          head: ["Date", "SKU", "Qty", "Vendor invoice date"],
          rows: [
            ["Jan 2", "LM-02", "60", "Dec 30"],
            ["Jan 3", "BR-21", "10", "Jan 3"],
          ],
        },
      },
    ],
    instructions: "For each item, select the assertion most at risk and the best next procedure.",
    columns: ["Item", "Assertion", "Next procedure"],
    rows: [
      row("Tag 442 quantity difference", [pick(ASSERTION, "Completeness"), pick(["Recount the hold cage", "Confirm the vendor", "Read the board minutes"] as const, "Recount the hold cage")], "Units on hold were omitted from the count, so inventory may be incomplete. Recount the cage."),
      row("Tag 443 empty bin and January invoice", [pick(ASSERTION, "Cutoff"), pick(["Trace the December 30 shipment to inventory relief", "Inspect the empty bin again", "Ask for a representation letter"] as const, "Trace the December 30 shipment to inventory relief")], "Goods left before year-end but were billed in January. Cutoff of sales and inventory is the risk."),
      row("Tag 444 goods on the dock at year-end", [pick(ASSERTION, "Cutoff"), pick(["Include the goods and the payable at December 31", "Wait until the January receiving report", "Treat as a consignment"] as const, "Include the goods and the payable at December 31")], "The goods were on hand at year-end and the vendor invoice is dated December 30, so both inventory and the payable belong in the December 31 statements."),
    ],
    takeaway: "A count difference is not automatically a valuation issue. Ask whether items were missed, shipped, or received around year-end, then pick the assertion that matches.",
    approach: [
      "Compare count quantity with book quantity.",
      "Read the observer notes before deciding the assertion.",
      "Use the subsequent log only to confirm timing.",
    ],
  },
  {
    slug: "materiality-and-misstatements-aud",
    subject: "aud",
    topic: "audit-planning-and-materiality",
    title: "Materiality and the summary of misstatements",
    format: "calculation",
    minutes: 16,
    scenario: ["The engagement team set materiality from the planning memo. Evaluate the uncorrected misstatements. Enter amounts in dollars."],
    exhibits: [
      {
        title: "Planning memo",
        table: {
          head: ["Item", "Amount"],
          rows: [
            ["Pretax income from continuing operations", "$4,000,000"],
            ["Overall materiality", "5% of pretax income"],
            ["Performance materiality", "75% of overall materiality"],
            ["Clearly trivial", "5% of overall materiality"],
          ],
        },
      },
      {
        title: "Uncorrected misstatements",
        table: {
          head: ["Item", "Income effect", "Balance-sheet effect"],
          rows: [
            ["Unrecorded payable", "Overstated $90,000", "Liabilities understated $90,000"],
            ["Inventory cutoff", "Overstated $70,000", "Inventory overstated $70,000"],
            ["Petty-cash shortage", "Overstated $1,200", "Cash overstated $1,200"],
          ],
        },
      },
    ],
    instructions: "Enter each computed amount. For the last row, enter 1 if the aggregate is material and 0 if it is not.",
    columns: ["Item", "Amount"],
    rows: [
      row("Overall materiality", num(200000), "5% × $4,000,000 = $200,000."),
      row("Performance materiality", num(150000), "75% × $200,000 = $150,000."),
      row("Clearly trivial threshold", num(10000), "5% × $200,000 = $10,000."),
      row("Aggregate uncorrected misstatement, ignoring clearly trivial items", num(160000), "$90,000 + $70,000 = $160,000. The $1,200 shortage is below $10,000."),
      row("Is the aggregate material? (1 = yes, 0 = no)", num(0), "$160,000 is below overall materiality of $200,000, so the aggregate is not material by itself. It is above performance materiality, so the team still evaluates it with qualitative factors."),
    ],
    takeaway: "Compute overall materiality first, then performance materiality and the clearly trivial threshold. Accumulate uncorrected misstatements that are not clearly trivial and compare the total with overall materiality.",
    approach: [
      "Apply the firm's percentages to pretax income.",
      "Drop items below the clearly trivial threshold.",
      "Add the remaining income effects and compare with overall materiality.",
    ],
  },
  {
    slug: "soc1-payroll-user-auditor",
    subject: "aud",
    topic: "attestation-and-soc-engagements",
    title: "Using a payroll SOC 1 report",
    format: "document-review",
    minutes: 16,
    scenario: ["You are the user auditor of Bellamy Co. Bellamy outsources payroll to Nimbus. Review the SOC 1 file."],
    exhibits: [
      {
        title: "SOC 1 Type 2 extract",
        text: [
          "Period: January 1, 2026 to September 30, 2026. Bellamy's year-end is December 31, 2026.",
          "Opinion: unmodified. Complementary user entity controls include review of the payroll register before funds are released.",
        ],
      },
      {
        title: "Bellamy payroll workpaper",
        table: {
          head: ["Procedure", "Done?"],
          rows: [
            ["Read the SOC 1 report and exceptions", "Yes"],
            ["Test Bellamy's review of the payroll register", "No"],
            ["Obtain a bridge letter for October–December", "No"],
          ],
        },
      },
    ],
    instructions: "Select the best conclusion for each point.",
    columns: ["Point", "Conclusion"],
    rows: [
      row("Can the team rely on the SOC 1 report alone for the full year?", pick(["Yes", "No"] as const, "No"), "The report ends September 30, and complementary user controls at Bellamy have not been tested."),
      row("Who tests review of the payroll register?", pick(["The user auditor at Bellamy", "The service auditor at Nimbus", "Neither"] as const, "The user auditor at Bellamy"), "Complementary user entity controls operate at Bellamy."),
      row("What covers October to December?", pick(["A bridge letter plus inquiry for the remaining gap", "A new SOC 3", "Nothing, because the opinion was unmodified"] as const, "A bridge letter plus inquiry for the remaining gap"), "The gap after the report period needs a bridge letter and consideration of the remaining days."),
    ],
    takeaway: "A SOC 1 Type 2 report helps the user auditor, but only for the period covered, and only if complementary user controls at the client are tested.",
    approach: [
      "Compare the report period with the client's year-end.",
      "List complementary user controls and whether the team tested them.",
      "Plan gap-period procedures.",
    ],
  },
  {
    slug: "going-concern-memo-aud",
    subject: "aud",
    topic: "related-parties-and-going-concern",
    title: "Going-concern engagement memo",
    format: "classification",
    minutes: 16,
    scenario: ["Read the engagement memo and the cash forecast. Decide what the conditions indicate and what the auditor should do next."],
    exhibits: [
      {
        title: "Engagement memo",
        text: [
          "The lender waived a covenant breach on November 30 for 90 days. Management's forecast shows a cash shortfall in February unless a new facility closes.",
          "The new facility is in negotiation. No commitment letter has been signed.",
        ],
      },
      {
        title: "Cash forecast extract",
        table: {
          head: ["Month", "Opening cash", "Net cash flow", "Closing cash"],
          rows: [
            ["December", "420,000", "(180,000)", "240,000"],
            ["January", "240,000", "(160,000)", "80,000"],
            ["February", "80,000", "(150,000)", "(70,000)"],
          ],
        },
      },
    ],
    instructions: "Select the best answer for each question.",
    columns: ["Question", "Answer"],
    rows: [
      row("Do the facts raise substantial doubt?", pick(["Yes", "No"] as const, "Yes"), "A near-term cash shortfall plus a temporary covenant waiver are conditions that raise substantial doubt."),
      row("Is an unsigned facility enough to alleviate the doubt?", pick(["Yes", "No"] as const, "No"), "Plans alleviate doubt only when it is probable they will be implemented and probable they will mitigate the conditions. An unsigned negotiation is not enough."),
      row("If substantial doubt remains after considering plans, and disclosure is adequate", pick(OPINION, "Unmodified"), "Adequate disclosure of remaining substantial doubt leads to an unmodified opinion with a going-concern section, not a qualification."),
    ],
    takeaway: "Substantial doubt is about conditions and events. Management's plans matter only when they are probable. Adequate disclosure of remaining doubt does not by itself change the opinion.",
    approach: [
      "Read the forecast for the first month cash goes negative.",
      "Ask whether the mitigating plan is committed.",
      "Separate the reporting consequence from the question of whether doubt exists.",
    ],
  },
  {
    slug: "confirmation-exceptions-aud",
    subject: "aud",
    topic: "audit-sampling",
    title: "Receivable confirmation exceptions",
    format: "calculation",
    minutes: 16,
    scenario: ["Positive confirmations were sent for a sample of receivables. Investigate the exceptions and project the misstatement. The sample was 40 items with a book value of $200,000 from a population of $2,000,000."],
    exhibits: [
      {
        title: "Confirmation log",
        table: {
          head: ["Customer", "Book", "Confirmed", "Explanation"],
          rows: [
            ["Northwind", "12,000", "12,000", "Agrees"],
            ["Contoso", "8,000", "5,000", "Payment mailed December 30; in transit"],
            ["Fabrikam", "6,500", "4,000", "Goods returned December 28; credit memo January 4"],
            ["Adventure", "9,000", "No reply", "Second request also unanswered"],
          ],
        },
      },
      {
        title: "Sample summary",
        table: {
          head: ["Item", "Amount"],
          rows: [
            ["Sample book value", "200,000"],
            ["Population book value", "2,000,000"],
            ["Known factual misstatement in the sample, excluding timing", "2,500"],
          ],
        },
      },
    ],
    instructions: "Enter amounts in dollars. For yes/no items enter 1 for yes and 0 for no.",
    columns: ["Item", "Answer"],
    rows: [
      row("Is the Contoso difference a misstatement?", num(0), "A payment in transit at year-end is a timing difference, not a misstatement, if cash was received shortly after year-end."),
      row("Fabrikam misstatement", num(2500), "The return happened before year-end, so receivables and sales are overstated by $2,500."),
      row("Projected misstatement using ratio projection", num(25000), "($2,500 / $200,000) × $2,000,000 = $25,000."),
      row("Must Adventure be treated as an exception until alternative procedures are done?", num(1), "A non-reply is not a confirmation. Alternative procedures are required."),
    ],
    takeaway: "Separate timing differences from misstatements. Project factual sample misstatements to the population, and follow up every non-reply.",
    approach: [
      "Classify each reply: agree, timing, exception, or non-reply.",
      "Only true misstatements go into the projection.",
      "Ratio projection is sample misstatement divided by sample book value, times population book value.",
    ],
  },
  {
    slug: "group-audit-component-memo",
    subject: "aud",
    topic: "group-audits-and-using-others-work",
    title: "Component auditor instruction memo",
    format: "document-review",
    minutes: 15,
    scenario: ["You are the group auditor of Harlow Corp. A component in another country is audited by a component auditor. Review the instruction memo and the component report."],
    exhibits: [
      {
        title: "Group instructions",
        text: [
          "Component materiality: $150,000. Report all misstatements above $7,500.",
          "The group team must be involved in the component auditor's risk assessment.",
        ],
      },
      {
        title: "Component auditor report",
        text: [
          "We audited the component using component materiality of $220,000, which we set from local statutory rules.",
          "We reported one uncorrected misstatement of $9,000.",
          "We did not discuss fraud risks with the group team.",
        ],
      },
    ],
    instructions: "Select whether each statement is acceptable.",
    columns: ["Statement", "Acceptable?"],
    rows: [
      row("Component materiality of $220,000", pick(["Yes", "No"] as const, "No"), "The group set $150,000. The component auditor cannot substitute a higher local figure."),
      row("Reporting the $9,000 misstatement", pick(["Yes", "No"] as const, "Yes"), "The threshold was $7,500, so $9,000 had to be reported."),
      row("No discussion of fraud risks with the group team", pick(["Yes", "No"] as const, "No"), "The group team must be involved in the component auditor's risk assessment, including fraud risks."),
    ],
    takeaway: "The group auditor sets component materiality and stays involved in risk assessment. A component auditor's local statutory figure does not replace the group instructions.",
    approach: [
      "Compare every number in the component report with the group instructions.",
      "Check involvement, not only the opinion.",
    ],
  },
  {
    slug: "audit-report-draft-review",
    subject: "aud",
    topic: "audit-reports",
    title: "Reviewing a draft audit report",
    format: "document-review",
    minutes: 15,
    scenario: ["The senior drafted an unmodified report on a nonissuer. Review the draft against the facts in the completion memo."],
    exhibits: [
      {
        title: "Completion memo",
        text: [
          "The financial statements are fairly presented. Substantial doubt about going concern remains, and the notes disclose it adequately.",
          "A justified departure from GAAP in the prior year was corrected, and the correction is disclosed.",
        ],
      },
      {
        title: "Draft report extract",
        text: [
          "[1] We conducted our audit in accordance with auditing standards generally accepted in the United States of America.",
          "[2] In our opinion, the financial statements present fairly, in all material respects...",
          "[3] The draft contains no going-concern section.",
          "[4] The draft says the auditor is responsible for preparing the financial statements.",
        ],
      },
    ],
    instructions: "Select whether each draft sentence is appropriate.",
    columns: ["Sentence", "Appropriate?"],
    rows: [
      row("[1] GAAS reference", pick(["Yes", "No"] as const, "Yes"), "A nonissuer report refers to US GAAS."),
      row("[2] Fair-presentation opinion", pick(["Yes", "No"] as const, "Yes"), "The memo says the statements are fairly presented."),
      row("[3] No going-concern section", pick(["Yes", "No"] as const, "No"), "Remaining substantial doubt with adequate disclosure requires a going-concern section."),
      row("[4] Auditor prepares the statements", pick(["Yes", "No"] as const, "No"), "Management is responsible for the financial statements."),
    ],
    takeaway: "An unmodified opinion can still need a going-concern section. Responsibility paragraphs stay with management.",
    approach: [
      "Read the completion memo first.",
      "Check each draft sentence against those facts.",
    ],
  },
];
