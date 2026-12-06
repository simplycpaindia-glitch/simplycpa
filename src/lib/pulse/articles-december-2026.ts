import type { PulseArticle } from "./types";

const FASB_NEWS = "https://www.fasb.org/news-and-meetings/in-the-news";
const FASB_EFFECTIVE = "https://www.fasb.org/standards/accounting-standard-updated-effective-date";
const FAF_NEWS = "https://accountingfoundation.org/news-and-meetings/in-the-news";

/**
 * Stories published 6 December 2026. Every fact was read on the linked official page
 * (FASB, the Financial Accounting Foundation, GASB or the IRS) on that date.
 */
export const DECEMBER_2026: PulseArticle[] = [
  {
    slug: "fasb-asus-effective-2027-calendar-year",
    title: "Nine FASB updates take effect for calendar-year public companies in 2027",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "From expense disaggregation to hedge accounting and purchased loans, nine Accounting Standards Updates first apply to 2027 annual statements of calendar-year public business entities, according to FASB's effective-dates table.",
    eventDate: "2026-12-06",
    published: "2026-12-06",
    verified: "2026-12-06",
    body: [
      {
        type: "p",
        text: "FASB's effective-dates page lists each Accounting Standards Update (ASU) while companies are still applying it. Read on 6 December 2026, it shows nine updates that take effect for annual reporting periods beginning after 15 December 2026, which for a company with a calendar fiscal year means the year ending 31 December 2027.",
      },
      { type: "h2", text: "The nine updates" },
      {
        type: "table",
        head: ["ASU", "Subject", "Who"],
        rows: [
          ["2024-03 and 2025-01", "Disaggregation of income statement expenses (annual periods; interim periods a year later)", "Public business entities"],
          ["2025-03", "Identifying the accounting acquirer when a variable interest entity is acquired", "All entities"],
          ["2025-04", "Share-based consideration payable to a customer", "All entities"],
          ["2025-07", "Derivatives scope refinements; shares received from a customer as payment", "All entities"],
          ["2025-08", "Purchased loans under the credit losses standard", "All entities"],
          ["2025-09", "Hedge accounting improvements", "Public business entities (others in 2028)"],
          ["2025-12", "Codification improvements (33 issues)", "All entities"],
          ["2026-01", "Initial measurement of paid-in-kind dividends on equity-classified preferred stock", "All entities"],
        ],
      },
      {
        type: "p",
        text: "ASU 2024-03 and ASU 2025-01 are counted separately in FASB's list; 2025-01 only clarifies 2024-03's interim effective date. Updates issued in 2025 for later years include internal-use software (ASU 2025-06, from 2028), interim reporting (ASU 2025-11, from 2028) and government grants (ASU 2025-10, from 2029).",
      },
    ],
    whyItMatters: [
      "When a standard takes effect, review courses start replacing the old rule with the new one. Check the AICPA's policy on new pronouncements for when each becomes eligible for testing.",
      "Audit and reporting teams in India that support US clients will see these changes in 2027 year-end files.",
      "Our ASU tracker lists all fifteen 2025–2026 updates with effective dates and the CPA section each affects.",
    ],
    sources: [
      { label: "FASB: Accounting Standards Updates, Effective Dates", url: FASB_EFFECTIVE },
      { label: "FASB: Accounting Standards Updates Issued", url: "https://www.fasb.org/standards/accounting-standard-updates" },
    ],
    related: [
      { label: "FASB ASU tracker 2025–2026", href: "/fasb-asu-updates" },
      { label: "Expense disaggregation (ASU 2024-03)", href: "/blog/expense-disaggregation-asu-2024-03" },
      { label: "Which ASUs matter for the CPA Exam", href: "/blog/fasb-asu-2025-2026-cpa-candidates-guide" },
    ],
  },
  {
    slug: "fasb-new-chair-salo-2027-board-appointments",
    title: "Hillary Salo will chair FASB from July 2027; Sean May and Brent Woodford join the Board",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "The Financial Accounting Foundation has named FASB Vice Chair Hillary H. Salo to succeed Richard R. Jones as chair on 1 July 2027, and appointed Sean R. May and Brent A. Woodford as Board members from the same date.",
    eventDate: "2026-11-23",
    published: "2026-12-06",
    verified: "2026-12-06",
    body: [
      {
        type: "p",
        text: "The Board of Trustees of the Financial Accounting Foundation (FAF), which oversees FASB, made three appointments in the second half of 2026. All three take effect on 1 July 2027, when Chair Richard R. Jones and Board member Marsha L. Hunt complete their terms.",
      },
      {
        type: "table",
        head: ["Announced", "Appointment", "Term"],
        rows: [
          ["18 August 2026", "Hillary H. Salo, currently FASB vice chair and chair of the Emerging Issues Task Force, appointed chair", "1 July 2027 to 30 June 2034"],
          ["17 November 2026", "Sean R. May, a Deloitte partner and national office group leader, appointed to the seat freed by Ms. Salo's move to chair", "1 July 2027 to 30 June 2032"],
          ["23 November 2026", "Brent A. Woodford, executive vice president for controllership, finance and tax at The Walt Disney Company, appointed to Ms. Hunt's seat", "1 July 2027 to 30 June 2032"],
        ],
      },
      {
        type: "p",
        text: "According to the FAF, Ms. Salo rejoined FASB as technical director in 2020 and earlier worked as an audit partner at KPMG and as a professional accounting fellow at the SEC. Mr. May's background includes roles at Intel and fellowships at FASB and the SEC. Mr. Woodford is a certified public accountant and a Chartered Financial Analyst charterholder, and the FAF describes his seat as one for a preparer of financial statements.",
      },
    ],
    whyItMatters: [
      "FASB has seven full-time members. Who sits on it shapes the agenda: which projects come next and how fast standards are issued.",
      "A standard-setter's structure is background knowledge for FAR: FASB sets GAAP for businesses and not-for-profits, under oversight of the FAF, which also oversees GASB.",
    ],
    sources: [
      {
        label: "FAF: Hillary H. Salo appointed as next FASB chair (18 August 2026)",
        url: `${FAF_NEWS}/financial-accounting-foundation-appoints-hillary-h-salo-as-next-chair-of-the-financial-accounting-standards-board-and-announces-call-for-fasb-member-nominations-425292`,
      },
      {
        label: "FAF: Sean R. May appointed to FASB (17 November 2026)",
        url: `${FAF_NEWS}/financial-accounting-foundation-board-of-trustees-appoints-sean-r-may-to-the-financial-accounting-standards-board-426495`,
      },
      {
        label: "FAF: Brent A. Woodford appointed to FASB (23 November 2026)",
        url: `${FAF_NEWS}/financial-accounting-foundation-appoints-ten-new-members-to-the-financial-accounting-standards-advisory-council-426671`,
      },
    ],
    related: [
      { label: "FASB ASU tracker", href: "/fasb-asu-updates" },
      { label: "FAR: conceptual framework", href: "/cpa/far/conceptual-framework-and-financial-statement-presentation" },
    ],
  },
  {
    slug: "fasb-commodities-fair-value-financial-institutions-proposal",
    title: "FASB proposal: banks could carry commodity inventories at fair value",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "A proposed update would let certain depository and lending institutions elect fair value, by type of commodity, for tangible commodity inventories now held at the lower of cost and net realizable value. Comments are due 7 January 2027.",
    eventDate: "2026-11-23",
    published: "2026-12-06",
    verified: "2026-12-06",
    body: [
      {
        type: "p",
        text: "On 23 November 2026 FASB published a proposed Accounting Standards Update on tangible commodity inventories held by depository and lending institutions. It asked for comments by 7 January 2027.",
      },
      { type: "h2", text: "The problem FASB describes" },
      {
        type: "list",
        items: [
          "Financial institutions now measure tangible commodity inventories at the lower of cost and net realizable value, like any other inventory.",
          "Stakeholders told FASB that measure is not meaningful for institutions that hold commodities for trading and do not process or refine them.",
          "The derivatives used to manage the commodities' price risk are at fair value, so earnings swing in a way that does not match the institution's economic exposure.",
        ],
      },
      { type: "h2", text: "What the proposal would do" },
      {
        type: "list",
        items: [
          "Permit certain financial institutions to elect, as an accounting policy, to measure tangible commodity inventories at fair value.",
          "Require the election to be made by type of tangible commodity.",
          "Add disclosures about the election.",
        ],
      },
    ],
    whyItMatters: [
      "Inventory measurement is core FAR: lower of cost and net realizable value for FIFO and average cost, lower of cost or market for LIFO and the retail method. This proposal is a narrow exception for some banks, not a change to that rule.",
      "It is a good example of an 'accounting mismatch', the reason fair value options exist, which BAR candidates should be able to explain.",
    ],
    sources: [
      {
        label: "FASB: proposal to improve accounting for commodities held by financial institutions (23 November 2026)",
        url: `${FASB_NEWS}/fasb-seeks-public-comment-on-proposal-to-improve-accounting-for-commodities-held-by-financial-institutions-426680`,
      },
    ],
    related: [
      { label: "FAR: inventory", href: "/cpa/far/inventory" },
      { label: "FIFO vs LIFO vs weighted average", href: "/blog/fifo-vs-lifo-vs-weighted-average" },
      { label: "Open FASB proposals", href: "/fasb-asu-updates#proposals" },
    ],
  },
  {
    slug: "gasb-105-subsequent-events-effective",
    title: "GASB's new subsequent events standard now applies to fiscal years that began after 15 June 2026",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "GASB Statement No. 105 redefines the subsequent events period for state and local governments and requires them to disclose the date through which they evaluated subsequent events.",
    eventDate: "2026-06-16",
    published: "2026-12-06",
    verified: "2026-12-06",
    body: [
      {
        type: "p",
        text: "The Governmental Accounting Standards Board (GASB) issued Statement No. 105, Subsequent Events, in December 2025. It is effective for fiscal years beginning after 15 June 2026, so a government whose fiscal year began on 1 July 2026 is applying it now. Earlier application was encouraged.",
      },
      { type: "h2", text: "What the Statement says" },
      {
        type: "list",
        items: [
          "Subsequent events are transactions or other events after the date of the financial statements but before the statements are available to be issued.",
          "Statements are available to be issued when they are complete in a form and format that complies with GAAP and the approvals needed for issue have been obtained.",
          "Governments must disclose the date through which subsequent events have been evaluated.",
          "The Statement clarifies which events are recognized and which are not, and sets specific disclosures for nonrecognized events.",
        ],
      },
      {
        type: "p",
        text: "It follows two Statements that took effect a year earlier, for fiscal years beginning after 15 June 2025: Statement No. 103 on the financial reporting model and Statement No. 104 on capital asset disclosures.",
      },
    ],
    whyItMatters: [
      "Subsequent events are tested in FAR and AUD. The recognized (conditions existed at the balance sheet date) versus nonrecognized (conditions arose afterwards) split is the same idea for businesses and governments.",
      "The 'available to be issued' date is the GASB counterpart of the date non-SEC filers use under FASB's Topic 855.",
    ],
    sources: [
      {
        label: "GASB: Summary of Statement No. 105, Subsequent Events",
        url: "https://www.gasb.org/page/pronouncement?pageId=/standards-and-guidance/pronouncements/summary-statement-no-105.html",
      },
      { label: "GASB: Pronouncements (Statements 103–105 and effective dates)", url: "https://www.gasb.org/standards-and-guidance/pronouncements" },
    ],
    related: [
      { label: "GASB 103, 104 and 105 explained", href: "/blog/gasb-statements-103-104-105-explained" },
      { label: "Subsequent events: Type I vs Type II", href: "/blog/subsequent-events-type-1-vs-type-2" },
      { label: "FAR: governmental accounting", href: "/cpa/far/governmental-accounting" },
    ],
  },
  {
    slug: "irs-savers-match-2027",
    title: "Saver's Match starts in 2027: the IRS will deposit up to $1,000 a year into eligible savers' accounts",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "The SECURE 2.0 Act's Saver's Match replaces the Saver's Credit for retirement contributions made for 2027. It matches 50% of the first $2,000 contributed, paid into the saver's plan or IRA rather than as a tax credit.",
    eventDate: "2026-12-03",
    published: "2026-12-06",
    verified: "2026-12-06",
    body: [
      {
        type: "p",
        text: "In a reminder issued on 3 December 2026 (IR-2026-148), the IRS said low- and moderate-income taxpayers who contribute to a retirement plan or IRA for tax year 2027 can claim a federal matching contribution when they file their 2027 returns in 2028.",
      },
      { type: "h2", text: "How it works" },
      {
        type: "list",
        items: [
          "The match is up to 50% of the first $2,000 of qualifying contributions: at most $1,000 per eligible person per year. Spouses filing jointly are calculated separately.",
          "It is deposited into the taxpayer's designated retirement plan or IRA; it is not a refundable or nonrefundable credit on the return.",
          "The percentage phases out with modified adjusted gross income and filing status. The income thresholds are indexed for inflation after 2027.",
          "Qualifying contributions include traditional and Roth IRAs and workplace plans such as 401(k), 403(b) and governmental 457(b) plans. There is no minimum contribution.",
          "Contributions made for 2026 do not qualify. The IRS will issue a new Form 8880-A to claim the match.",
          "The Saver's Credit remains only for contributions to a person's own Achieving a Better Life Experience (ABLE) account.",
        ],
      },
    ],
    whyItMatters: [
      "REG tests the Saver's Credit as a nonrefundable credit. From 2027 that credit is replaced for most contributions by a deposit into the account, so expect study materials to change once 2027 law is tested.",
      "It is the third SECURE 2.0 change in recent Pulse stories, with automatic enrollment and the 2027 contribution limits.",
    ],
    sources: [
      { label: "IRS: IR-2026-148, IRS reminder: Saver's Match begins in 2027 (3 December 2026)", url: "https://www.irs.gov/newsroom/irs-reminder-savers-match-begins-in-2027" },
    ],
    related: [
      { label: "2027 retirement plan limits", href: "/pulse/irs-2027-retirement-plan-limits" },
      { label: "REG: retirement plans", href: "/cpa/reg/retirement-plans-and-tax-planning-basics" },
      { label: "Tax credits vs deductions", href: "/blog/tax-credits-vs-tax-deductions" },
    ],
  },
  {
    slug: "federal-scholarship-tax-credit-2027",
    title: "Federal Scholarship Tax Credit: up to $1,700 for gifts to scholarship organizations from 1 January 2027",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "The IRS has opened a portal for scholarship granting organizations and Treasury has issued employer FAQs ahead of the new nonrefundable credit created by the 2025 tax law.",
    eventDate: "2026-12-02",
    published: "2026-12-06",
    verified: "2026-12-06",
    body: [
      {
        type: "p",
        text: "On 2 December 2026 the IRS announced resources for the Federal Scholarship Tax Credit (FSTC), also called the Education Freedom Tax Credit (IR-2026-147). The credit, created by the 2025 tax law the IRS calls the Working Families Tax Cuts, applies to qualified cash contributions made from 1 January 2027.",
      },
      { type: "h2", text: "The credit" },
      {
        type: "list",
        items: [
          "Up to $1,700 a year per individual for cash contributions to eligible scholarship granting organizations (SGOs) in participating states. A married couple filing jointly can claim up to $3,400 if each spouse contributes and has a Donor Number.",
          "Nonrefundable: it reduces tax owed but cannot create a refund. Unused credit carries forward for up to five years.",
          "The donor need not live in a participating state or have school-age children, and cannot direct the gift to a particular student.",
          "Contributions made in 2026 do not qualify. Most taxpayers will first claim it on 2027 returns filed in 2028.",
        ],
      },
      { type: "h2", text: "What launched" },
      {
        type: "list",
        items: [
          "The FSTC SGO Portal, opened on 30 November 2026, for public charities to register as SGOs, receive Donor Number instructions and report contributions. Registering alone does not qualify an organization; it must also be on a participating state's approved list.",
          "Treasury FAQs for employers that want to offer after-tax payroll deductions for employee contributions.",
          "Income limits for scholarship recipients, by area and family size, in Revenue Procedure 2026-39, to be published on 21 December 2026.",
        ],
      },
    ],
    whyItMatters: [
      "Credits versus deductions, refundable versus nonrefundable, and carryforwards are core REG skills. This credit is a clean example of each.",
      "Payroll teams that run US payroll from India may be asked to set up these after-tax deductions in 2027.",
    ],
    sources: [
      { label: "IRS: IR-2026-147, IRS announces new resources for the Federal Scholarship Tax Credit (2 December 2026)", url: "https://www.irs.gov/newsroom/irs-announces-new-resources-for-the-federal-scholarship-tax-credit" },
    ],
    related: [
      { label: "Tax credits vs deductions", href: "/blog/tax-credits-vs-tax-deductions" },
      { label: "The 2025 tax law explained", href: "/blog/one-big-beautiful-bill-tax-changes-explained" },
      { label: "REG: filing status, credits and AMT", href: "/cpa/reg/filing-status-credits-and-amt" },
    ],
  },
];
