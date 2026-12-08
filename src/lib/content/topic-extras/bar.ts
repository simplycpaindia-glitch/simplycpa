import { CODIFICATION, GASB, SEC, type TopicExtras } from "./types";

export const BAR_EXTRAS: Record<string, TopicExtras> = {
  "business-combinations-advanced": {
    traps: [
      "In a step acquisition, remeasure the previously held interest to fair value on the date control is obtained and recognize the gain or loss in earnings.",
      "Once control exists, buying or selling shares without losing control is an equity transaction: no gain or loss and no change to goodwill.",
      "Losing control triggers derecognition and a gain or loss, with any retained interest measured at fair value.",
      "A variable interest entity is consolidated by its primary beneficiary: the party with both the power to direct the key activities and the obligation to absorb significant losses or the right to significant benefits.",
    ],
    related: ["foreign-currency-translation", "public-company-reporting-topics"],
    citations: [
      { label: "FASB ASC 805: Business combinations", href: CODIFICATION },
      { label: "FASB ASC 810: Consolidation (including variable interest entities)", href: CODIFICATION },
    ],
  },
  "data-analytics-for-accounting": {
    traps: [
      "Descriptive analytics says what happened, diagnostic why, predictive what will happen, and prescriptive what to do about it.",
      "Correlation isn't causation: a strong relationship between two measures doesn't show one drives the other.",
      "Pick the chart by the question: lines for trends over time, bars for comparing categories, scatter plots for relationships.",
      "Check data quality (completeness, accuracy, consistency, timeliness) before any analysis; bad inputs give confident wrong answers.",
    ],
    related: ["financial-statement-analysis", "financial-forecasting-and-projections"],
  },
  "derivatives-and-hedge-accounting": {
    journalEntries: [
      {
        title: "Cash flow hedge: effective gain on the hedging instrument",
        lines: [
          ["Derivative asset", "6,000", ""],
          ["Other comprehensive income", "", "6,000"],
        ],
        note: "The amount is reclassified to earnings when the hedged transaction affects earnings, in the same line item.",
      },
    ],
    traps: [
      "Every derivative is on the balance sheet at fair value.",
      "Fair value hedge: changes in the derivative and in the hedged item both go to earnings, so they offset.",
      "Cash flow hedge: changes in the derivative go to other comprehensive income until the forecasted transaction affects earnings.",
      "Hedge accounting needs formal documentation at inception; it can't be applied after the fact.",
    ],
    related: ["foreign-currency-translation", "financial-statement-analysis"],
    citations: [{ label: "FASB ASC 815: Derivatives and hedging", href: CODIFICATION }],
  },
  "employee-benefit-plan-accounting": {
    traps: [
      "The balance sheet shows the funded status: the projected benefit obligation minus plan assets at fair value.",
      "Net periodic pension cost: service cost, plus interest cost, minus expected return on plan assets, plus amortization of prior service cost and of gains or losses.",
      "Only service cost goes in operating income; the other components are presented outside it.",
      "Actuarial gains and losses go first to other comprehensive income and are amortized only when they exceed the corridor (10% of the larger of the obligation and plan assets).",
    ],
    related: ["stock-compensation", "public-company-reporting-topics"],
    citations: [{ label: "FASB ASC 715: Compensation, retirement benefits", href: CODIFICATION }],
  },
  "financial-forecasting-and-projections": {
    traps: [
      "Net present value is the better guide when projects compete; internal rate of return can mislead with unusual cash flows or different project sizes.",
      "Payback ignores the time value of money and anything after the payback point.",
      "Contribution margin is sales minus variable costs; break-even units are fixed costs divided by contribution margin per unit.",
      "Sunk costs are irrelevant to the decision; opportunity costs are relevant even though they never appear in the accounts.",
    ],
    related: ["financial-statement-analysis", "data-analytics-for-accounting"],
  },
  "financial-statement-analysis": {
    traps: [
      "DuPont: return on equity = profit margin × asset turnover × equity multiplier.",
      "Paying a current liability with cash raises a current ratio above 1 and lowers one below 1.",
      "Days sales outstanding uses receivables and revenue; days inventory uses inventory and cost of goods sold.",
      "A favorable variance isn't automatically good news: price and quantity variances can offset each other.",
    ],
    related: ["financial-forecasting-and-projections", "data-analytics-for-accounting"],
  },
  "foreign-currency-translation": {
    journalEntries: [
      {
        title: "Payable in a foreign currency: exchange rate rises before payment",
        lines: [
          ["Foreign currency transaction loss", "2,000", ""],
          ["Accounts payable", "", "2,000"],
        ],
        note: "Remeasure foreign-currency monetary items at each balance sheet date; the gain or loss goes to net income.",
      },
    ],
    traps: [
      "Translation (current rate method) puts the adjustment in other comprehensive income; remeasurement (temporal method) puts it in net income.",
      "Use remeasurement when the foreign entity's books aren't kept in its functional currency, for example when its functional currency is the US dollar.",
      "Under the current rate method, assets and liabilities use the current rate, income items the average rate, and equity historical rates.",
      "A highly inflationary economy (about 100% cumulative over three years) means remeasuring as if the functional currency were the reporting currency.",
    ],
    related: ["derivatives-and-hedge-accounting", "business-combinations-advanced"],
    citations: [{ label: "FASB ASC 830: Foreign currency matters", href: CODIFICATION }],
  },
  "government-wide-financial-statements": {
    traps: [
      "Government-wide statements use the economic resources focus and full accrual, including capital assets and long-term debt.",
      "Fiduciary activities are left out of the government-wide statements entirely.",
      "Internal service funds are usually folded into governmental activities in the government-wide statements.",
      "The statement of activities shows net (expense) revenue by function: expenses minus program revenues.",
    ],
    related: ["governmental-fund-accounting"],
    citations: [{ label: "GASB Statement No. 34: Basic financial statements and MD&A", href: GASB }],
  },
  "governmental-fund-accounting": {
    journalEntries: [
      {
        title: "Levy property taxes in the General Fund",
        lines: [
          ["Property taxes receivable", "500,000", ""],
          ["Allowance for uncollectible taxes", "", "10,000"],
          ["Revenues — property taxes", "", "490,000"],
        ],
        note: "Amounts not expected to be collected soon enough to pay the year's bills are deferred inflows instead of revenue.",
      },
    ],
    traps: [
      "Debt proceeds in a governmental fund are an other financing source, not a liability of the fund.",
      "Repaying debt principal in a debt service fund is an expenditure.",
      "Interfund transfers are other financing sources and uses; interfund loans are receivables and payables.",
      "Fund balance is classified as nonspendable, restricted, committed, assigned and unassigned. Only the General Fund reports positive unassigned balance.",
    ],
    related: ["government-wide-financial-statements"],
    citations: [{ label: "GASB Statement No. 54: Fund balance reporting", href: GASB }],
  },
  "lease-accounting-lessor": {
    traps: [
      "A sales-type lease lets the lessor recognize selling profit at commencement; a direct financing lease defers any profit.",
      "A lease that meets none of the five criteria is still direct financing if the payments plus a residual value guaranteed by a third party come to substantially all of the asset's fair value, and collection is probable.",
      "In an operating lease, the lessor keeps the asset on its books, depreciates it, and recognizes lease income straight-line.",
      "The lessor's net investment includes the present value of the lease payments and of any unguaranteed residual value.",
    ],
    related: ["revenue-for-specific-industries", "business-combinations-advanced"],
    citations: [{ label: "FASB ASC 842-30: Leases, lessor", href: CODIFICATION }],
  },
  "public-company-reporting-topics": {
    traps: [
      "For diluted EPS with several securities, rank them from most to least dilutive and add them one at a time, stopping when the next one would be antidilutive.",
      "Sarbanes-Oxley section 302 covers the CEO and CFO certifications in each periodic report; section 404 covers management's report on internal control (and auditor attestation for accelerated filers).",
      "Form 10-K and 10-Q deadlines depend on filer status: large accelerated filers have the shortest deadlines.",
      "Regulation S-K governs the non-financial disclosures; Regulation S-X the form and content of the financial statements.",
    ],
    related: ["stock-compensation", "employee-benefit-plan-accounting", "business-combinations-advanced"],
    citations: [
      { label: "FASB ASC 260: Earnings per share", href: CODIFICATION },
      { label: "SEC Regulations S-K and S-X", href: SEC },
    ],
  },
  "revenue-for-specific-industries": {
    traps: [
      "Under the cost-to-cost input method, progress is costs to date divided by total estimated costs; an expected loss on the whole contract is recognized immediately.",
      "A functional license (such as software) is a right to use, recognized at a point in time; a symbolic license (such as a brand) is a right to access, recognized over time.",
      "If the seller has a right or obligation to repurchase the asset (a forward or call option), the customer hasn't obtained control: it's a lease or a financing, not a sale.",
      "A contract modification that adds distinct goods at their standalone selling price is a separate contract.",
    ],
    related: ["lease-accounting-lessor", "stock-compensation"],
    citations: [{ label: "FASB ASC 606: Revenue from contracts with customers", href: CODIFICATION }],
  },
  "stock-compensation": {
    journalEntries: [
      {
        title: "Recognize a year's compensation cost on stock options",
        lines: [
          ["Compensation expense", "40,000", ""],
          ["Additional paid-in capital — stock options", "", "40,000"],
        ],
        note: "Grant-date fair value is spread over the service (vesting) period; equity-classified awards aren't remeasured later.",
      },
    ],
    traps: [
      "Equity-classified awards are measured once, at grant-date fair value. Liability-classified awards, such as cash-settled appreciation rights, are remeasured every reporting date.",
      "A failed service or performance condition reverses cost already recognized; a market condition that isn't met does not.",
      "Forfeitures can be estimated up front or accounted for as they occur, by policy election.",
      "Excess tax benefits and deficiencies go through income tax expense in the income statement.",
    ],
    related: ["public-company-reporting-topics", "employee-benefit-plan-accounting"],
    citations: [{ label: "FASB ASC 718: Compensation, stock compensation", href: CODIFICATION }],
  },
  "managerial-and-cost-accounting": {
    journalEntries: [
      {
        title: "Close underapplied overhead to cost of goods sold",
        lines: [
          ["Cost of goods sold", "14,000", ""],
          ["Manufacturing overhead", "", "14,000"],
        ],
        note: "Actual overhead exceeded the overhead applied with the predetermined rate. If the amount is material, prorate it across work in process, finished goods and cost of goods sold instead.",
      },
    ],
    traps: [
      "Absorption and variable costing differ only in fixed manufacturing overhead; variable selling costs are period costs under both.",
      "When inventory grows, absorption-costing income is higher than variable-costing income by the fixed overhead deferred in the extra units.",
      "The high-low method uses the highest and lowest activity levels, not the highest and lowest costs.",
      "Price and rate variances use actual quantity; quantity and efficiency variances use standard price and the standard quantity allowed for actual output.",
      "Joint costs and other sunk costs are irrelevant to a sell-or-process-further decision.",
    ],
    related: ["financial-forecasting-and-projections", "financial-statement-analysis", "economic-concepts-and-risk-management"],
  },
  "economic-concepts-and-risk-management": {
    traps: [
      "A change in a good's own price moves along the demand curve; it doesn't shift the curve.",
      "Raising the price of a product with elastic demand lowers total revenue; with inelastic demand it raises revenue.",
      "Strengths and weaknesses are internal; opportunities and threats are external.",
      "The current COSO ERM framework (2017) has five components and 20 principles; the 2004 cube with eight components is superseded.",
      "Unexpected inflation helps borrowers with fixed-rate debt and hurts lenders.",
    ],
    related: ["financial-forecasting-and-projections", "derivatives-and-hedge-accounting", "managerial-and-cost-accounting"],
    citations: [
      { label: "COSO: Enterprise Risk Management — Integrating with Strategy and Performance (2017)", href: "https://www.coso.org/" },
      { label: "US Bureau of Labor Statistics: Consumer Price Index", href: "https://www.bls.gov/cpi/" },
      { label: "Board of Governors of the Federal Reserve System: Monetary policy", href: "https://www.federalreserve.gov/monetarypolicy.htm" },
    ],
  },
};
