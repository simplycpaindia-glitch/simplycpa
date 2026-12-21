import type { Simulation } from "../types";
import { num, pick, row } from "../build";

export const regExhibitSimulations: Simulation[] = [
  {
    slug: "1040-income-extract-reg",
    subject: "reg",
    topic: "individual-taxation-gross-income",
    title: "Gross income from a Form 1040 extract",
    format: "calculation",
    minutes: 15,
    scenario: ["Compute gross income from the taxpayer's organizer. The problem states the rules to apply."],
    exhibits: [
      {
        title: "Organizer extract",
        table: {
          head: ["Item", "Amount ($)"],
          rows: [
            ["Wages", "70,000"],
            ["Municipal bond interest", "2,000"],
            ["Unemployment compensation", "4,000"],
            ["Child support received", "6,000"],
            ["Gift from a parent", "10,000"],
          ],
        },
      },
      {
        title: "Rules for this problem",
        text: ["Municipal bond interest, child support and gifts are excluded. Wages and unemployment compensation are included."],
      },
    ],
    instructions: "Enter dollar amounts.",
    columns: ["Item", "Amount ($)"],
    rows: [
      row("Included: wages", num(70000), "Wages are gross income."),
      row("Included: unemployment compensation", num(4000), "Unemployment compensation is gross income."),
      row("Gross income", num(74000), "70,000 + 4,000 = 74,000."),
    ],
    takeaway: "Start with every inflow, then exclude only the items the law leaves out. Municipal interest, child support and gifts are common exclusions.",
    approach: [
      "List each inflow.",
      "Apply the inclusion or exclusion rule.",
      "Add the included amounts.",
    ],
  },
  {
    slug: "basis-schedule-reg",
    subject: "reg",
    topic: "property-transactions-basis-and-cost-recovery",
    title: "Basis schedule for three assets",
    format: "calculation",
    minutes: 15,
    scenario: ["Compute the taxpayer's basis in each asset from the acquisition schedule."],
    exhibits: [
      {
        title: "Acquisition schedule",
        table: {
          head: ["Asset", "Facts"],
          rows: [
            ["Purchased equipment", "Cost $40,000, including $1,000 sales tax"],
            ["Gifted land", "Donor basis $25,000; FMV at gift $40,000"],
            ["Inherited shares", "Decedent basis $12,000; FMV at death $18,000"],
          ],
        },
      },
    ],
    instructions: "Enter dollar amounts. Use gain basis for the gift.",
    columns: ["Asset", "Basis ($)"],
    rows: [
      row("Purchased equipment", num(40000), "Cost basis includes sales tax already in the $40,000 cost."),
      row("Gifted land, gain basis", num(25000), "The donee takes the donor's basis for a later gain."),
      row("Inherited shares", num(18000), "Inherited property generally takes fair market value at death."),
    ],
    takeaway: "Purchase basis is cost. Gift basis for gain is carryover. Inherited basis generally steps to fair market value.",
    approach: [
      "Identify how each asset was acquired.",
      "Apply the matching basis rule.",
    ],
  },
  {
    slug: "c-corp-distribution-reg",
    subject: "reg",
    topic: "c-corporation-taxation",
    title: "C corporation cash distribution",
    format: "calculation",
    minutes: 14,
    scenario: ["A C corporation distributed cash. Classify the distribution using the earnings-and-profits exhibit."],
    exhibits: [
      {
        title: "E&P and basis",
        table: {
          head: ["Item", "Amount ($)"],
          rows: [
            ["Current E&P", "15,000"],
            ["Accumulated E&P", "10,000"],
            ["Shareholder stock basis", "8,000"],
            ["Cash distributed", "40,000"],
          ],
        },
      },
    ],
    instructions: "Enter dollar amounts.",
    columns: ["Item", "Amount ($)"],
    rows: [
      row("Dividend", num(25000), "Dividends come first from current and accumulated E&P: 15,000 + 10,000 = 25,000."),
      row("Return of capital", num(8000), "The next slice reduces basis to zero."),
      row("Capital gain", num(7000), "40,000 − 25,000 − 8,000 = 7,000."),
    ],
    takeaway: "A C corporation distribution is a dividend to the extent of E&P, then a return of capital, then capital gain.",
    approach: [
      "Apply E&P first.",
      "Then reduce basis.",
      "The remainder is capital gain.",
    ],
  },
  {
    slug: "contract-formation-reg",
    subject: "reg",
    topic: "business-law-contracts",
    title: "Offer, acceptance and the mailbox rule",
    format: "document-review",
    minutes: 14,
    scenario: ["Read the emails and decide whether a contract formed."],
    exhibits: [
      {
        title: "Email 1, March 1",
        text: ["Seller: I offer to sell the copier for $2,000. This offer is open until March 10."],
      },
      {
        title: "Email 2, March 4",
        text: ["Buyer: I accept, but only if you include a one-year service plan."],
      },
      {
        title: "Email 3, March 5",
        text: ["Seller: I accept your March 4 terms, including the service plan."],
      },
    ],
    instructions: "Select the best legal conclusion.",
    columns: ["Question", "Conclusion"],
    rows: [
      row("Was the March 4 email an acceptance?", pick(["Yes", "No"] as const, "No"), "Adding a service plan is a counteroffer, not an acceptance."),
      row("Did a contract form on March 5?", pick(["Yes", "No"] as const, "Yes"), "The seller accepted the buyer's counteroffer."),
      row("Was the original March 1 offer still open on March 4?", pick(["Yes", "No"] as const, "Yes"), "The offer was open until March 10, but the buyer did not accept it as made."),
    ],
    takeaway: "A reply that changes terms is a counteroffer. A contract forms when the other party accepts those new terms.",
    approach: [
      "Read each email in order.",
      "Ask whether the reply matches the offer exactly.",
    ],
  },
];
