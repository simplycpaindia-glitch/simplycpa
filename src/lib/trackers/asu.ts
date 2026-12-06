/**
 * FASB Accounting Standards Updates (ASUs) issued in 2025 and 2026, GASB Statements now
 * taking effect, and FASB proposals still open. Every title, issue date and effective date
 * below was read on the FASB, GASB or Financial Accounting Foundation pages on the
 * `ASU_CHECKED` date. "What changes" is our plain-English summary of FASB's own news release.
 *
 * When FASB issues a new ASU: add it at the top of its year, re-read the effective-dates
 * page, and update ASU_CHECKED. See docs/PULSE-WORKFLOW.md for the sourcing rule.
 */

export const ASU_CHECKED = "2026-12-06";

export const FASB_ASU_LIST = "https://www.fasb.org/standards/accounting-standard-updates";
export const FASB_EFFECTIVE_DATES = "https://www.fasb.org/standards/accounting-standard-updated-effective-date";
export const FASB_NEWS = "https://www.fasb.org/news-and-meetings/in-the-news";
export const GASB_PRONOUNCEMENTS = "https://www.gasb.org/standards-and-guidance/pronouncements";
export const AICPA_WHAT_IS_TESTED = "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam";

const pdf = (id: string) => `https://www.fasb.org/Page/Document?pdf=ASU%20${id}.pdf`;
const news = (slug: string) => `https://www.fasb.org/news-and-meetings/in-the-news/${slug}`;

export type ExamSection = "FAR" | "BAR" | "AUD" | "REG" | "TCP" | "ISC";

export type Asu = {
  /** e.g. "2025-06" */
  id: string;
  title: string;
  /** Month FASB issued it, as FASB lists it. */
  issued: string;
  /** FASB's effective-date wording, shortened but not reinterpreted. */
  effective: string;
  /**
   * First calendar year a calendar-year public business entity applies it in its annual
   * statements. Used only to group the calendar view; null when effective on issue.
   */
  firstYearPbe: number | null;
  /** Same, for entities other than public business entities, when different. */
  firstYearOthers?: number;
  earlyAdoption: string;
  changes: string[];
  /** Which exam sections the topic sits in, and one line on why it matters. */
  sections: ExamSection[];
  examNote: string;
  links: { label: string; url: string }[];
  /** Our own pages on the topic. */
  related: { label: string; href: string }[];
};

export const ASUS_2026: Asu[] = [
  {
    id: "2026-03",
    title: "Fair Value Measurement (Topic 820): Investment Companies with Equity Securities Subject to Contractual Sale Restrictions",
    issued: "September 2026",
    effective: "All entities: annual periods beginning after 15 December 2027, and interim periods within them.",
    firstYearPbe: 2028,
    earlyAdoption: "Permitted on any date on or after the issue date.",
    changes: [
      "An exception to Topic 820 for investment companies within Topic 946 (for example, mutual funds).",
      "A contractual restriction on selling an equity security must now be considered when such a company measures the security's fair value.",
      "The company must disclose the amount of the discount attributable to the restriction.",
      "Every other entity keeps the general rule: a contractual sale restriction is a feature of the holder, not the asset, and does not reduce fair value.",
    ],
    sections: ["FAR", "BAR"],
    examNote:
      "The general ASC 820 rule (restrictions that belong to the holder are ignored) is the testable point. This update is a narrow exception for investment companies only.",
    links: [
      { label: "ASU 2026-03 (FASB, PDF)", url: pdf("2026-03") },
      { label: "FASB news release, 9 September 2026", url: news("fasb-issues-standard-to-improve-investment-company-fair-value-reporting-425456") },
    ],
    related: [
      { label: "Fair value Level 1, 2 and 3", href: "/blog/fair-value-hierarchy-level-1-2-3" },
      { label: "FAR: investments", href: "/cpa/far/investments-debt-and-equity-securities" },
    ],
  },
  {
    id: "2026-02",
    title: "Environmental Credits and Environmental Credit Obligations (Topic 818)",
    issued: "May 2026",
    effective:
      "Public business entities: annual periods beginning after 15 December 2027. All other entities: annual periods beginning after 15 December 2028. Interim periods within those years.",
    firstYearPbe: 2028,
    firstYearOthers: 2029,
    earlyAdoption: "Permitted as of the beginning of an annual reporting period.",
    changes: [
      "A new Codification Topic for entities that generate, buy or receive environmental credits, or that have a regulatory obligation that can be settled with credits.",
      "Defines an environmental credit and when it is recognized as an asset.",
      "Separates compliance credits from noncompliance credits for measurement after initial recognition.",
      "Defines environmental credit obligations, when a liability is recognized under a regulatory program, and how it is measured.",
      "Adds disclosures on how credits are obtained, used and valued. Voluntary net-zero targets and an entity's actual emissions are outside its scope.",
    ],
    sections: ["FAR", "BAR"],
    examNote:
      "A brand-new Topic, effective from 2028. Expect it in study material only once the AICPA treats it as eligible for testing; until then, know that it exists and what it covers.",
    links: [
      { label: "ASU 2026-02 (FASB, PDF)", url: pdf("2026-02") },
      {
        label: "FASB news release, 19 May 2026",
        url: news("fasb-issues-standard-that-improves-financial-accounting-for-and-disclosure-of-environmental-credits-and-environmental-credit-obligations-424442"),
      },
    ],
    related: [{ label: "Environmental credits (ASU 2026-02) explained", href: "/blog/environmental-credits-asu-2026-02" }],
  },
  {
    id: "2026-01",
    title: "Equity (Topic 505): Initial Measurement of Paid-in-Kind Dividends on Equity-Classified Preferred Stock",
    issued: "April 2026",
    effective: "All entities: annual periods beginning after 15 December 2026, and interim periods within them.",
    firstYearPbe: 2027,
    earlyAdoption: "Permitted in any interim or annual period whose statements have not yet been issued.",
    changes: [
      "Paid-in-kind (PIK) dividends are dividends paid in additional preferred shares instead of cash.",
      "For preferred stock classified in equity, PIK dividends are now initially measured using the PIK dividend rate stated in the preferred stock agreement.",
      "Practice had varied before, which affected the preferred stock balance and, for companies reporting earnings per share, income available to common shareholders.",
      "Based on a consensus of the Emerging Issues Task Force (EITF).",
    ],
    sections: ["FAR"],
    examNote: "Ties into dividends on preferred stock and income available to common shareholders in the basic EPS numerator.",
    links: [
      { label: "ASU 2026-01 (FASB, PDF)", url: pdf("2026-01") },
      {
        label: "FASB news release, 23 April 2026",
        url: news("fasb-issues-guidance-on-initial-measurement-of-paid-in-kind-dividends-on-equity-classified-preferred-stock-424163"),
      },
    ],
    related: [
      { label: "FAR: equity and EPS", href: "/cpa/far/equity-and-earnings-per-share" },
      { label: "Basic vs diluted EPS", href: "/blog/basic-vs-diluted-eps" },
    ],
  },
];

export const ASUS_2025: Asu[] = [
  {
    id: "2025-12",
    title: "Codification Improvements",
    issued: "December 2025",
    effective: "All entities: annual periods beginning after 15 December 2026, and interim periods within them.",
    firstYearPbe: 2027,
    earlyAdoption: "Permitted, and may be applied issue by issue.",
    changes: [
      "Addresses 33 issues across many Topics: technical corrections, unintended applications, clarifications and minor improvements.",
      "Part of FASB's standing project to act on suggestions it receives about the Codification.",
    ],
    sections: ["FAR"],
    examNote: "Housekeeping. Unlikely to be tested as a standard in its own right.",
    links: [
      { label: "ASU 2025-12 (FASB, PDF)", url: pdf("2025-12") },
      { label: "FASB news release, 17 December 2025", url: news("fasb-issues-standard-on-codification-improvements-423461") },
    ],
    related: [{ label: "2026 codification improvements proposal", href: "/pulse/fasb-codification-improvements-proposal-2026" }],
  },
  {
    id: "2025-11",
    title: "Interim Reporting (Topic 270): Narrow-Scope Improvements",
    issued: "December 2025",
    effective:
      "Public business entities: interim periods within annual periods beginning after 15 December 2027. All other entities: interim periods within annual periods beginning after 15 December 2028.",
    firstYearPbe: 2028,
    firstYearOthers: 2029,
    earlyAdoption: "Permitted for all entities. Apply prospectively or retrospectively.",
    changes: [
      "Clarifies that Topic 270 applies to every entity that issues interim financial statements and notes under GAAP.",
      "Puts a single list of required interim disclosures in Topic 270.",
      "Adds a disclosure principle, modeled on earlier SEC guidance: disclose events and changes since the last fiscal year-end that have a material impact on the entity.",
      "Does not expand or reduce interim disclosure requirements.",
    ],
    sections: ["FAR"],
    examNote: "Interim reporting is a FAR topic (the integral view, and which costs can be deferred within the year).",
    links: [
      { label: "ASU 2025-11 (FASB, PDF)", url: pdf("2025-11") },
      { label: "FASB news release, 8 December 2025", url: news("fasb-issues-new-standard-to-improve-interim-reporting-423439") },
    ],
    related: [
      { label: "Interim reporting (ASC 270) explained", href: "/blog/interim-reporting-asc-270-asu-2025-11" },
      { label: "FAR: SEC, segment and interim reporting", href: "/cpa/far/sec-reporting-segments-and-interim-reporting" },
    ],
  },
  {
    id: "2025-10",
    title: "Government Grants (Topic 832): Accounting for Government Grants Received by Business Entities",
    issued: "December 2025",
    effective:
      "Public business entities: annual periods beginning after 15 December 2028. All other entities: annual periods beginning after 15 December 2029. Interim periods within those years.",
    firstYearPbe: 2029,
    firstYearOthers: 2030,
    earlyAdoption: "See the ASU's transition section.",
    changes: [
      "First authoritative US GAAP guidance on how a business accounts for a government grant it receives.",
      "Covers recognition, measurement and presentation, and defines a government grant and the scope.",
      "Applies to business entities: everyone except not-for-profit entities and employee benefit plans.",
      "Requires disclosure of the nature of grants, the accounting policies used, and significant terms and conditions.",
    ],
    sections: ["FAR", "BAR"],
    examNote: "Not effective until 2029. Until then, US GAAP has no grant standard for businesses, which is itself a fact worth knowing next to IAS 20 and Ind AS 20.",
    links: [
      { label: "ASU 2025-10 (FASB, PDF)", url: pdf("2025-10") },
      { label: "FASB news release, 4 December 2025", url: news("fasb-issues-new-standard-to-add-guidance-on-accounting-for-government-grants-by-businesses-423400") },
    ],
    related: [{ label: "Government grants: ASU 2025-10 vs Ind AS 20", href: "/blog/government-grants-asu-2025-10-vs-ind-as-20" }],
  },
  {
    id: "2025-09",
    title: "Derivatives and Hedging (Topic 815): Hedge Accounting Improvements",
    issued: "November 2025",
    effective:
      "Public business entities: annual periods beginning after 15 December 2026. All other entities: annual periods beginning after 15 December 2027. Interim periods within those years.",
    firstYearPbe: 2027,
    firstYearOthers: 2028,
    earlyAdoption: "Permitted on any date on or after issue. Applied prospectively.",
    changes: [
      "Cash flow hedges of groups of forecasted transactions: a wider 'similar risk' test.",
      "A new model for hedging interest on choose-your-rate debt.",
      "More room to hedge forecasted purchases and sales of nonfinancial assets.",
      "Net written options: the test is no longer required in certain cases created by reference rate reform.",
      "Removes the mismatch in a 'dual hedge' of foreign-currency debt (a net investment hedge and a fair value hedge at once).",
    ],
    sections: ["BAR"],
    examNote: "Hedge accounting is a BAR topic. The core model (fair value, cash flow and net investment hedges) does not change.",
    links: [
      { label: "ASU 2025-09 (FASB, PDF)", url: pdf("2025-09") },
      { label: "FASB news release, 25 November 2025", url: news("fasb-issues-new-standard-to-improve-hedge-accounting-guidance-423381") },
    ],
    related: [
      { label: "Derivatives and hedge accounting", href: "/blog/derivatives-hedge-accounting-us-gaap" },
      { label: "BAR: derivatives and hedging", href: "/cpa/bar/derivatives-and-hedge-accounting" },
    ],
  },
  {
    id: "2025-08",
    title: "Financial Instruments—Credit Losses (Topic 326): Purchased Loans",
    issued: "November 2025",
    effective: "All entities: annual periods beginning after 15 December 2026, and interim periods within them.",
    firstYearPbe: 2027,
    earlyAdoption: "Permitted in any interim or annual period whose statements have not yet been issued.",
    changes: [
      "Before: purchased credit-deteriorated (PCD) assets used a 'gross-up' approach, while other acquired assets took a day-one charge to credit loss expense.",
      "Stakeholders said that double-counted expected losses on non-PCD assets.",
      "Now: acquired loans (except credit cards) that meet the new criteria are 'purchased seasoned loans' and also use the gross-up approach.",
    ],
    sections: ["FAR"],
    examNote: "Part of the current expected credit loss (CECL) model. Learn the basic allowance first.",
    links: [
      { label: "ASU 2025-08 (FASB, PDF)", url: pdf("2025-08") },
      { label: "FASB news release, 12 November 2025", url: news("fasb-improves-guidance-on-purchased-loans-423314") },
    ],
    related: [{ label: "CECL (ASC 326) explained", href: "/blog/cecl-credit-losses-asc-326-explained" }],
  },
  {
    id: "2025-07",
    title:
      "Derivatives and Hedging (Topic 815) and Revenue from Contracts with Customers (Topic 606): Derivatives Scope Refinements and Scope Clarification for Share-Based Noncash Consideration from a Customer",
    issued: "September 2025",
    effective: "All entities: annual periods beginning after 15 December 2026, and interim periods within them.",
    firstYearPbe: 2027,
    earlyAdoption: "Permitted as of the beginning of an annual reporting period.",
    changes: [
      "A new derivative scope exception for contracts whose underlying is based on the operations or activities of one of the parties (for example, some performance-linked bonds, research and development funding and litigation funding).",
      "Clarifies that shares or warrants received from a customer as payment for goods or services are first accounted for under Topic 606, and how that interacts with Topics 815 and 321.",
    ],
    sections: ["BAR", "FAR"],
    examNote: "Noncash consideration in revenue is a FAR point; the derivative scope exception is BAR.",
    links: [
      { label: "ASU 2025-07 (FASB, PDF)", url: pdf("2025-07") },
      { label: "FASB news release, 29 September 2025", url: news("fasb-issues-standard-on-derivatives-scope-refinements-423111") },
    ],
    related: [
      { label: "Revenue recognition (ASC 606)", href: "/blog/revenue-recognition-five-step-model" },
      { label: "Derivatives and hedge accounting", href: "/blog/derivatives-hedge-accounting-us-gaap" },
    ],
  },
  {
    id: "2025-06",
    title: "Intangibles—Goodwill and Other—Internal-Use Software (Subtopic 350-40): Targeted Improvements",
    issued: "September 2025",
    effective: "All entities: annual periods beginning after 15 December 2027, and interim periods within them.",
    firstYearPbe: 2028,
    earlyAdoption: "Permitted as of the beginning of an annual reporting period.",
    changes: [
      "Removes every reference to software development 'project stages', so the rule works for agile and other iterative methods.",
      "Costs are capitalized once management has authorized and committed to funding the project and it is probable the project will be completed and the software used as intended.",
      "In judging 'probable to complete', the entity considers whether there is significant uncertainty in the development activities.",
    ],
    sections: ["FAR"],
    examNote: "The project-stage model stays testable until the update takes effect. Know both, and which applies when.",
    links: [
      { label: "ASU 2025-06 (FASB, PDF)", url: pdf("2025-06") },
      { label: "FASB news release, 18 September 2025", url: news("fasb-issues-standard-that-makes-targeted-improvements-to-internal-use-software-guidance-423046") },
    ],
    related: [
      { label: "Internal-use software after ASU 2025-06", href: "/blog/internal-use-software-asu-2025-06" },
      { label: "FAR: intangibles and goodwill", href: "/cpa/far/intangible-assets-and-goodwill" },
    ],
  },
  {
    id: "2025-05",
    title: "Financial Instruments—Credit Losses (Topic 326): Measurement of Credit Losses for Accounts Receivable and Contract Assets",
    issued: "July 2025",
    effective: "Annual periods beginning after 15 December 2025, and interim periods within them.",
    firstYearPbe: 2026,
    earlyAdoption: "Permitted in any interim or annual period whose statements have not yet been issued.",
    changes: [
      "A practical expedient for current accounts receivable and current contract assets from Topic 606 contracts.",
      "An entity may assume conditions at the balance sheet date do not change over the asset's remaining life, so no forecast is needed.",
      "Entities other than public business entities that use the expedient may also elect to consider cash collected after the balance sheet date.",
    ],
    sections: ["FAR"],
    examNote: "In effect now. A likely multiple-choice point on the allowance for credit losses.",
    links: [{ label: "ASU 2025-05 (FASB, PDF)", url: pdf("2025-05") }],
    related: [
      { label: "CECL (ASC 326) explained", href: "/blog/cecl-credit-losses-asc-326-explained" },
      { label: "FAR: cash and receivables", href: "/cpa/far/cash-receivables-and-bad-debts" },
    ],
  },
  {
    id: "2025-04",
    title:
      "Compensation—Stock Compensation (Topic 718) and Revenue from Contracts with Customers (Topic 606): Clarifications to Share-Based Consideration Payable to a Customer",
    issued: "May 2025",
    effective: "All entities: annual periods (and interim periods within them) beginning after 15 December 2026.",
    firstYearPbe: 2027,
    earlyAdoption: "Permitted for all entities.",
    changes: [
      "Clarifies how a seller accounts for shares or warrants it grants to a customer, which reduce revenue as consideration payable to a customer.",
      "Aligns the vesting conditions in Topic 718 with arrangements where the award depends on the customer's purchases.",
    ],
    sections: ["FAR", "BAR"],
    examNote: "Consideration payable to a customer reduces revenue unless it pays for a distinct good or service: that is the rule to know.",
    links: [{ label: "ASU 2025-04 (FASB, PDF)", url: pdf("2025-04") }],
    related: [
      { label: "Stock-based compensation (ASC 718)", href: "/blog/stock-based-compensation-asc-718" },
      { label: "Consideration payable to a customer proposal", href: "/pulse/fasb-consideration-payable-to-customer-proposal" },
    ],
  },
  {
    id: "2025-03",
    title:
      "Business Combinations (Topic 805) and Consolidation (Topic 810): Determining the Accounting Acquirer in the Acquisition of a Variable Interest Entity",
    issued: "May 2025",
    effective: "All entities: annual periods beginning after 15 December 2026, and interim periods within them. Applied prospectively.",
    firstYearPbe: 2027,
    earlyAdoption: "Permitted as of the beginning of an interim or annual period.",
    changes: [
      "When a business that is a variable interest entity (VIE) is acquired, the primary beneficiary is no longer automatically treated as the accounting acquirer.",
      "The entity weighs the same factors as any other business combination, so some deals are now accounted for as reverse acquisitions.",
    ],
    sections: ["FAR", "BAR"],
    examNote: "Identifying the acquirer is the first step of the acquisition method. Know the factors (relative voting rights, board, management, size).",
    links: [{ label: "ASU 2025-03 (FASB, PDF)", url: pdf("2025-03") }],
    related: [
      { label: "Variable interest entities explained", href: "/blog/variable-interest-entities-vie-explained" },
      { label: "Business combinations (ASC 805)", href: "/blog/business-combinations-asc-805-consolidation-basics" },
    ],
  },
  {
    id: "2025-02",
    title: "Liabilities (Topic 405): Amendments to SEC Paragraphs Pursuant to SEC Staff Accounting Bulletin No. 122",
    issued: "March 2025",
    effective: "Effective immediately, applied fully retrospectively to annual periods beginning after 15 December 2024.",
    firstYearPbe: null,
    earlyAdoption: "Not applicable.",
    changes: [
      "Removes from the Codification the SEC staff text that came from Staff Accounting Bulletin No. 121, which SAB 122 rescinded.",
      "SAB 121 had required entities that safeguard crypto assets for others to record a liability and a matching asset.",
    ],
    sections: ["FAR"],
    examNote: "SEC housekeeping. The crypto assets you hold yourself are covered by ASU 2023-08.",
    links: [{ label: "ASU 2025-02 (FASB, PDF)", url: pdf("2025-02") }],
    related: [{ label: "Crypto assets (ASU 2023-08) explained", href: "/blog/crypto-assets-asu-2023-08" }],
  },
  {
    id: "2025-01",
    title:
      "Income Statement—Reporting Comprehensive Income—Expense Disaggregation Disclosures (Subtopic 220-40): Clarifying the Effective Date",
    issued: "January 2025",
    effective: "Annual periods beginning after 15 December 2026; interim periods within annual periods beginning after 15 December 2027.",
    firstYearPbe: 2027,
    earlyAdoption: "Permitted.",
    changes: [
      "Clarifies when ASU 2024-03 (disaggregation of income statement expenses) first applies to interim periods, mainly for companies whose fiscal year is not the calendar year.",
    ],
    sections: ["FAR"],
    examNote: "Read together with ASU 2024-03, which public business entities first apply in annual statements for 2027.",
    links: [
      { label: "ASU 2025-01 (FASB, PDF)", url: pdf("2025-01") },
      {
        label: "FASB news release, 6 January 2025",
        url: news("fasb-clarifies-interim-effective-date-for-new-disaggregation-of-income-statement-expenses-standard-for-non-calendar-year-end-entities-420531"),
      },
    ],
    related: [{ label: "Expense disaggregation (ASU 2024-03) explained", href: "/blog/expense-disaggregation-asu-2024-03" }],
  },
];

/** Earlier updates still being phased in, shown only in the calendar view. */
export const EARLIER_IN_TRANSITION: { id: string; title: string; firstYearPbe: number; firstYearOthers?: number; href?: string }[] = [
  { id: "2024-03", title: "Disaggregation of income statement expenses", firstYearPbe: 2027, href: "/blog/expense-disaggregation-asu-2024-03" },
  { id: "2024-04", title: "Induced conversions of convertible debt", firstYearPbe: 2026 },
  { id: "2023-09", title: "Improvements to income tax disclosures", firstYearPbe: 2025, firstYearOthers: 2026, href: "/blog/deferred-tax-assets-explained" },
  { id: "2024-01", title: "Profits interest and similar awards (Topic 718 scope)", firstYearPbe: 2025, firstYearOthers: 2026 },
];

export type GasbStatement = {
  no: number;
  title: string;
  issued: string;
  effective: string;
  changes: string[];
  url: string;
};

export const GASB_STATEMENTS: GasbStatement[] = [
  {
    no: 105,
    title: "Subsequent Events",
    issued: "December 2025",
    effective: "Fiscal years beginning after 15 June 2026 (so a year starting 1 July 2026 is the first). Earlier application encouraged.",
    changes: [
      "Defines subsequent events as events after the financial statement date but before the statements are 'available to be issued'.",
      "Available to be issued means complete in a GAAP-compliant form and with the approvals needed for issue obtained.",
      "Governments must disclose the date through which subsequent events were evaluated.",
      "Clarifies which events are recognized and which are not, and sets disclosures for nonrecognized events.",
    ],
    url: "https://www.gasb.org/page/pronouncement?pageId=/standards-and-guidance/pronouncements/summary-statement-no-105.html",
  },
  {
    no: 104,
    title: "Disclosure of Certain Capital Assets",
    issued: "September 2024",
    effective: "Fiscal years beginning after 15 June 2025. Earlier application encouraged.",
    changes: [
      "Lease assets (Statement 87), intangible right-to-use assets from public-private partnerships (Statement 94) and subscription assets (Statement 96) are disclosed separately in the capital assets note.",
      "Other intangible assets are disclosed separately by major class.",
      "Capital assets held for sale (the government has decided to sell, and sale within a year is probable) get their own disclosures.",
    ],
    url: "https://www.gasb.org/page/pronouncement?pageId=/standards-and-guidance/pronouncements/summary-statement-no-104.html",
  },
  {
    no: 103,
    title: "Financial Reporting Model Improvements",
    issued: "April 2024",
    effective: "Fiscal years beginning after 15 June 2025. Earlier application encouraged.",
    changes: [
      "Management's discussion and analysis (MD&A) is limited to five sections and must explain why balances changed, not just by how much.",
      "Extraordinary and special items are replaced by 'unusual or infrequent items', shown separately as the last flows before the net change.",
      "Proprietary funds: operating and nonoperating revenues and expenses are defined, with a new subtotal for operating income (loss) and noncapital subsidies.",
      "Each major component unit is shown separately in the government-wide statements where readability allows.",
      "Budgetary comparison information is presented only as required supplementary information (RSI), with two variance columns.",
    ],
    url: "https://www.gasb.org/page/pronouncement?pageId=/standards-and-guidance/pronouncements/summary-statement-no-103.html",
  },
];

export type Proposal = { topic: string; published: string; commentsBy?: string; what: string; url: string; href?: string };

/** FASB exposure drafts published in 2026, newest first. */
export const FASB_PROPOSALS: Proposal[] = [
  {
    topic: "Commodities held by financial institutions",
    published: "2026-11-23",
    commentsBy: "2027-01-07",
    what: "Would let certain depository and lending institutions elect, by type of commodity, to measure tangible commodity inventories at fair value instead of the lower of cost and net realizable value.",
    url: news("fasb-seeks-public-comment-on-proposal-to-improve-accounting-for-commodities-held-by-financial-institutions-426680"),
    href: "/pulse/fasb-commodities-fair-value-financial-institutions-proposal",
  },
  {
    topic: "Indexation (contracts in an entity's own equity)",
    published: "2026-11-02",
    what: "Targeted improvements to the test that decides whether a contract such as a warrant is indexed to the entity's own stock.",
    url: news("fasb-seeks-public-comment-on-proposed-targeted-improvements-to-indexation-guidance-425800"),
    href: "/pulse/fasb-indexation-proposal-815-40",
  },
  {
    topic: "Equity method investments",
    published: "2026-10-28",
    what: "Targeted improvements to the accounting for equity method investments.",
    url: news("fasb-seeks-public-comment-on-proposed-targeted-improvements-to-the-accounting-for-equity-method-investments-425722"),
    href: "/pulse/fasb-equity-method-proposal-october-2026",
  },
  {
    topic: "Consideration payable to a customer",
    published: "2026-10-22",
    what: "Would clarify when payments to parties further down the distribution chain reduce revenue.",
    url: news("fasb-seeks-public-comment-on-proposal-to-clarify-the-consideration-payable-to-a-customer-guidance-425699"),
    href: "/pulse/fasb-consideration-payable-to-customer-proposal",
  },
  {
    topic: "Residential mortgage servicing rights",
    published: "2026-09-23",
    what: "Would require the value of 'recapture' (refinancing a borrower and keeping the servicing) to be included when measuring servicing rights.",
    url: news("fasb-seeks-public-comment-on-proposal-to-improve-accounting-for-residential-mortgage-servicing-rights-425550"),
    href: "/pulse/fasb-mortgage-servicing-rights-recapture-proposal",
  },
  {
    topic: "Codification improvements",
    published: "2026-09-02",
    what: "A further package of corrections and clarifications across many Topics.",
    url: news("fasb-seeks-public-comment-on-proposed-codification-improvements-425425"),
    href: "/pulse/fasb-codification-improvements-proposal-2026",
  },
  {
    topic: "Cash equivalents and certain digital assets",
    published: "2026-08-18",
    what: "Would add cash equivalents disclosures and clarify when certain digital assets can be cash equivalents.",
    url: news("fasb-seeks-public-comment-on-proposal-to-enhance-cash-equivalents-disclosures-and-clarify-the-cash-equivalents-evaluation-for-certain-digital-assets-425287"),
    href: "/pulse/fasb-cash-equivalents-digital-assets-proposal",
  },
  {
    topic: "Hedge accounting: targeted improvements",
    published: "2026-06-17",
    commentsBy: "2026-08-17",
    what: "Would allow hedges of interest rate risk on held-to-maturity debt securities, any tenor of the SOFR overnight index swap rate, and certain float-to-float cross-currency swaps in net investment hedges.",
    url: news("fasb-seeks-public-comment-on-proposed-targeted-improvements-to-hedge-accounting-guidance-424706"),
  },
  {
    topic: "Market-return cash balance plans",
    published: "2026-06-10",
    commentsBy: "2026-08-10",
    what: "Would specify the discount rate used to measure the benefit obligation of certain cash balance pension plans whose interest credits follow market returns.",
    url: news("fasb-seeks-public-comment-on-proposal-to-improve-accounting-guidance-for-certain-market-return-cash-balance-plans-424656"),
  },
];

/** Every FASB update grouped by the first calendar year a calendar-year public business entity applies it. */
export function asuCalendar() {
  const rows = [
    ...[...ASUS_2026, ...ASUS_2025]
      .filter((a) => a.firstYearPbe !== null)
      .map((a) => ({ id: a.id, title: a.title.split(":").slice(-1)[0].trim(), pbe: a.firstYearPbe as number, others: a.firstYearOthers })),
    ...EARLIER_IN_TRANSITION.map((a) => ({ id: a.id, title: a.title, pbe: a.firstYearPbe, others: a.firstYearOthers })),
  ];
  const years = [...new Set(rows.flatMap((r) => [r.pbe, r.others ?? r.pbe]))].sort();
  return years.map((year) => ({
    year,
    items: rows
      .filter((r) => r.pbe === year || r.others === year)
      .map((r) => ({
        id: r.id,
        title: r.title,
        who: r.others === undefined ? "All entities" : r.pbe === year ? "Public business entities" : "All other entities",
      }))
      .sort((a, b) => a.id.localeCompare(b.id)),
  }));
}

export const ALL_ASUS = [...ASUS_2026, ...ASUS_2025];
