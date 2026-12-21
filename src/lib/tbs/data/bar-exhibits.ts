import type { Simulation } from "../types";
import { num, pick, row } from "../build";

const HEDGE = ["Fair value hedge", "Cash flow hedge", "Net investment hedge", "Not a hedge"] as const;
export const barExhibitSimulations: Simulation[] = [
  {
    slug: "wacc-and-npv-bar",
    subject: "bar",
    topic: "financial-forecasting-and-projections",
    title: "WACC and a project NPV",
    format: "calculation",
    minutes: 18,
    scenario: [
      "Coastal Supply is evaluating a warehouse project. Use the capital-structure exhibit and the project cash flows. Enter rates as percentages to one decimal and amounts in dollars.",
    ],
    exhibits: [
      {
        title: "Capital structure",
        table: {
          head: ["Source", "Market value", "Cost"],
          rows: [
            ["Equity", "$6,000,000", "12%"],
            ["Debt", "$4,000,000", "6% pretax"],
            ["Tax rate", "25%", ""],
          ],
        },
      },
      {
        title: "Project cash flows",
        table: {
          head: ["Year", "Cash flow"],
          rows: [
            ["0", "(1,000,000)"],
            ["1", "400,000"],
            ["2", "400,000"],
            ["3", "500,000"],
          ],
        },
      },
    ],
    instructions: "Compute each figure. Use the after-tax cost of debt in WACC. Round present values to the nearest dollar.",
    columns: ["Item", "Answer"],
    rows: [
      row("After-tax cost of debt (%)", num(4.5, 0.05), "6% × (1 − 0.25) = 4.5%."),
      row("WACC (%)", num(9, 0.05), "Equity is 60% of $10,000,000 and debt is 40%. 0.60 × 12% + 0.40 × 4.5% = 9.0%."),
      row("Year-1 present value at 9%", num(366972, 2), "400,000 / 1.09 = 366,972."),
      row("Project NPV at 9%", num(89734, 5), "366,972 + 336,671 + 386,090 − 1,000,000 = 89,733, which rounds to 89,734 depending on intermediate rounding. Accept within $5."),
    ],
    takeaway: "WACC uses market-value weights and the after-tax cost of debt. Discount each project cash flow at WACC and subtract the initial outlay.",
    approach: [
      "Compute the after-tax cost of debt.",
      "Weight each source by market value.",
      "Discount the cash flows and subtract the initial investment.",
    ],
  },
  {
    slug: "ratio-pack-coastal-bar",
    subject: "bar",
    topic: "financial-statement-analysis",
    title: "Lender ratio pack",
    format: "calculation",
    minutes: 16,
    scenario: ["A lender asked for four ratios from Coastal Supply's year-end figures. Enter ratios to two decimal places, except days, which are whole numbers."],
    exhibits: [
      {
        title: "Year-end balances",
        table: {
          head: ["Item", "Amount ($)"],
          rows: [
            ["Cash", "80,000"],
            ["Accounts receivable", "220,000"],
            ["Inventory", "300,000"],
            ["Current liabilities", "250,000"],
            ["Sales (all on credit)", "1,460,000"],
            ["Cost of goods sold", "900,000"],
          ],
        },
      },
      {
        title: "Averages",
        text: ["Average receivables $200,000. Average inventory $280,000. Use 365 days."],
      },
    ],
    instructions: "Compute each ratio from the exhibits.",
    columns: ["Ratio", "Answer"],
    rows: [
      row("Current ratio", num(2.4, 0.01), "(80,000 + 220,000 + 300,000) / 250,000 = 2.40."),
      row("Quick ratio", num(1.2, 0.01), "(80,000 + 220,000) / 250,000 = 1.20."),
      row("Receivable days", num(50, 0.5), "200,000 / 1,460,000 × 365 = 50 days."),
      row("Inventory days", num(114, 0.5), "280,000 / 900,000 × 365 = 113.6, which rounds to 114 days."),
    ],
    takeaway: "Current ratio uses all current assets. Quick ratio leaves inventory out. Days ratios use average balances and the related flow: sales for receivables, cost of goods sold for inventory.",
    approach: [
      "Add current assets for the current ratio.",
      "Leave inventory out of the quick ratio.",
      "Use average balances for days.",
    ],
  },
  {
    slug: "fx-translation-pack-bar",
    subject: "bar",
    topic: "foreign-currency-translation",
    title: "Translating a foreign subsidiary",
    format: "calculation",
    minutes: 16,
    scenario: [
      "Harlow's euro subsidiary keeps its books in euro, its functional currency. Translate the accounts into dollars. Enter dollar amounts.",
    ],
    exhibits: [
      {
        title: "Subsidiary trial balance (euro)",
        table: {
          head: ["Account", "Euro"],
          rows: [
            ["Inventory", "100,000"],
            ["Equipment, net", "400,000"],
            ["Common stock", "200,000"],
            ["Sales", "500,000"],
            ["Depreciation", "40,000"],
          ],
        },
      },
      {
        title: "Rates",
        table: {
          head: ["Rate", "USD per euro"],
          rows: [
            ["Historical, stock issued and equipment acquired", "1.10"],
            ["Average for the year", "1.20"],
            ["Year-end current", "1.25"],
          ],
        },
      },
    ],
    instructions: "Translate each account. The current-rate method applies because the euro is the functional currency.",
    columns: ["Account", "USD"],
    rows: [
      row("Inventory", num(125000), "Assets use the current rate: 100,000 × 1.25 = 125,000."),
      row("Equipment, net", num(500000), "400,000 × 1.25 = 500,000."),
      row("Common stock", num(220000), "Equity accounts other than retained earnings use the historical rate: 200,000 × 1.10 = 220,000."),
      row("Sales", num(600000), "Income-statement accounts use the average rate: 500,000 × 1.20 = 600,000."),
      row("Depreciation", num(48000), "40,000 × 1.20 = 48,000."),
    ],
    takeaway: "When the local currency is the functional currency, assets and liabilities use the current rate, income-statement items use the average rate, and equity uses historical rates. The plug is the cumulative translation adjustment.",
    approach: [
      "Confirm the functional currency.",
      "Apply current, average or historical rates by account type.",
    ],
  },
  {
    slug: "hedge-designation-bar",
    subject: "bar",
    topic: "derivatives-and-hedge-accounting",
    title: "Hedge designation memo",
    format: "classification",
    minutes: 15,
    scenario: ["Treasury documented three derivatives. Classify each one from the memo and the exposure list."],
    exhibits: [
      {
        title: "Exposure list",
        table: {
          head: ["Exposure", "Detail"],
          rows: [
            ["Fixed-rate debt", "Fair value moves when market rates move"],
            ["Forecast euro purchase", "Highly probable in six months"],
            ["Net investment in euro subsidiary", "Translation exposure"],
          ],
        },
      },
      {
        title: "Treasury memo",
        text: [
          "Swap A converts the fixed-rate debt to floating.",
          "Forward B locks the dollar cost of the forecast euro purchase.",
          "Forward C hedges the net investment in the euro subsidiary.",
        ],
      },
    ],
    instructions: "Classify each derivative.",
    columns: ["Instrument", "Classification"],
    rows: [
      row("Swap A", pick(HEDGE, "Fair value hedge"), "Hedging the fair value of fixed-rate debt is a fair value hedge."),
      row("Forward B", pick(HEDGE, "Cash flow hedge"), "Hedging a forecast purchase is a cash flow hedge."),
      row("Forward C", pick(HEDGE, "Net investment hedge"), "Hedging a net investment in a foreign operation is a net investment hedge."),
    ],
    takeaway: "The hedged risk decides the hedge type: fair value of a recognized item, cash flows of a forecast transaction, or a net investment in a foreign operation.",
    approach: [
      "Identify the exposure first.",
      "Match the derivative to that exposure.",
    ],
  },
  {
    slug: "variance-pack-bar",
    subject: "bar",
    topic: "managerial-and-cost-accounting",
    title: "Materials and labor variances",
    format: "calculation",
    minutes: 16,
    scenario: ["The plant controller sent the standard-cost card and the November results. Enter unfavorable amounts as negative numbers."],
    exhibits: [
      {
        title: "Standard cost card, one unit",
        table: {
          head: ["Input", "Standard"],
          rows: [
            ["Direct materials", "3 kg at $4 per kg"],
            ["Direct labor", "2 hours at $15 per hour"],
          ],
        },
      },
      {
        title: "November results",
        table: {
          head: ["Item", "Actual"],
          rows: [
            ["Units produced", "1,000"],
            ["Materials purchased and used", "3,200 kg for $13,440"],
            ["Direct labor", "1,900 hours for $30,400"],
          ],
        },
      },
    ],
    instructions: "Enter each variance in dollars. Unfavorable is negative.",
    columns: ["Variance", "Amount ($)"],
    rows: [
      row("Materials price variance", num(-640), "Actual price $13,440 / 3,200 = $4.20. ($4.20 − $4.00) × 3,200 = $640 unfavorable."),
      row("Materials quantity variance", num(-800), "Standard quantity 3,000 kg. (3,200 − 3,000) × $4 = $800 unfavorable."),
      row("Labor rate variance", num(-1900), "Actual rate $30,400 / 1,900 = $16. ($16 − $15) × 1,900 = $1,900 unfavorable."),
      row("Labor efficiency variance", num(1500), "Standard hours 2,000. (1,900 − 2,000) × $15 = $1,500 favorable."),
    ],
    takeaway: "Price and rate variances use actual quantity. Quantity and efficiency variances use the standard price. Unfavorable means actual cost was higher than standard.",
    approach: [
      "Compute actual price and actual rate.",
      "Apply the four variance formulas.",
      "Sign unfavorable amounts as negative.",
    ],
  },
  {
    slug: "gov-reconciliation-bar",
    subject: "bar",
    topic: "government-wide-financial-statements",
    title: "From fund balance to net position",
    format: "calculation",
    minutes: 16,
    scenario: ["The city accountant started the reconciliation from governmental funds to governmental activities. Complete the missing amounts."],
    exhibits: [
      {
        title: "Fund statements",
        table: {
          head: ["Item", "Amount ($)"],
          rows: [
            ["Total fund balance, governmental funds", "5,000,000"],
            ["Capital assets, net", "20,000,000"],
            ["Long-term bonds payable", "8,000,000"],
            ["Unavailable property-tax revenue", "300,000"],
            ["Internal service fund net position (serves governmental departments)", "400,000"],
            ["Compensated absences", "200,000"],
          ],
        },
      },
    ],
    instructions: "Enter the reconciling amounts. Use a negative number for a deduction.",
    columns: ["Item", "Amount ($)"],
    rows: [
      row("Capital assets added", num(20000000), "Governmental funds do not report capital assets; government-wide statements do."),
      row("Bonds deducted", num(-8000000), "Long-term debt is a government-wide liability."),
      row("Unavailable revenue added", num(300000), "Unavailable revenue is deferred in the funds and recognized as revenue under full accrual when the receivable is recorded."),
      row("Internal service fund added", num(400000), "An internal service fund that serves governmental departments is included in governmental activities."),
      row("Compensated absences deducted", num(-200000), "Long-term compensated absences are accrued in governmental activities."),
      row("Net position of governmental activities", num(17500000), "5,000,000 + 20,000,000 − 8,000,000 + 300,000 + 400,000 − 200,000 = 17,500,000."),
    ],
    takeaway: "The reconciliation adds capital assets, subtracts long-term liabilities, reverses fund-only deferrals, and brings in internal service funds that serve governmental activities.",
    approach: [
      "Start with governmental fund balance.",
      "Add and subtract each reconciling item.",
      "Check the total.",
    ],
  },
  {
    slug: "forecast-build-bar",
    subject: "bar",
    topic: "financial-forecasting-and-projections",
    title: "Building a simple sales forecast",
    format: "calculation",
    minutes: 14,
    scenario: ["Management asked for next year's sales and gross profit from the planning exhibits."],
    exhibits: [
      {
        title: "This year",
        table: {
          head: ["Item", "Amount"],
          rows: [
            ["Unit sales", "50,000"],
            ["Selling price", "$20"],
            ["Unit variable cost", "$12"],
          ],
        },
      },
      {
        title: "Next year assumptions",
        text: ["Unit sales rise 10%. Selling price rises 5%. Unit variable cost stays $12."],
      },
    ],
    instructions: "Enter amounts in dollars or units as the row requires.",
    columns: ["Item", "Answer"],
    rows: [
      row("Next year unit sales", num(55000), "50,000 × 1.10 = 55,000."),
      row("Next year selling price", num(21), "20 × 1.05 = 21."),
      row("Next year sales", num(1155000), "55,000 × 21 = 1,155,000."),
      row("Next year gross profit", num(495000), "55,000 × (21 − 12) = 495,000."),
    ],
    takeaway: "Build the forecast from units and price, then compute gross profit from the new unit contribution.",
    approach: [
      "Apply the volume change.",
      "Apply the price change.",
      "Multiply units by the new contribution.",
    ],
  },
];
