import { CODIFICATION, GASB, SEC, type TopicExtras } from "./types";

export const FAR_EXTRAS: Record<string, TopicExtras> = {
  "cash-receivables-and-bad-debts": {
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
  "income-taxes": {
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
  "accounting-changes-and-error-corrections": {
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
  "balance-sheet-and-income-statement-preparation": {
    traps: [
      "Discontinued operations go below income from continuing operations, net of their own tax. Don't add them back before computing tax on continuing operations.",
      "An item is current if it will be used or settled within one year or the operating cycle, whichever is longer.",
      "Unrealized gains on available-for-sale debt securities, foreign currency translation adjustments and pension remeasurements go to other comprehensive income, not net income.",
      "Short-term debt moves to noncurrent only if long-term refinancing is completed or agreed before the statements are issued.",
    ],
    related: ["conceptual-framework-and-financial-statement-presentation", "statement-of-cash-flows", "equity-and-earnings-per-share"],
    citations: [
      { label: "FASB ASC 205: Presentation of financial statements (205-20 discontinued operations)", href: CODIFICATION },
      { label: "FASB ASC 210: Balance sheet", href: CODIFICATION },
      { label: "FASB ASC 220: Income statement and comprehensive income", href: CODIFICATION },
    ],
  },
  "business-combinations-and-consolidations": {
    journalEntries: [
      {
        title: "Acquire 100% of a business for cash",
        lines: [
          ["Identifiable assets (at fair value)", "900,000", ""],
          ["Goodwill", "200,000", ""],
          ["Liabilities assumed (at fair value)", "", "100,000"],
          ["Cash", "", "1,000,000"],
        ],
        note: "Goodwill is the consideration paid less the fair value of the identifiable net assets (900,000 − 100,000 = 800,000).",
      },
    ],
    traps: [
      "Acquisition-related costs such as legal and advisory fees are expensed. Only debt or equity issue costs are treated differently.",
      "Contingent consideration is measured at fair value on the acquisition date and is part of the price paid.",
      "If the fair value of net assets exceeds the price, reassess the numbers first, then recognize a bargain purchase gain in earnings.",
      "Eliminate 100% of intra-entity balances and profits on consolidation, even when a noncontrolling interest exists.",
    ],
    related: ["intangible-assets-and-goodwill", "investments-debt-and-equity-securities"],
    citations: [
      { label: "FASB ASC 805: Business combinations", href: CODIFICATION },
      { label: "FASB ASC 810: Consolidation", href: CODIFICATION },
    ],
  },
  "conceptual-framework-and-financial-statement-presentation": {
    traps: [
      "Relevance and faithful representation are the fundamental characteristics. Comparability, verifiability, timeliness and understandability only enhance them.",
      "Materiality is part of relevance and is entity-specific: there is no single numeric threshold.",
      "Investments by owners and distributions to owners change equity but are never revenues, expenses, gains or losses.",
      "The Concepts Statements guide the FASB when it sets standards; they are not authoritative GAAP and don't override the Codification.",
    ],
    related: ["balance-sheet-and-income-statement-preparation", "revenue-recognition", "notes-subsequent-events-and-going-concern"],
    citations: [{ label: "FASB Statements of Financial Accounting Concepts (Concepts Statement No. 8)" }],
  },
  "current-liabilities-contingencies-and-commitments": {
    journalEntries: [
      {
        title: "Accrue a probable, estimable lawsuit loss",
        lines: [
          ["Loss from litigation", "50,000", ""],
          ["Estimated litigation liability", "", "50,000"],
        ],
        note: "When only a range is known and no amount is a better estimate, accrue the low end of the range and disclose the rest.",
      },
      {
        title: "Accrue an assurance-type warranty in the year of sale",
        lines: [
          ["Warranty expense", "8,000", ""],
          ["Warranty liability", "", "8,000"],
        ],
        note: "A warranty sold separately (service-type) is a separate performance obligation: defer the revenue instead.",
      },
    ],
    traps: [
      "Accrue a loss contingency only when it is probable and reasonably estimable. Reasonably possible losses are disclosed, remote ones usually ignored.",
      "Gain contingencies are not recognized until realized, though they may be disclosed.",
      "A guarantee is recognized at fair value at inception, even if a loss on it is not probable.",
      "An asset retirement obligation is recorded at fair value, with the same amount added to the asset's carrying amount.",
    ],
    related: ["revenue-recognition", "notes-subsequent-events-and-going-concern", "long-term-debt"],
    citations: [
      { label: "FASB ASC 450: Contingencies", href: CODIFICATION },
      { label: "FASB ASC 460: Guarantees", href: CODIFICATION },
      { label: "FASB ASC 410: Asset retirement and environmental obligations", href: CODIFICATION },
    ],
  },
  "equity-and-earnings-per-share": {
    journalEntries: [
      {
        title: "Buy back shares (cost method)",
        lines: [
          ["Treasury stock", "30,000", ""],
          ["Cash", "", "30,000"],
        ],
        note: "Reselling above cost credits additional paid-in capital: there is never a gain or loss on treasury stock.",
      },
      {
        title: "Small stock dividend (under 20–25% of shares)",
        lines: [
          ["Retained earnings (at fair value)", "60,000", ""],
          ["Common stock (at par)", "", "10,000"],
          ["Additional paid-in capital", "", "50,000"],
        ],
        note: "A large stock dividend is recorded at par value instead.",
      },
    ],
    traps: [
      "Stock dividends and splits are applied retroactively in the weighted-average share count, as if they happened at the start of the earliest period shown.",
      "Subtract cumulative preferred dividends for the year in basic EPS whether or not they were declared.",
      "Leave antidilutive securities out of diluted EPS.",
      "Under the treasury stock method, options are dilutive only when the average market price is above the exercise price.",
    ],
    related: ["long-term-debt", "balance-sheet-and-income-statement-preparation"],
    citations: [
      { label: "FASB ASC 505: Equity", href: CODIFICATION },
      { label: "FASB ASC 260: Earnings per share", href: CODIFICATION },
      { label: "FASB ASC 718: Compensation, stock compensation", href: CODIFICATION },
    ],
  },
  "governmental-accounting": {
    journalEntries: [
      {
        title: "Record the adopted budget in the General Fund",
        lines: [
          ["Estimated revenues", "1,000,000", ""],
          ["Appropriations", "", "950,000"],
          ["Budgetary fund balance", "", "50,000"],
        ],
        note: "Budgetary accounts are reversed at year-end; they never appear in the financial statements.",
      },
      {
        title: "Encumber a purchase order",
        lines: [
          ["Encumbrances", "20,000", ""],
          ["Budgetary fund balance — reserved for encumbrances", "", "20,000"],
        ],
        note: "When the goods arrive, reverse the encumbrance and record the expenditure at the actual invoice amount.",
      },
    ],
    traps: [
      "Governmental funds use modified accrual and the current financial resources focus; the government-wide statements use full accrual.",
      "Buying a capital asset in a governmental fund is an expenditure. The asset appears only in the government-wide statements.",
      "Property tax revenue belongs to the year it was levied for, and in governmental funds only if collected in time to pay that year's bills (generally within 60 days).",
      "Proprietary and fiduciary funds use full accrual in their own fund statements.",
    ],
    related: ["not-for-profit-accounting", "conceptual-framework-and-financial-statement-presentation"],
    citations: [{ label: "GASB Statement No. 34 (reporting model) and No. 54 (fund balance)", href: GASB }],
  },
  "intangible-assets-and-goodwill": {
    traps: [
      "Research and development costs are expensed as incurred, unless the item has an alternative future use or was acquired in a business combination.",
      "Goodwill and indefinite-lived intangibles are not amortized; they are tested for impairment at least once a year. Private companies may elect to amortize goodwill.",
      "A goodwill impairment is the amount by which a reporting unit's carrying amount exceeds its fair value, capped at the goodwill balance.",
      "For internal-use software, capitalize costs only in the application development stage. Preliminary-project and post-implementation costs are expensed.",
      "Crypto assets within the scope of ASU 2023-08 are measured at fair value, with changes in net income.",
    ],
    related: ["business-combinations-and-consolidations", "property-plant-and-equipment"],
    citations: [
      { label: "FASB ASC 350: Intangibles, goodwill and other", href: CODIFICATION },
      { label: "FASB ASC 730: Research and development", href: CODIFICATION },
    ],
  },
  inventory: {
    journalEntries: [
      {
        title: "Write inventory down to net realizable value (FIFO)",
        lines: [
          ["Cost of goods sold (or loss on inventory write-down)", "4,000", ""],
          ["Inventory", "", "4,000"],
        ],
        note: "A write-down is not reversed in a later year under US GAAP, even if prices recover.",
      },
    ],
    traps: [
      "FIFO and average cost use lower of cost and net realizable value. LIFO and the retail method still use lower of cost or market, with the ceiling and floor.",
      "Goods shipped FOB shipping point belong to the buyer while in transit; FOB destination, to the seller.",
      "Consigned goods stay in the consignor's inventory, even though they sit in the consignee's store.",
      "An overstated ending inventory overstates this year's income and understates next year's by the same amount: the error corrects itself after two years.",
    ],
    related: ["revenue-recognition", "cash-receivables-and-bad-debts", "accounting-changes-and-error-corrections"],
    citations: [{ label: "FASB ASC 330: Inventory", href: CODIFICATION }],
  },
  "investments-debt-and-equity-securities": {
    journalEntries: [
      {
        title: "Mark an available-for-sale debt security up to fair value",
        lines: [
          ["Fair value adjustment — available-for-sale", "5,000", ""],
          ["Unrealized holding gain — other comprehensive income", "", "5,000"],
        ],
        note: "For trading securities the same gain goes to net income instead.",
      },
      {
        title: "Equity method: share of income, then a dividend",
        lines: [
          ["Investment in associate", "30,000", ""],
          ["Equity in earnings of associate", "", "30,000"],
          ["Cash", "8,000", ""],
          ["Investment in associate", "", "8,000"],
        ],
        note: "Dividends from an equity-method investee reduce the investment; they are not income.",
      },
    ],
    traps: [
      "Debt securities: trading to net income, available-for-sale to other comprehensive income, held-to-maturity at amortized cost.",
      "Equity securities without significant influence go to fair value through net income. There is no available-for-sale category for equity.",
      "Owning 20–50% of the voting stock suggests significant influence, but the facts can override that presumption either way.",
      "Credit losses on available-for-sale debt go through an allowance, limited to the amount fair value is below amortized cost.",
    ],
    related: ["business-combinations-and-consolidations", "long-term-debt", "cash-receivables-and-bad-debts"],
    citations: [
      { label: "FASB ASC 320: Investments, debt securities", href: CODIFICATION },
      { label: "FASB ASC 321: Investments, equity securities", href: CODIFICATION },
      { label: "FASB ASC 323: Investments, equity method and joint ventures", href: CODIFICATION },
    ],
  },
  leases: {
    journalEntries: [
      {
        title: "Lessee: start of a lease (finance or operating)",
        lines: [
          ["Right-of-use asset", "45,000", ""],
          ["Lease liability", "", "45,000"],
        ],
        note: "Both lease types go on the balance sheet. The difference is the expense pattern afterwards.",
      },
    ],
    traps: [
      "A finance lease shows interest plus amortization; an operating lease shows one straight-line lease cost, even though both carry a right-of-use asset.",
      "Any one of the five criteria makes it a finance lease: ownership transfers, a purchase option the lessee is reasonably certain to exercise, a major part of the economic life, present value of payments substantially all of fair value, or a specialized asset.",
      "Use the rate implicit in the lease if it is readily determinable; otherwise the lessee's incremental borrowing rate.",
      "Leases of 12 months or less with no purchase option the lessee is reasonably certain to exercise can be kept off the balance sheet by election.",
    ],
    related: ["long-term-debt", "property-plant-and-equipment"],
    citations: [{ label: "FASB ASC 842: Leases", href: CODIFICATION }],
  },
  "long-term-debt": {
    journalEntries: [
      {
        title: "Issue bonds at a discount",
        lines: [
          ["Cash", "95,000", ""],
          ["Discount on bonds payable", "5,000", ""],
          ["Bonds payable", "", "100,000"],
        ],
        note: "The discount is a contra-liability, amortized into interest expense over the life of the bonds.",
      },
    ],
    traps: [
      "Interest expense under the effective interest method is the carrying amount times the market rate; the cash paid is the face amount times the stated rate.",
      "Debt issue costs reduce the carrying amount of the debt. They are not recorded as an asset.",
      "A gain or loss on early extinguishment is the difference between the price paid and the carrying amount, reported in income.",
      "When bonds are sold between interest dates, the buyer pays the accrued interest and gets it back on the next interest date.",
    ],
    related: ["leases", "investments-debt-and-equity-securities", "equity-and-earnings-per-share"],
    citations: [
      { label: "FASB ASC 470: Debt", href: CODIFICATION },
      { label: "FASB ASC 835-30: Imputation of interest", href: CODIFICATION },
    ],
  },
  "not-for-profit-accounting": {
    journalEntries: [
      {
        title: "Receive a gift restricted to a program",
        lines: [
          ["Cash", "25,000", ""],
          ["Contribution revenue — with donor restrictions", "", "25,000"],
        ],
      },
      {
        title: "Spend it on the program: release the restriction",
        lines: [
          ["Net assets with donor restrictions — released", "25,000", ""],
          ["Net assets without donor restrictions — released", "", "25,000"],
        ],
        note: "The program expense itself is always reported in net assets without donor restrictions.",
      },
    ],
    traps: [
      "There are two classes of net assets: with donor restrictions and without. Board designations don't make net assets restricted.",
      "Unconditional promises to give are revenue when made. Conditional promises wait until the barrier is overcome.",
      "Contributed services are recognized only if they need specialized skills or create or enhance a nonfinancial asset.",
      "Every not-for-profit presents an analysis of expenses by both nature and function (program, management and general, fundraising).",
    ],
    related: ["governmental-accounting", "conceptual-framework-and-financial-statement-presentation"],
    citations: [{ label: "FASB ASC 958: Not-for-profit entities", href: CODIFICATION }],
  },
  "notes-subsequent-events-and-going-concern": {
    traps: [
      "If the condition existed at the balance sheet date, adjust the statements. If it arose afterwards, disclose it when significant.",
      "SEC filers evaluate subsequent events up to the date the statements are issued; other entities up to the date they are available to be issued, and disclose that date.",
      "Management's going concern evaluation looks one year beyond the date the statements are issued (or available to be issued).",
      "Don't claim related-party transactions were on arm's-length terms unless that can be substantiated.",
    ],
    related: ["current-liabilities-contingencies-and-commitments", "conceptual-framework-and-financial-statement-presentation"],
    citations: [
      { label: "FASB ASC 855: Subsequent events", href: CODIFICATION },
      { label: "FASB ASC 205-40: Going concern", href: CODIFICATION },
      { label: "FASB ASC 850: Related party disclosures", href: CODIFICATION },
    ],
  },
  "property-plant-and-equipment": {
    journalEntries: [
      {
        title: "Sell equipment at a loss",
        lines: [
          ["Cash", "12,000", ""],
          ["Accumulated depreciation", "30,000", ""],
          ["Loss on sale of equipment", "3,000", ""],
          ["Equipment", "", "45,000"],
        ],
        note: "Bring depreciation up to the date of sale first, then compare the proceeds with the carrying amount (45,000 − 30,000 = 15,000).",
      },
    ],
    traps: [
      "Capitalize every cost of getting the asset ready for use: freight, installation, testing. Training staff is expensed.",
      "Capitalized interest is the avoidable interest on the weighted-average accumulated expenditures, never more than the interest actually incurred.",
      "Impairment of assets held for use: first test recoverability with undiscounted cash flows, then measure the loss as carrying amount minus fair value. It is never reversed.",
      "In a nonmonetary exchange with commercial substance, recognize the gain or loss in full.",
    ],
    related: ["intangible-assets-and-goodwill", "leases", "statement-of-cash-flows"],
    citations: [
      { label: "FASB ASC 360: Property, plant and equipment", href: CODIFICATION },
      { label: "FASB ASC 835-20: Capitalization of interest", href: CODIFICATION },
      { label: "FASB ASC 845: Nonmonetary transactions", href: CODIFICATION },
    ],
  },
  "revenue-recognition": {
    journalEntries: [
      {
        title: "Customer pays a 12-month subscription in advance",
        lines: [
          ["Cash", "12,000", ""],
          ["Contract liability", "", "12,000"],
        ],
      },
      {
        title: "Each month, as the service is provided",
        lines: [
          ["Contract liability", "1,000", ""],
          ["Revenue", "", "1,000"],
        ],
        note: "A contract liability (deferred revenue) unwinds as the performance obligation is satisfied over time.",
      },
    ],
    traps: [
      "Allocate the transaction price on relative standalone selling prices, not on the prices listed in the contract.",
      "Include variable consideration only to the extent a significant reversal is not probable (the constraint).",
      "A receivable is an unconditional right to payment; a contract asset still depends on something other than the passage of time.",
      "An agent records only its commission (net); a principal that controls the goods records gross revenue.",
    ],
    related: ["current-liabilities-contingencies-and-commitments", "cash-receivables-and-bad-debts", "inventory"],
    citations: [
      { label: "FASB ASC 606: Revenue from contracts with customers", href: CODIFICATION },
      { label: "FASB ASC 340-40: Contract costs", href: CODIFICATION },
    ],
  },
  "sec-reporting-segments-and-interim-reporting": {
    traps: [
      "A segment is reportable if it meets any 10% test: revenue, the absolute amount of profit or loss, or assets.",
      "Keep adding segments until the reportable ones cover at least 75% of external revenue.",
      "Interim periods are part of the year (the integral view): income tax uses the estimated annual effective rate.",
      "A Form 8-K is generally due within four business days of the event.",
    ],
    related: ["balance-sheet-and-income-statement-preparation", "equity-and-earnings-per-share"],
    citations: [
      { label: "FASB ASC 280: Segment reporting", href: CODIFICATION },
      { label: "FASB ASC 270: Interim reporting", href: CODIFICATION },
      { label: "SEC filings and forms", href: SEC },
    ],
  },
  "statement-of-cash-flows": {
    traps: [
      "Under US GAAP, interest paid, interest received and dividends received are operating; dividends paid are financing.",
      "Noncash investing and financing activities, such as buying equipment with a note, are disclosed separately, not in the statement's totals.",
      "Restricted cash is included with cash and cash equivalents in the beginning and ending balances.",
      "Under the indirect method, subtract gains and add losses on investing items: their cash belongs in investing activities.",
    ],
    related: ["balance-sheet-and-income-statement-preparation", "property-plant-and-equipment", "investments-debt-and-equity-securities"],
    citations: [{ label: "FASB ASC 230: Statement of cash flows", href: CODIFICATION }],
  },
};
