/**
 * Optional structured blocks for a topic page, shown under the study notes:
 * worked journal entries, common exam traps, related topics and references.
 * Keyed by "subject/topic-slug". Original SimplyCPA writing; references are
 * pointers to the free official source, never copied text.
 */
export type JournalEntry = {
  title: string;
  /** Account, debit, credit. Leave the unused side empty. */
  lines: [account: string, debit: string, credit: string][];
  note?: string;
};

export type TopicExtras = {
  journalEntries?: JournalEntry[];
  traps?: string[];
  /** Topic slugs in the same section. */
  related?: string[];
  citations?: { label: string; href?: string }[];
};

const CODIFICATION = "https://asc.fasb.org/";

const EXTRAS: Record<string, TopicExtras> = {
  "far/cash-receivables-and-bad-debts": {
    journalEntries: [
      {
        title: "Record the estimate of credit losses (allowance method)",
        lines: [
          ["Bad debt expense", "12,000", ""],
          ["Allowance for credit losses", "", "12,000"],
        ],
        note: "The expense is recognized in the period of the sale, before any account is known to be bad.",
      },
      {
        title: "Write off a specific customer account",
        lines: [
          ["Allowance for credit losses", "3,000", ""],
          ["Accounts receivable", "", "3,000"],
        ],
        note: "A write-off changes neither net receivables nor expense under the allowance method.",
      },
      {
        title: "Recover an account written off earlier",
        lines: [
          ["Accounts receivable", "1,000", ""],
          ["Allowance for credit losses", "", "1,000"],
          ["Cash", "1,000", ""],
          ["Accounts receivable", "", "1,000"],
        ],
        note: "Reinstate the receivable first, then record the collection.",
      },
    ],
    traps: [
      "Under the balance sheet (aging) approach, the calculation gives the ending allowance, not the expense. Work out the expense as the plug after write-offs and recoveries.",
      "Write-offs reduce both receivables and the allowance, so net realizable value does not change.",
      "Compensating balances that legally restrict cash are disclosed, and classified as noncurrent when tied to long-term borrowings.",
      "Postdated checks received and IOUs from employees are receivables, not cash.",
    ],
    related: ["inventory", "revenue-recognition", "conceptual-framework-and-financial-statement-presentation"],
    citations: [
      { label: "FASB ASC 305: Cash and cash equivalents", href: CODIFICATION },
      { label: "FASB ASC 310: Receivables", href: CODIFICATION },
      { label: "FASB ASC 326: Financial instruments, credit losses", href: CODIFICATION },
    ],
  },
  "far/income-taxes": {
    journalEntries: [
      {
        title: "Tax expense with a deferred tax liability",
        lines: [
          ["Income tax expense", "30,000", ""],
          ["Income taxes payable", "", "24,000"],
          ["Deferred tax liability", "", "6,000"],
        ],
        note: "Expense = current tax (payable) + change in deferred taxes. Here tax depreciation ran ahead of book depreciation.",
      },
      {
        title: "Valuation allowance against a deferred tax asset",
        lines: [
          ["Income tax expense", "5,000", ""],
          ["Valuation allowance for deferred tax asset", "", "5,000"],
        ],
        note: "Needed when it is more likely than not (over 50%) that some of the asset will not be realized.",
      },
    ],
    traps: [
      "Measure deferred taxes at the enacted rate for the year the difference reverses, not today's rate and not a proposed rate.",
      "Permanent differences (such as municipal bond interest or fines) never create deferred taxes; they only explain why the effective rate differs.",
      "Under US GAAP all deferred tax assets and liabilities are noncurrent on the balance sheet.",
      "A net operating loss carryforward creates a deferred tax asset; check whether it needs a valuation allowance.",
    ],
    related: ["accounting-changes-and-error-corrections", "balance-sheet-and-income-statement-preparation"],
    citations: [{ label: "FASB ASC 740: Income taxes", href: CODIFICATION }],
  },
  "far/accounting-changes-and-error-corrections": {
    journalEntries: [
      {
        title: "Correct a prior-year understatement of depreciation (found this year)",
        lines: [
          ["Retained earnings (opening balance)", "7,500", ""],
          ["Deferred tax liability", "2,500", ""],
          ["Accumulated depreciation", "", "10,000"],
        ],
        note: "An error from an earlier year is a prior-period adjustment to opening retained earnings, net of tax. Assumes a 25% tax rate.",
      },
    ],
    traps: [
      "A change in estimate is prospective: no restatement and no opening retained earnings adjustment.",
      "A change in depreciation method is treated as a change in estimate effected by a change in principle, so it is also prospective.",
      "A change in principle is retrospective: restate prior periods shown and adjust the opening retained earnings of the earliest period.",
      "Correcting an error from a prior year always goes through opening retained earnings, never this year's income.",
    ],
    related: ["income-taxes", "balance-sheet-and-income-statement-preparation"],
    citations: [{ label: "FASB ASC 250: Accounting changes and error corrections", href: CODIFICATION }],
  },
};

export function topicExtras(subject: string, topic: string): TopicExtras | undefined {
  return EXTRAS[`${subject}/${topic}`];
}
