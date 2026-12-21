import type { Simulation } from "../types";
import { num, pick, row } from "../build";

export const tcpExhibitSimulations: Simulation[] = [
  {
    slug: "form-1040-extract-tcp",
    subject: "tcp",
    topic: "individual-tax-planning-strategies",
    title: "Planning from a Form 1040 extract",
    format: "calculation",
    minutes: 16,
    scenario: [
      "Asha, a single filer, asked whether a year-end retirement contribution would help. Use the extract and the planning note. The scenario gives every limit you need.",
    ],
    exhibits: [
      {
        title: "Form 1040 extract",
        table: {
          head: ["Line", "Amount ($)"],
          rows: [
            ["Wages", "92,000"],
            ["Taxable interest", "1,200"],
            ["Traditional IRA deduction already claimed", "0"],
            ["Standard deduction used", "Yes"],
          ],
        },
      },
      {
        title: "Planning note",
        text: [
          "Asha is 41, covered by a workplace plan, and her modified AGI is below the phase-out for a deductible traditional IRA contribution.",
          "The deductible traditional IRA limit for the year is $7,000.",
          "She can also contribute $4,000 to a Roth IRA only if she does not deduct a traditional IRA contribution. She wants the larger current deduction.",
        ],
      },
    ],
    instructions: "Enter dollar amounts. For yes/no, enter 1 for yes and 0 for no.",
    columns: ["Item", "Answer"],
    rows: [
      row("Maximum deductible traditional IRA contribution", num(7000), "The note gives a $7,000 limit and says she is below the phase-out."),
      row("AGI after that contribution, ignoring other adjustments", num(86200), "Wages 92,000 + interest 1,200 − 7,000 = 86,200."),
      row("Should she choose the Roth instead if she wants the larger current deduction?", num(0), "A Roth contribution is not deductible. The traditional contribution gives the current deduction."),
    ],
    takeaway: "A deductible traditional IRA contribution reduces AGI. A Roth contribution does not. Use the limit given in the problem.",
    approach: [
      "Read the coverage and phase-out facts.",
      "Apply the stated limit.",
      "Compare current deduction, not future tax-free growth, because the question asks for the current deduction.",
    ],
  },
  {
    slug: "c-corp-m1-tcp",
    subject: "tcp",
    topic: "c-corporation-tax-compliance",
    title: "Book-to-tax reconciliation for a C corporation",
    format: "calculation",
    minutes: 16,
    scenario: ["Pinecrest Inc. needs taxable income from book income. Use the book income statement and the permanent and temporary differences."],
    exhibits: [
      {
        title: "Book income",
        table: {
          head: ["Item", "Amount ($)"],
          rows: [
            ["Book income before tax", "400,000"],
            ["Federal income tax expense", "70,000"],
            ["Municipal bond interest", "8,000"],
            ["Meals (book expense)", "10,000"],
            ["Tax depreciation in excess of book", "15,000"],
          ],
        },
      },
      {
        title: "Tax rules for this problem",
        text: ["Municipal bond interest is excluded. Only 50% of meals is deductible. Tax depreciation exceeds book depreciation by $15,000."],
      },
    ],
    instructions: "Enter dollar amounts.",
    columns: ["Item", "Amount ($)"],
    rows: [
      row("Add back federal income tax expense", num(70000), "Federal income tax is not deductible."),
      row("Subtract municipal bond interest", num(8000), "The interest is in book income and excluded from taxable income."),
      row("Add back nondeductible meals", num(5000), "Half of $10,000 is nondeductible."),
      row("Subtract excess tax depreciation", num(15000), "Tax depreciation is higher, so taxable income is lower."),
      row("Taxable income", num(452000), "400,000 + 70,000 − 8,000 + 5,000 − 15,000 = 452,000."),
    ],
    takeaway: "Start with book income, add back federal tax and nondeductible expenses, subtract exempt income, and adjust for depreciation differences.",
    approach: [
      "List each book-tax difference.",
      "Decide whether it increases or decreases taxable income.",
      "Apply the adjustments to book income.",
    ],
  },
  {
    slug: "s-corp-basis-tcp",
    subject: "tcp",
    topic: "s-corporation-planning",
    title: "S corporation stock basis",
    format: "calculation",
    minutes: 15,
    scenario: ["Ravi owns 100% of an S corporation. Compute ending stock basis from the basis rollforward."],
    exhibits: [
      {
        title: "Basis rollforward",
        table: {
          head: ["Item", "Amount ($)"],
          rows: [
            ["Beginning stock basis", "40,000"],
            ["Ordinary business income", "25,000"],
            ["Tax-exempt income", "3,000"],
            ["Nondeductible expenses", "2,000"],
            ["Cash distribution", "50,000"],
          ],
        },
      },
    ],
    instructions: "Enter dollar amounts. Basis cannot go below zero.",
    columns: ["Item", "Amount ($)"],
    rows: [
      row("Basis after income items", num(68000), "40,000 + 25,000 + 3,000 = 68,000."),
      row("Basis after nondeductible expenses", num(66000), "68,000 − 2,000 = 66,000."),
      row("Tax-free distribution", num(50000), "The $50,000 distribution is within basis."),
      row("Ending stock basis", num(16000), "66,000 − 50,000 = 16,000."),
    ],
    takeaway: "Increase S corporation stock basis for income, including tax-exempt income, then decrease it for nondeductible expenses and distributions. Basis stops at zero.",
    approach: [
      "Start with beginning basis.",
      "Add income items.",
      "Subtract nondeductible expenses, then distributions.",
    ],
  },
  {
    slug: "partnership-basis-tcp",
    subject: "tcp",
    topic: "partnership-planning",
    title: "Partner outside basis",
    format: "calculation",
    minutes: 15,
    scenario: ["Meera is a partner. Compute ending outside basis from the K-1 extract and the liability note."],
    exhibits: [
      {
        title: "K-1 extract",
        table: {
          head: ["Item", "Amount ($)"],
          rows: [
            ["Beginning outside basis", "30,000"],
            ["Ordinary income", "12,000"],
            ["Cash distribution", "8,000"],
          ],
        },
      },
      {
        title: "Liability note",
        text: ["Meera's share of partnership liabilities rose from $10,000 to $14,000 during the year. Beginning basis already includes the $10,000 share."],
      },
    ],
    instructions: "Enter dollar amounts.",
    columns: ["Item", "Amount ($)"],
    rows: [
      row("Increase for liability share", num(4000), "14,000 − 10,000 = 4,000."),
      row("Basis after income and liabilities", num(46000), "30,000 + 12,000 + 4,000 = 46,000."),
      row("Ending outside basis", num(38000), "46,000 − 8,000 = 38,000."),
    ],
    takeaway: "A partner's outside basis increases for income and for an increase in the share of liabilities, and decreases for distributions.",
    approach: [
      "Compute the liability change.",
      "Add income and the liability increase.",
      "Subtract the distribution.",
    ],
  },
  {
    slug: "gift-basis-tcp",
    subject: "tcp",
    topic: "estate-and-gift-tax-planning",
    title: "Gift and inheritance basis",
    format: "calculation",
    minutes: 14,
    scenario: ["Two transfers happened this year. Use the transfer schedule."],
    exhibits: [
      {
        title: "Transfer schedule",
        table: {
          head: ["Asset", "Donor basis", "FMV at transfer", "How acquired"],
          rows: [
            ["Land A", "80,000", "120,000", "Gift"],
            ["Land B", "90,000", "70,000", "Inherited"],
          ],
        },
      },
    ],
    instructions: "Enter dollar amounts.",
    columns: ["Item", "Amount ($)"],
    rows: [
      row("Donee's basis in Land A for a later sale at a gain", num(80000), "Gift basis for gain is the donor's basis."),
      row("Heir's basis in Land B", num(70000), "Inherited property generally takes a fair-market-value basis at death."),
    ],
    takeaway: "Gift basis carries over for gain. Inherited basis generally steps to fair market value at death.",
    approach: [
      "Identify gift versus inheritance.",
      "Apply the matching basis rule.",
    ],
  },
  {
    slug: "like-kind-boot-tcp",
    subject: "tcp",
    topic: "property-transactions-advanced-planning",
    title: "Like-kind exchange with boot",
    format: "calculation",
    minutes: 15,
    scenario: ["A taxpayer exchanged business real property. Use the exchange worksheet. Like-kind exchange treatment applies."],
    exhibits: [
      {
        title: "Exchange worksheet",
        table: {
          head: ["Item", "Amount ($)"],
          rows: [
            ["Adjusted basis of property given up", "200,000"],
            ["FMV of property given up", "320,000"],
            ["Cash boot received", "20,000"],
            ["FMV of like-kind property received", "300,000"],
          ],
        },
      },
    ],
    instructions: "Enter dollar amounts.",
    columns: ["Item", "Amount ($)"],
    rows: [
      row("Realized gain", num(120000), "Amount realized 300,000 + 20,000 − 200,000 = 120,000."),
      row("Recognized gain", num(20000), "Recognized gain is the lesser of realized gain and boot received: 20,000."),
      row("Basis of property received", num(200000), "Basis given up 200,000 − boot 20,000 + gain recognized 20,000 = 200,000."),
    ],
    takeaway: "Boot causes recognition of the lesser of realized gain and boot. Basis in the new property keeps the deferred gain.",
    approach: [
      "Compute realized gain.",
      "Recognize gain up to boot.",
      "Roll the deferred gain into the new basis.",
    ],
  },
  {
    slug: "entity-choice-tcp",
    subject: "tcp",
    topic: "entity-choice-and-structuring",
    title: "Choosing an entity from a planning memo",
    format: "classification",
    minutes: 14,
    scenario: ["Three founders described their goals. Match each founder to the entity that best fits, using the comparison chart."],
    exhibits: [
      {
        title: "Comparison chart",
        table: {
          head: ["Feature", "C corporation", "S corporation", "Partnership"],
          rows: [
            ["Owners", "Unlimited", "Up to 100 eligible shareholders", "Two or more"],
            ["Tax", "Entity-level tax", "Pass-through, one class of stock", "Pass-through, special allocations allowed"],
            ["Self-employment", "Wages only", "Wages only", "Generally yes for general partners"],
          ],
        },
      },
      {
        title: "Founder goals",
        text: [
          "Founder 1 wants outside investors, including a corporation, and plans to retain earnings.",
          "Founder 2 wants pass-through taxation and has 12 individual US shareholders.",
          "Founder 3 wants special allocations of depreciation to one partner.",
        ],
      },
    ],
    instructions: "Select the best entity.",
    columns: ["Founder", "Entity"],
    rows: [
      row("Founder 1", pick(["C corporation", "S corporation", "Partnership"] as const, "C corporation"), "A corporate shareholder cannot own S corporation stock, and retained earnings fit a C corporation."),
      row("Founder 2", pick(["C corporation", "S corporation", "Partnership"] as const, "S corporation"), "Twelve eligible individuals can own an S corporation and receive pass-through treatment."),
      row("Founder 3", pick(["C corporation", "S corporation", "Partnership"] as const, "Partnership"), "Special allocations are a partnership feature."),
    ],
    takeaway: "Entity choice follows the owners, the tax regime and whether special allocations are needed.",
    approach: [
      "Read each founder's constraint.",
      "Eliminate entities that cannot meet it.",
    ],
  },
];
