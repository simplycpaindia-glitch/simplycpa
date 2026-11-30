import type { PulseArticle } from "./types";

const AICPA_SCORES = "https://www.aicpa-cima.com/resources/article/find-out-when-youll-get-your-cpa-exam-score";
const AICPA_BLUEPRINTS = "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam";
const AICPA_UI_2027 = "https://www.aicpa-cima.com/professional-insights/article/cpa-exam-user-interface-changes-coming-in-2027";
const NASBA_EXAM_NEWS = "https://nasba.org/exams/news/";
const NASBA_INTERNATIONAL = "https://nasba.org/internationalexam/";
const NASBA_PATHWAYS = "https://nasba.org/pathways/";

/**
 * Newest first. Every fact below was read on the linked official page on the `verified`
 * date. Don't add a story you haven't read at its source.
 */
export const PULSE_ARTICLES: PulseArticle[] = [
  {
    slug: "irs-interest-rates-q1-2027",
    title: "IRS interest rates rise to 8% for individuals from 1 January 2027",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "For the quarter beginning 1 January 2027 the IRS will charge and pay 8% a year on individual underpayments and overpayments, with 10% on large corporate underpayments.",
    eventDate: "2026-11-24",
    published: "2026-11-30",
    verified: "2026-11-30",
    body: [
      {
        type: "p",
        text: "On 24 November 2026 the IRS announced that interest rates will increase for the calendar quarter beginning 1 January 2027 (news release IR-2026-144). Interest is compounded daily.",
      },
      { type: "h2", text: "The rates" },
      {
        type: "table",
        head: ["Item", "Rate from 1 January 2027"],
        rows: [
          ["Individual overpayments and underpayments", "8%"],
          ["Corporate overpayments", "7%"],
          ["Portion of a corporate overpayment over $10,000", "5.5%"],
          ["Underpayments", "8%"],
          ["Large corporate underpayments", "10%"],
        ],
      },
      { type: "h2", text: "How the IRS sets them" },
      {
        type: "p",
        text: "The rates are reset every quarter from the federal short-term rate, here the rate determined during October 2026. For individuals, both rates are the short-term rate plus 3 percentage points. For corporations, underpayments are the short-term rate plus 3 points and overpayments plus 2 points; large corporate underpayments are plus 5 points, and the part of a corporate overpayment above $10,000 is plus half a point. The formal ruling, Revenue Ruling 2026-25, is due in Internal Revenue Bulletin 2026-51 on 14 December 2026.",
      },
    ],
    whyItMatters: [
      "Interest runs on tax paid late even if a filing extension was granted, so 8% is a reason to pay what you can by the April deadline.",
      "The rate formula (short-term rate plus 3 points) is the kind of rule REG tests under penalties and interest.",
    ],
    sources: [
      {
        label: "IRS: IR-2026-144, Interest rates increase for the first quarter of 2027 (24 November 2026)",
        url: "https://www.irs.gov/newsroom/interest-rates-increase-for-the-first-quarter-of-2027",
      },
    ],
    related: [
      { label: "Tax deadlines for the 2027 filing season", href: "/blog/tax-deadlines-2027" },
      { label: "2026 tax brackets", href: "/blog/tax-brackets-2026" },
      { label: "REG topics", href: "/cpa/reg" },
    ],
  },
  {
    slug: "fire-retired-iris-information-returns-2027",
    title: "FIRE is closed: 2026 information returns must be e-filed through IRIS",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "The IRS's old FIRE system took its last information returns on 19 November 2026. Forms 1099 and other information returns for tax year 2026 must be e-filed through the Information Returns Intake System (IRIS).",
    eventDate: "2026-11-19",
    published: "2026-11-30",
    verified: "2026-11-30",
    body: [
      {
        type: "p",
        text: "The IRS is retiring FIRE (Filing Information Returns Electronically), the system businesses and software providers used for decades to e-file Forms 1099 and other information returns. In a reminder first issued in August (IR-2026-99) it set the last dates for the old system and told current FIRE users they must move to IRIS to file tax year 2026 information returns in the 2027 filing season.",
      },
      { type: "h2", text: "The FIRE shutdown dates" },
      {
        type: "table",
        head: ["Date", "What ended"],
        rows: [
          ["1 November 2026", "Last day to send test files through the FIRE test system"],
          ["9 November 2026", "Last day to change Information Returns applications for Transmitter Control Codes (TCCs)"],
          ["19 November 2026, 3 p.m. ET", "Last day to file information returns through FIRE"],
        ],
      },
      { type: "h2", text: "What IRIS offers" },
      {
        type: "list",
        items: [
          "The IRIS Taxpayer Portal: free and web-based, for up to 100 returns at a time, typed in or uploaded as a CSV file.",
          "IRIS Application to Application: for software products and larger volumes.",
          "From 2027, every form FIRE supported is available through IRIS.",
          "Filers need an IRIS Transmitter Control Code, which means applying if they haven't already.",
        ],
      },
    ],
    whyItMatters: [
      "Forms 1099-NEC for 2026 are due on 1 February 2027. A business that relied on FIRE and hasn't set up IRIS has very little time.",
      "The 1099-NEC threshold also rose to $2,000 for payments made after 2025, so fewer forms may be needed than last year.",
      "Accounting and payroll teams, including offshore teams supporting US clients, will need new procedures for this season.",
    ],
    sources: [
      {
        label: "IRS: IRS reminder: Information return e-file system transitioning to a new platform (IR-2026-99)",
        url: "https://www.irs.gov/newsroom/irs-reminder-information-return-e-file-system-transitioning-to-a-new-platform",
      },
    ],
    related: [
      { label: "1099 vs W-2 and the 2026 thresholds", href: "/blog/form-1099-vs-w-2" },
      { label: "Tax deadlines for the 2027 filing season", href: "/blog/tax-deadlines-2027" },
      { label: "Payroll journal entries", href: "/blog/payroll-journal-entries" },
    ],
  },
  {
    slug: "cpa-exam-scores-released-24-november-2026",
    title: "Core scores released on 24 November: 7,556 AUD, FAR and REG results",
    category: "exam-policy",
    status: "confirmed",
    summary:
      "NASBA processed 2,428 AUD, 3,268 FAR and 1,860 REG scores on 24 November 2026, plus 1,116 international Core scores. The next Core release is in December.",
    eventDate: "2026-11-24",
    published: "2026-11-30",
    verified: "2026-11-30",
    body: [
      {
        type: "p",
        text: "NASBA's Exam News page records that on 24 November 2026 it received and processed 2,428 AUD scores, 3,268 FAR scores and 1,860 REG scores from the AICPA, along with 7 IQEX scores. For candidates testing outside the US it processed 400 AUD, 445 FAR and 271 REG scores.",
      },
      {
        type: "p",
        text: "That is 7,556 US Core scores, a little fewer than the 8,397 in the 10 November release. No Discipline (BAR, ISC or TCP) scores were included; the October Discipline window has its own release date.",
      },
      { type: "h2", text: "If your score isn't out yet" },
      {
        type: "p",
        text: "Core scores follow the date the AICPA receives your exam file, not the date you sat. Check the remaining 2026 targets, including the October Discipline release, on our score release dates page, which copies the AICPA's schedule.",
      },
    ],
    whyItMatters: [
      "If you passed, your credit window has started (from the score release date at most boards). Note the date in the credit window calculator.",
      "If you didn't, the score report shows your weaker areas; book a retake for the next window rather than waiting.",
    ],
    sources: [{ label: "NASBA: Exam News, Nov. 24, 2026 score release", url: "https://nasba.org/exams/news/" }],
    related: [
      { label: "Score release dates", href: "/cpa-score-release-dates" },
      { label: "Credit window calculator", href: "/tools/cpa-credit-window-calculator" },
      { label: "Retake strategy", href: "/blog/cpa-exam-retake-strategy-failed-attempt" },
    ],
  },
  {
    slug: "secure-2-auto-enrollment-final-rules",
    title: "Final SECURE 2.0 rules: new 401(k) and 403(b) plans must enrol workers automatically from 2028",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "Treasury and the IRS have issued final regulations on automatic enrollment. Covered plans must start employees at 3% or more and raise it each year to at least 10%, for plan years beginning after 2027.",
    eventDate: "2026-11-17",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 17 November 2026 Treasury and the IRS issued final regulations implementing the SECURE 2.0 requirement for automatic enrollment in 401(k) and 403(b) plans (news release IR-2026-141).",
      },
      { type: "h2", text: "What the rules require" },
      {
        type: "list",
        items: [
          "Eligible employees are enrolled automatically at a default rate of at least 3% of pay.",
          "The rate rises by at least one percentage point a year until it reaches at least 10%, with a maximum of 15%.",
          "The rules generally apply to plan years beginning after 31 December 2027.",
          "Exceptions are clarified for qualifying small and new businesses, governmental plans, church plans and SIMPLE 401(k) plans.",
        ],
      },
      {
        type: "p",
        text: "Treasury estimates the provision's effect at an average of $4.2 billion a year over 2023–2032. Employees can still opt out or choose a different rate.",
      },
    ],
    whyItMatters: [
      "Retirement plans are tested in REG and TCP. Automatic enrollment is a SECURE 2.0 rule worth knowing alongside catch-up contributions and RMD changes.",
      "Payroll and benefits teams in India supporting US employers will need to set up the default and escalation rates for new plans.",
    ],
    sources: [
      {
        label: "IRS: IR-2026-141, Treasury, IRS issue final rules to help hardworking Americans build a financially secure retirement (17 November 2026)",
        url: "https://www.irs.gov/newsroom/treasury-irs-issue-final-rules-to-help-hardworking-americans-build-a-financially-secure-retirement",
      },
    ],
    related: [
      { label: "REG: retirement plans", href: "/cpa/reg/retirement-plans-and-tax-planning-basics" },
      { label: "TCP: retirement planning", href: "/cpa/tcp/retirement-planning-strategies" },
      { label: "2027 retirement limits", href: "/pulse/irs-2027-retirement-plan-limits" },
    ],
  },
  {
    slug: "aicpa-soc-2-description-criteria-exposure-draft-2027",
    title: "AICPA proposes 2027 updates to SOC 2 description criteria, with new guidance on cloud and AI",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "Exposure drafts on the SOC 2 description criteria and the trust services criteria add implementation guidance on cloud computing, AI and machine learning, and APIs. Comments are due 15 January 2027.",
    eventDate: "2026-11-17",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 17 November 2026 the AICPA asked for comments on an exposure draft of the 2027 Description Criteria for a Description of a Service Organization's System in a SOC 2 Report. A related exposure draft on the Trust Services Criteria has the same comment deadline: 15 January 2027.",
      },
      { type: "h2", text: "What changes" },
      {
        type: "list",
        items: [
          "New implementation guidance on cloud computing, AI and machine learning, application programming interfaces (APIs) and modern software architectures.",
          "The nine description areas are kept, including complementary subservice organization controls and significant system incidents.",
          "More emphasis on applying materiality when deciding what the system description must include.",
        ],
      },
    ],
    whyItMatters: [
      "SOC engagements are a full blueprint area of ISC (15–25%). The exam tests current criteria, so learn the existing DC 200 and trust services criteria until the update is final and effective.",
      "Indian firms that provide SOC reporting support, and many SaaS and cloud companies based in India, will see these changes in their reports.",
    ],
    sources: [
      {
        label: "AICPA & CIMA: AICPA Seeks Feedback on Proposed Updates to SOC 2 Description Criteria (17 November 2026)",
        url: "https://www.aicpa-cima.com/news/article/aicpa-seeks-feedback-on-proposed-updates-to-soc-2-r-description-criteria",
      },
    ],
    related: [
      { label: "ISC: SOC engagements", href: "/cpa/isc/soc-engagements" },
      { label: "SOC 1 vs SOC 2 explained", href: "/blog/soc-1-vs-soc-2-reports" },
    ],
  },
  {
    slug: "irs-agency-financial-report-fy2026",
    title: "GAO gives the IRS a clean audit opinion for the 27th year in a row",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "The IRS's Agency Financial Report for fiscal 2026 reports unmodified opinions from the Government Accountability Office on both its financial statements and its internal control over financial reporting.",
    eventDate: "2026-11-12",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 12 November 2026 the IRS published its Agency Financial Report for fiscal year 2026 (news release IR-2026-137, Publication 5456). For the 27th consecutive year, the Government Accountability Office (GAO) issued unmodified audit opinions on the IRS's financial statements and on its internal control over financial reporting.",
      },
      {
        type: "p",
        text: "The IRS also received its fourth consecutive Certificate of Excellence in Accountability Reporting, and a best-in-class award for its discussion of enterprise risk management.",
      },
    ],
    whyItMatters: [
      "It is a real example of an integrated audit: one auditor reporting on both the financial statements and internal control over financial reporting, as auditors of large US public companies do.",
      "Remember the vocabulary for AUD: an 'unmodified' opinion is a clean opinion; qualified, adverse and disclaimers are modified opinions.",
      "Government auditing (GAO's Yellow Book) and governmental reporting appear in AUD, FAR and BAR.",
    ],
    sources: [
      {
        label: "IRS: IR-2026-137, IRS shares Agency Financial Report for fiscal year 2026 (12 November 2026)",
        url: "https://www.irs.gov/newsroom/irs-shares-agency-financial-report-for-fiscal-year-2026",
      },
    ],
    related: [
      { label: "AUD: audit reports", href: "/cpa/aud/audit-reports" },
      { label: "Audit opinions explained", href: "/blog/types-of-audit-opinions" },
    ],
  },
  {
    slug: "irs-get-ready-2027-filing-season",
    title: "IRS starts its 'Get Ready' reminders for the 2027 filing season, flagging the new deductions",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "The first reminder points taxpayers to the new deductions for qualified tips, overtime, car loan interest and seniors, and to online accounts and direct deposit as paper refund checks are phased out.",
    eventDate: "2026-11-16",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 16 November 2026 the IRS issued the first of its 'Get Ready' reminders for returns filed in 2027 (news release IR-2026-140).",
      },
      {
        type: "list",
        items: [
          "It highlights deductions under the new law for qualified tips, qualified overtime compensation, qualified passenger vehicle loan interest and the enhanced deduction for seniors.",
          "It encourages taxpayers to use IRS online accounts and the IRS app.",
          "It recommends direct deposit, noting that paper refund checks are being phased out.",
        ],
      },
    ],
    whyItMatters: [
      "These deductions are new and will enter the exam as the tax-year window catches up. Check which tax year your review materials cover.",
      "If you prepare US individual returns, the January–April 2027 season will be the first full season with these deductions.",
    ],
    sources: [
      {
        label: "IRS: IR-2026-140, Take steps now to make tax filing in 2027 easier (16 November 2026)",
        url: "https://www.irs.gov/newsroom/irs-reminder-take-steps-now-to-make-tax-filing-in-2027-easier",
      },
    ],
    related: [
      { label: "REG: adjustments and deductions", href: "/cpa/reg/individual-taxation-adjustments-and-deductions" },
      { label: "2027 tax figures", href: "/pulse/irs-2027-inflation-adjustments" },
    ],
  },
  {
    slug: "fasb-cash-equivalents-digital-assets-proposal",
    title: "FASB proposal: when certain digital assets can count as cash equivalents",
    category: "accounting-regulation",
    status: "reported",
    summary:
      "A proposed update to Topic 230 would use illustrative examples to show how the cash equivalents definition applies to certain digital assets, and require annual disclosure of what cash equivalents contain. Comments close 19 November 2026.",
    eventDate: "2026-09-30",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "FASB has an open proposal, Statement of Cash Flows (Topic 230): Cash Equivalents—Disclosure Enhancement and Evaluation of Certain Digital Assets, according to the Technical Accounting Forum's summary of FASB activity. We could not read FASB's own page, so this story is marked as reported.",
      },
      { type: "h2", text: "What it proposes" },
      {
        type: "list",
        items: [
          "Illustrative examples showing how the existing definition of cash equivalents applies to certain digital assets.",
          "For entities that present such assets as cash equivalents, an annual disclosure of the significant components of cash equivalents and their amounts.",
          "FASB asked for feedback on the examples, the disclosure, transition, effective date, and costs and benefits. Comments close on 19 November 2026.",
        ],
      },
    ],
    whyItMatters: [
      "Cash equivalents are short-term, highly liquid investments readily convertible to known amounts of cash with insignificant risk of changes in value — a definition FAR tests directly. The proposal would apply it to digital assets rather than change it.",
      "It is a proposal. Most crypto assets are still accounted for under ASC 350-60 at fair value, not as cash equivalents.",
    ],
    sources: [{ label: "Technical Accounting Forum: Q3 2026 FASB updates", url: "https://technicalaccountingforum.com/q3-2026-fasb-updates/" }],
    related: [
      { label: "FAR: statement of cash flows", href: "/cpa/far/statement-of-cash-flows" },
      { label: "FAR: cash and receivables", href: "/cpa/far/cash-receivables-and-bad-debts" },
    ],
  },
  {
    slug: "fasb-codification-improvements-proposal-2026",
    title: "FASB's codification improvements proposal: 21 fixes, including removing 'extraordinary items' references",
    category: "accounting-regulation",
    status: "reported",
    summary:
      "The proposal clarifies guidance, corrects errors and makes minor improvements across the Codification, such as comparative statements, the CECL practical expedient and long-lived asset impairment scope.",
    eventDate: "2026-09-30",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "FASB's proposed Accounting Standards Update, Codification Improvements, addresses 21 separate issues to clarify existing guidance, correct errors or make minor improvements, according to the Technical Accounting Forum. Comments close on 19 November 2026.",
      },
      { type: "h2", text: "Examples of the issues" },
      {
        type: "list",
        items: [
          "Clarifying requirements for comparative financial statements.",
          "Clarifying the scope of the practical expedient and policy election used in estimating expected credit losses.",
          "Clarifying the scope of the guidance on impairment or disposal of long-lived assets.",
          "Removing remaining references to extraordinary items.",
          "Removing a reference to the implied fair value of goodwill.",
        ],
      },
    ],
    whyItMatters: [
      "Two of these tidy up changes candidates already study: extraordinary items were eliminated by ASU 2015-01, and implied fair value of goodwill went with ASU 2017-04's one-step impairment test.",
      "Codification improvements rarely change practice, but they show how FASB keeps the Codification consistent.",
    ],
    sources: [{ label: "Technical Accounting Forum: Q3 2026 FASB updates", url: "https://technicalaccountingforum.com/q3-2026-fasb-updates/" }],
    related: [
      { label: "FAR: balance sheet and income statement", href: "/cpa/far/balance-sheet-and-income-statement-preparation" },
      { label: "FAR: intangibles and goodwill", href: "/cpa/far/intangible-assets-and-goodwill" },
    ],
  },
  {
    slug: "nasba-cpa-mobile-app-one-year",
    title: "NASBA's CPA Mobile App turns one: India is its second-largest Android market",
    category: "candidates",
    status: "confirmed",
    summary:
      "NASBA reports 87,590 downloads in the app's first year. India accounts for 20.3% of Android downloads and 3.42% on iOS. The app now shows Prometric appointments and accepts Apple Pay and Google Pay.",
    eventDate: "2026-11-04",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 4 November 2026 NASBA marked one year of its CPA Mobile App, reporting 87,590 total downloads as of 2 November.",
      },
      {
        type: "table",
        head: ["Platform", "Downloads", "US share", "India share"],
        rows: [
          ["Android", "15,286", "52.8%", "20.3%"],
          ["iOS", "80,873", "83.6%", "3.42%"],
        ],
      },
      { type: "p", text: "Figures as published by NASBA. The platform figures add up to more than the stated total, and NASBA's post does not explain the difference." },
      { type: "h2", text: "What the app does now" },
      {
        type: "list",
        items: [
          "Apple Pay and Google Pay for payments.",
          "Prometric appointments shown in the app.",
          "NASBot, NASBA's assistant, built in.",
          "Planned: integration with licensing systems and more CPE audit functions.",
        ],
      },
    ],
    whyItMatters: [
      "If you apply through a NASBA-served board, the app is an official way to track your exam steps from your phone.",
      "India's large Android share shows how many Indian candidates are now in NASBA's pipeline.",
    ],
    sources: [
      {
        label: "NASBA: CPA Mobile App Celebrates One-Year Anniversary (4 November 2026)",
        url: "https://nasba.org/blog/2026/11/04/cpa-mobile-app-celebrates-one-year-anniversary/",
      },
    ],
    related: [
      { label: "How to apply through NASBA", href: "/blog/how-to-apply-for-us-cpa-exam-through-nasba" },
      { label: "Score release dates", href: "/cpa-score-release-dates" },
    ],
  },
  {
    slug: "aicpa-gambling-session-method-guidance-request",
    title: "AICPA asks the IRS for clear rules on recording gambling wins and losses by 'session'",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "With a new 90% limit on deductible wagering losses, the AICPA wants Treasury to define a gambling session, set a safe harbor and say which records prove gains and losses.",
    eventDate: "2026-11-12",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 12 November 2026 the AICPA asked Treasury and the IRS for practical guidance on the 'session method' for measuring and substantiating gambling gains and losses. It notes that proposed regulations (REG-113229-25) on Section 165(d) and Form W-2G do not address how taxpayers should measure, substantiate and report them, and refers to the new 90% limitation on wagering losses.",
      },
      { type: "h2", text: "The AICPA's three requests" },
      {
        type: "list",
        items: [
          "Define a gambling session and provide a safe harbor.",
          "Specify which records substantiate gains and losses, including account histories and win-loss statements.",
          "Apply the session method consistently across table games, horse racing and electronic gaming.",
        ],
      },
    ],
    whyItMatters: [
      "Gambling winnings and losses are a REG gross income and deductions topic, and the 90% limit is a recent change. Check which rule your review materials use.",
      "It shows how professional bodies influence guidance after a law changes, a process TCP's research area touches on.",
    ],
    sources: [
      {
        label: "AICPA & CIMA: AICPA Seeks Specific, Practical Guidance for Reporting Gambling Gains and Losses (12 November 2026)",
        url: "https://www.aicpa-cima.com/news/article/aicpa-seeks-specific-practical-guidance-for-reporting-gambling-gains-and-losses",
      },
    ],
    related: [
      { label: "REG: gross income", href: "/cpa/reg/individual-taxation-gross-income" },
      { label: "TCP: tax research", href: "/cpa/tcp/tax-research-and-documentation" },
    ],
  },
  {
    slug: "sec-fy2027-examination-priorities",
    title: "SEC sets fiscal 2027 examination priorities, including 'super intelligence' and tokenization",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "The Division of Examinations will focus on adviser fiduciary duties, private funds and private credit, cybersecurity and operational resilience, emerging technologies and market infrastructure across more than 34,000 registrants.",
    eventDate: "2026-10-23",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 23 October 2026 the SEC published its Division of Examinations' priorities for fiscal year 2027 (press release 2026-109). The examinations cover more than 34,000 registrants, such as investment advisers, broker-dealers and market infrastructure.",
      },
      { type: "h2", text: "Main areas" },
      {
        type: "list",
        items: [
          "Investment advisers' fiduciary obligations, conflicts of interest and compliance programmes.",
          "Retail investor protection for complex, higher-risk and illiquid products.",
          "Private funds and private credit.",
          "Broker-dealer financial responsibility, trading, supervision and anti-money laundering.",
          "Operational resiliency, cybersecurity and protection of customer information.",
          "Emerging technologies, including what the SEC calls 'super intelligence'.",
          "Market infrastructure, including Treasury clearing and tokenization.",
        ],
      },
      { type: "p", text: "The SEC says the list is not exhaustive and its focus may change during the year." },
    ],
    whyItMatters: [
      "Cybersecurity, customer data protection and operational resilience are ISC topics, seen here from the regulator's side.",
      "Auditors of broker-dealers (overseen by the PCAOB) and SOC report providers to financial firms will see these priorities in their clients' risks.",
    ],
    sources: [
      {
        label: "SEC: Press release 2026-109, SEC Announces Fiscal Year 2027 Examination Priorities (23 October 2026)",
        url: "https://www.sec.gov/newsroom/press-releases/2026-109-sec-announces-fiscal-year-2027-examination-priorities",
      },
    ],
    related: [
      { label: "ISC: security fundamentals", href: "/cpa/isc/security-fundamentals" },
      { label: "ISC: incident response", href: "/cpa/isc/incident-response" },
    ],
  },
  {
    slug: "sec-false-filings-fraud-form-adv-form-d",
    title: "SEC charges two entities over a $130 million fraud that used false SEC filings to look legitimate",
    category: "industry",
    status: "confirmed",
    summary:
      "The firms allegedly filed false Form ADV and Form D documents, then showed them to retail investors as proof of SEC 'licensing'. A filing on the SEC's website is not an SEC endorsement.",
    eventDate: "2026-10-29",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 29 October 2026 the SEC charged BG Wealth Sharing Ltd and DSJ Exchange Pty Ltd in a fraud that raised about $130 million from tens of thousands of retail investors (press release 2026-110).",
      },
      {
        type: "p",
        text: "According to the SEC's complaint, the defendants submitted false Form ADV and Form D filings, which were publicly visible, and shared them with investors as supposed proof that they were licensed by the SEC. The SEC has removed the filings from its website and is seeking injunctions, disgorgement with interest and civil penalties.",
      },
    ],
    whyItMatters: [
      "Forms filed with the SEC are not reviewed or approved just because they appear on its website. Investors, and the accountants advising them, should not treat a filing as an endorsement.",
      "Form D relates to exempt private offerings under Regulation D, and Form ADV to investment adviser registration — both touch BAR and REG securities topics.",
      "Scams often target Indian retail investors with 'SEC registered' claims. Verify through official sources, never through documents a promoter sends.",
    ],
    sources: [
      {
        label: "SEC: Press release 2026-110, Two Entities Charged in $130 Million Fraud Scheme That Used False SEC Filings (29 October 2026)",
        url: "https://www.sec.gov/newsroom/press-releases/2026-110-two-entities-charged-130-million-fraud-scheme-used-false-sec-filings-boost-investor-confidence",
      },
    ],
    related: [
      { label: "BAR: public company reporting", href: "/cpa/bar/public-company-reporting-topics" },
      { label: "AUD: fraud risk", href: "/cpa/aud/fraud-risk" },
    ],
  },
  {
    slug: "irs-fiscal-2026-results",
    title: "IRS fiscal 2026: a record $5.6 trillion collected and an average income tax rate of 12.6%",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "Collections rose nearly 5%, refunds claimed rose 17% and the average refund 11%. The IRS also reports $38 billion of identity-theft refund fraud stopped and fast growth in online accounts.",
    eventDate: "2026-10-29",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 29 October 2026 the IRS reported its results for fiscal year 2026 (news release IR-2026-129). The figures below are as it published them.",
      },
      {
        type: "table",
        head: ["Measure", "Fiscal 2026"],
        rows: [
          ["Taxes collected", "$5.6 trillion, up nearly 5%"],
          ["Average federal income tax rate (tax year 2025 returns filed by mid-July)", "12.6%, down 4% from 2025"],
          ["Total refunds claimed", "Up 17%"],
          ["Average refund", "Up 11%"],
          ["E-filers refunded in under 21 days", "About 90%"],
          ["Refunds by direct deposit", "Up 12%"],
          ["Identity-theft refund fraud stopped", "About $38 billion"],
        ],
      },
      { type: "h2", text: "Digital services" },
      {
        type: "list",
        items: [
          "Individual Online Account users rose 34% to about 37.6 million, with payments up 57% to more than $133.6 billion.",
          "Tax Pro Account users rose 57% to about 513,000.",
          "More than 90% of Form 940 and more than 80% of Form 941 employment tax returns were processed electronically.",
          "The IRS says nearly 70 million Trump Accounts are open and 27 million funded.",
        ],
      },
      {
        type: "p",
        text: "The IRS says the average rate fell across all income categories.",
      },
    ],
    whyItMatters: [
      "The 2025 law changes (extra deductions, a higher child tax credit and more) are now visible in real returns. REG and TCP will test them as they come into the exam's tax-year window.",
      "Tax teams in India serving US clients will see the same trend: more refunds, more electronic processing and more use of the IRS's online accounts.",
      "Identity-theft refund fraud is a reminder of why preparers have strict rules on protecting client data.",
    ],
    sources: [
      {
        label: "IRS: IR-2026-129, IRS achieved historic performance in 2026 for American taxpayers (29 October 2026)",
        url: "https://www.irs.gov/newsroom/irs-achieved-historic-performance-in-2026-for-american-taxpayers-efficiently-delivering-new-tax-benefits-to-working-families",
      },
    ],
    related: [
      { label: "REG: filing status, credits and AMT", href: "/cpa/reg/filing-status-credits-and-amt" },
      { label: "REG: IRS procedures", href: "/cpa/reg/irs-procedures-and-appeals" },
    ],
  },
  {
    slug: "fasb-2026-final-standards-pik-dividends-sale-restrictions",
    title: "FASB's 2026 final standards so far: PIK dividends and equity securities with sale restrictions",
    category: "accounting-regulation",
    status: "reported",
    summary:
      "ASU 2026-01 sets how paid-in-kind dividends on equity-classified preferred stock are first measured. ASU 2026-03 requires investment companies to reflect contractual sale restrictions in fair value.",
    eventDate: "2026-09-30",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "FASB has issued several final Accounting Standards Updates in 2026. This story covers two that firms' technical summaries describe in detail. We could not open FASB's own pages, so it is marked as reported.",
      },
      { type: "h2", text: "ASU 2026-01: paid-in-kind dividends on preferred stock" },
      {
        type: "list",
        items: [
          "Title: Equity (Topic 505): Initial Measurement of Paid-in-Kind Dividends on Equity-Classified Preferred Stock. Issued in spring 2026.",
          "The rule: in-scope PIK dividends are initially measured using the PIK rate stated in the preferred stock agreement, applied to the liquidation value of the outstanding preferred stock. Practice had varied, with some issuers using fair value.",
          "The entry: debit retained earnings (or additional paid-in capital if there is a deficit), credit preferred stock.",
          "Scope: preferred stock classified in permanent or temporary equity. Liability-classified preferred stock is excluded.",
          "Effective: annual periods beginning after 15 December 2026, so 2027 for calendar-year companies. Early adoption is permitted, with a choice of prospective or modified retrospective transition.",
        ],
      },
      { type: "h2", text: "ASU 2026-03: equity securities subject to contractual sale restrictions" },
      {
        type: "list",
        items: [
          "Title: Fair Value Measurement (Topic 820): Investment Companies with Equity Securities Subject to Contractual Sale Restrictions. Issued in September 2026.",
          "The rule: an exception to Topic 820 that requires a contractual restriction on selling an equity security to be considered in measuring its fair value. Investment companies must also disclose the discount attributable to the restriction.",
          "Effective: annual periods beginning after 15 December 2027, with early adoption permitted.",
        ],
      },
      {
        type: "p",
        text: "The exception is notable because under ASC 820 a contractual sale restriction is usually treated as a characteristic of the holder, not of the asset, and so is not reflected in fair value.",
      },
    ],
    whyItMatters: [
      "FAR tests preferred stock and dividends, and BAR tests fair value. Both updates are effective in 2027 or later, so check when they become eligible for testing before you study them.",
      "The ASC 820 rule that entity-specific restrictions don't reduce fair value is a classic exam point. ASU 2026-03 is a narrow exception for investment companies, so don't over-apply it.",
    ],
    sources: [
      { label: "Uniqus: FASB's Accounting Standards Update ASU 2026-01", url: "https://uniqus.com/fasbs-accounting-standards-update-asu-2026-01/" },
      { label: "Technical Accounting Forum: Q3 2026 FASB updates", url: "https://technicalaccountingforum.com/q3-2026-fasb-updates/" },
    ],
    related: [
      { label: "FAR: equity and EPS", href: "/cpa/far/equity-and-earnings-per-share" },
      { label: "FAR: investments", href: "/cpa/far/investments-debt-and-equity-securities" },
      { label: "Fair value levels explained", href: "/blog/fair-value-hierarchy-level-1-2-3" },
    ],
  },
  {
    slug: "fasb-mortgage-servicing-rights-recapture-proposal",
    title: "FASB proposal: include 'recapture' when valuing residential mortgage servicing rights",
    category: "accounting-regulation",
    status: "reported",
    summary:
      "The proposed update to Subtopic 860-50 would require servicers to include the value of refinancing a borrower and keeping the servicing. The American Bankers Association wants the guidance made less prescriptive.",
    eventDate: "2026-11-10",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 23 September 2026 FASB proposed amendments to Transfers and Servicing—Servicing Assets and Liabilities (Subtopic 860-50), based on a recommendation of the Emerging Issues Task Force, the Journal of Accountancy reported.",
      },
      { type: "h2", text: "The issue" },
      {
        type: "p",
        text: "'Recapture' is a servicer's ability to persuade a borrower to refinance and keep servicing the new loan. Current guidance does not say whether that value belongs in the measurement of a residential mortgage servicing right, and practice varies.",
      },
      { type: "h2", text: "What FASB proposes" },
      {
        type: "p",
        text: "An entity would include the effects of recapture when measuring a residential mortgage servicing right, valuing all rights and obligations of the servicing contract, including recapture, under Topic 820, Fair Value Measurement. The comment period closed in November.",
      },
      { type: "h2", text: "The banks' response" },
      {
        type: "p",
        text: "In a letter reported by the ABA Banking Journal on 10 November 2026, the American Bankers Association asked FASB to change guidance that it says limits preparers' use of a market participant perspective, to point preparers to existing fair value guidance, and to keep the proposed effective date and transition. It warned against \"unnecessary prescriptiveness\".",
      },
    ],
    whyItMatters: [
      "Servicing assets are a FAR transfers topic, and the market participant perspective is central to fair value in BAR. Learn the current rules for the exam; this is a proposal.",
      "Mortgage servicing valuation is common work at Indian centres supporting US banks and mortgage companies.",
    ],
    sources: [
      {
        label: "Journal of Accountancy: FASB proposes update to residential mortgage servicing rights guidance (23 September 2026)",
        url: "https://www.journalofaccountancy.com/news/2026/sep/fasb-proposes-update-to-residential-mortgage-servicing-rights-guidance/",
      },
      {
        label: "ABA Banking Journal: ABA suggests changes to mortgage servicing rights accounting standards update (10 November 2026)",
        url: "https://bankingjournal.aba.com/2026/11/aba-suggests-changes-to-mortgage-servicing-rights-accounting-standards-update/",
      },
    ],
    related: [
      { label: "FAR: receivables", href: "/cpa/far/cash-receivables-and-bad-debts" },
      { label: "Fair value levels explained", href: "/blog/fair-value-hierarchy-level-1-2-3" },
    ],
  },
  {
    slug: "sec-enforcement-results-fy2026",
    title: "SEC enforcement in fiscal 2026: 348 actions, $1.095 billion ordered, auditors among those charged",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "The SEC filed 348 enforcement actions in the year to 30 September 2026, returned about $731 million to harmed investors and charged at least one individual in two-thirds of standalone cases.",
    eventDate: "2026-11-10",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 10 November 2026 the Securities and Exchange Commission published its enforcement results for fiscal year 2026, which ended on 30 September (press release 2026-113).",
      },
      {
        type: "table",
        head: ["Measure", "Fiscal 2026"],
        rows: [
          ["Enforcement actions filed", "348"],
          ["Of which standalone actions", "235"],
          ["Of which follow-on administrative proceedings", "113"],
          ["Monetary relief ordered", "$1.095 billion"],
          ["Disgorgement and prejudgment interest", "$752 million"],
          ["Civil penalties", "$343 million"],
          ["Returned to harmed investors", "About $731 million, to more than 250,000 investors"],
          ["Whistleblower tips received", "About 26,000"],
          ["Whistleblower awards", "More than $158 million to 65 individuals"],
        ],
      },
      { type: "h2", text: "Accounting and audit cases in the release" },
      {
        type: "list",
        items: [
          "An audit engagement partner, in a settled action over negligent audits of FTX that resulted in a GAAP violation.",
          "EisnerAmper LLP, for failing to audit a mutual fund's financial statements in line with PCAOB standards.",
          "A New Jersey-based CPA, for failing to comply with auditor independence rules and several PCAOB standards.",
          "Archer-Daniels-Midland and two former executives, settled charges of materially inflating a key segment's performance.",
          "Two former executives who failed to disclose to the auditor at least $290,000 of personal or unauthorised expenses paid by the company.",
          "A former CFO of The Bancorp who directed a 10-K filing knowing the auditors had not given final approval.",
          "Key Tronic and two senior executives, for books-and-records and internal control violations involving false inventory entries.",
        ],
      },
      {
        type: "p",
        text: "The SEC lists accounting fraud and auditor misconduct among its priorities, handled by its Financial Reporting and Accounting Unit, and says it continued close coordination with the PCAOB. Enforcement Director David Woodcock said the focus is on \"rigorous investigations, pursuing consequential misconduct\".",
      },
    ],
    whyItMatters: [
      "Several of these cases are textbook AUD and BAR topics: independence, management misrepresentations to the auditor, inventory fraud and internal control failures.",
      "Individuals were charged in two-thirds of standalone actions. CFOs and engagement partners carry personal risk, not just their firms.",
      "Companies that remediated and cooperated sometimes avoided civil penalties, a pattern worth knowing for the ethics side of the exam.",
    ],
    sources: [
      {
        label: "SEC: Press release 2026-113, SEC Announces Enforcement Annual Results for Fiscal Year 2026 (10 November 2026)",
        url: "https://www.sec.gov/newsroom/press-releases/2026-113-sec-announces-enforcement-annual-results-fiscal-year-2026",
      },
    ],
    related: [
      { label: "AUD: fraud risk", href: "/cpa/aud/fraud-risk" },
      { label: "BAR: public company reporting", href: "/cpa/bar/public-company-reporting-topics" },
      { label: "AUD: audit reports", href: "/cpa/aud/audit-reports" },
    ],
  },
  {
    slug: "aicpa-2026-trends-report",
    title: "AICPA 2026 Trends: first-time CPA candidates at their highest since 2018",
    category: "candidates",
    status: "confirmed",
    summary:
      "The AICPA's annual report finds accounting bachelor's completions up 8.5% in 2024–25, enrolments growing for a third year, and first-time exam candidates, unique candidates and passers at multi-year highs.",
    eventDate: "2026-11-04",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 4 November 2026 the AICPA published its 2026 Trends report on accounting education, the CPA Exam and public accounting firms' hiring of recent graduates. The headline findings on its summary page:",
      },
      {
        type: "list",
        items: [
          "Accounting bachelor's degree completions rose 8.5% in 2024–25, the first increase in recent years.",
          "Master's completions declined, though combined bachelor's and master's completions increased.",
          "Accounting enrolments grew for a third consecutive year, with strong growth in four-year undergraduate programmes.",
          "First-time CPA Exam candidates reached their highest level since 2018, excluding the temporary surge around the CPA Evolution transition.",
          "Unique candidates and exam passers reached multi-year highs.",
          "Accounting graduates remain the majority of new graduate hires reported by participating firms.",
        ],
      },
      {
        type: "p",
        text: "The detailed figures are in the full report, which the AICPA publishes as a downloadable presentation. We have reported only what the summary page states.",
      },
    ],
    whyItMatters: [
      "More candidates is good news for the profession, and it also means more competition for entry-level roles. A licence, not just passed sections, is what sets you apart.",
      "The fall in master's completions fits the new licensure pathways that no longer require a fifth year of study, which also helps candidates with a three-year Indian degree.",
      "Rising pass counts and steady pass rates show that more people are passing, not that the exam got easier.",
    ],
    sources: [
      {
        label: "AICPA: 2026 Trends, a report on accounting education, the CPA Exam and public accounting firms' hiring of recent graduates (4 November 2026)",
        url: "https://www.aicpa-cima.com/resources/article/2026-trends-a-report-on-accounting-education-the-cpa-exam-and-public-accounting-firms-hiring-of-recent-graduates",
      },
    ],
    related: [
      { label: "Pass rate tracker", href: "/cpa-exam-pass-rates" },
      { label: "CPA licensure pathways", href: "/cpa-licensure-pathways" },
      { label: "Start here", href: "/start-here" },
    ],
  },
  {
    slug: "ifrs-new-leadership-sam-woods-steven-maijoor",
    title: "New leadership at the IFRS Foundation: Sam Woods chairs the IASB, Steven Maijoor the Trustees from January",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "The former head of the UK Prudential Regulation Authority became IASB Chair on 1 October 2026. The Trustees also plan smaller boards of 10 members from 2028 and an ISSB seat in Geneva.",
    eventDate: "2026-11-09",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "Sam Woods became Chair of the International Accounting Standards Board on 1 October 2026, for a five-year term. He was previously Deputy Governor of the Bank of England and Chief Executive of the UK Prudential Regulation Authority. He succeeds Andreas Barckow, whose term ended in June 2026. The IFRS Foundation published an interview with him on 9 November.",
      },
      {
        type: "p",
        text: "Steven Maijoor, a former Chair of the European Securities and Markets Authority and a Trustee since 2023, becomes Chair of the IFRS Foundation Trustees on 1 January 2027. He succeeds Erkki Liikanen, Chair since 2018.",
      },
      { type: "h2", text: "Other changes under way" },
      {
        type: "list",
        items: [
          "The Trustees expect the IASB and the International Sustainability Standards Board (ISSB) to have 10 members each from 2028. A consultation on the constitution changes needed closed on 16 November 2026.",
          "The ISSB will have its seat in Geneva, with the office expected to open in mid-2027.",
          "The Foundation says more than 45 jurisdictions are using ISSB Standards.",
        ],
      },
    ],
    whyItMatters: [
      "India's Ind AS are converged with IFRS, so IASB decisions eventually reach Indian financial statements.",
      "FAR tests US GAAP, but IFRS differences still matter to candidates working for multinationals, and many Indian candidates already know IFRS from Ind AS.",
      "Exam point: the IASB is overseen by the IFRS Foundation Trustees, much as FASB is overseen by the Financial Accounting Foundation.",
    ],
    sources: [
      {
        label: "IFRS Foundation: Steven Maijoor to chair the Trustees, Sam Woods to chair the IASB (11 August 2026)",
        url: "https://www.ifrs.org/content/ifrs/home/news-and-events/news/2026/08/steven-maijoor-chair-trustees-sam-woods-chair-iasb.html",
      },
      {
        label: "IFRS Foundation: Meet the new IASB Chair, Sam Woods (9 November 2026)",
        url: "https://www.ifrs.org/news-and-events/news/2026/11/meet-new-iasb-chair-sam-woods.html",
      },
      {
        label: "IFRS Foundation: Trustees announce five-year plan, including a new ISSB seat in Geneva (18 August 2026)",
        url: "https://www.ifrs.org/news-and-events/news/2026/08/trustees-announce-five-year-plan/",
      },
    ],
    related: [
      { label: "FAR: conceptual framework", href: "/cpa/far/conceptual-framework-and-financial-statement-presentation" },
      { label: "Guide for Indian candidates", href: "/indian-candidates" },
    ],
  },
  {
    slug: "gasb-digital-reporting-discussion-memorandum",
    title: "GASB asks how government financial statements should be tagged for digital reporting; comments close 30 November",
    category: "accounting-regulation",
    status: "reported",
    summary:
      "A GASB discussion memorandum seeks early views on organising a GASB-GAAP taxonomy for voluntary digital reporting by state and local governments. It does not propose new standards.",
    eventDate: "2026-09-09",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "In September 2026 the Governmental Accounting Standards Board issued a discussion memorandum, Voluntary Digital Financial Reporting—Structural Design, according to CPA Practice Advisor and the Journal of Accountancy. It asks how the GASB-GAAP taxonomy should be organised so government financial statements can be digitised. We could not open GASB's own site, so this story is marked as reported.",
      },
      { type: "h2", text: "What GASB is asking about" },
      {
        type: "list",
        items: [
          "How GASB reporting requirements should be organised in the taxonomy.",
          "How to handle choices that GASB standards already allow.",
          "How to reflect presentation practices governments actually use.",
          "How to include government-specific information.",
        ],
      },
      {
        type: "p",
        text: "The memorandum does not propose new accounting standards or reporting requirements. Comments are due by 30 November 2026.",
      },
      { type: "h2", text: "Also from GASB: subsidies guidance" },
      {
        type: "p",
        text: "On 24 September 2026 GASB issued Implementation Guide 2026-1, Financial Reporting Model Improvements—Subsidies, with seven new questions and answers on applying Statement 103's subsidy requirements. Implementation guides are authoritative (category B) GAAP.",
      },
    ],
    whyItMatters: [
      "Governmental accounting is tested in FAR and BAR. Statement 103, the new reporting model, is the standard to know; this memorandum is background.",
      "Remember the GAAP hierarchy for governments: GASB Statements are category A, implementation guides category B.",
      "Digital, tagged financial statements are already required of SEC filers. Governments may follow on a voluntary basis.",
    ],
    sources: [
      {
        label: "CPA Practice Advisor: GASB mulls digitization of government financial statements (9 September 2026)",
        url: "https://www.cpapracticeadvisor.com/2026/09/09/gasb-mulls-digitization-of-government-financial-statements/189942/",
      },
      {
        label: "Journal of Accountancy: GASB issues guidance for its reporting model related to subsidies (25 September 2026)",
        url: "https://www.journalofaccountancy.com/news/2026/sep/gasb-issues-guidance-for-its-reporting-model-related-to-subsidies/",
      },
    ],
    related: [
      { label: "FAR: governmental accounting", href: "/cpa/far/governmental-accounting" },
      { label: "BAR: government-wide statements", href: "/cpa/bar/government-wide-financial-statements" },
    ],
  },
  {
    slug: "key-dates-late-november-december-2026",
    title: "Dates to know: late November and December 2026",
    category: "candidates",
    status: "commentary",
    summary:
      "Core scores on 24 November, two standard-setter comment deadlines, PTIN expiry on 31 December and the new Opportunity Zones on 1 January. Every date comes from a story we have already sourced.",
    eventDate: "2026-11-17",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "A short calendar pulling together dates from recent Pulse stories. Each links back to the official source in the original story.",
      },
      {
        type: "table",
        head: ["Date", "What happens", "Who it matters to"],
        rows: [
          ["23 November 2026", "Comments close on FASB's proposal on consideration payable to a customer", "Revenue specialists; FAR readers"],
          ["24 November 2026", "Target date for the next Core score release (AUD, FAR, REG)", "Candidates who tested in early November"],
          ["30 November 2026", "Comments close on GASB's digital reporting discussion memorandum", "Government auditors"],
          ["31 December 2026", "2026 PTINs expire", "Anyone paid to prepare US returns"],
          ["1 January 2027", "New Opportunity Zone designations take effect", "Tax advisers"],
          ["4 January 2027", "Comments close on FASB's indexation proposal for equity-linked contracts", "Technical accountants"],
        ],
      },
      {
        type: "p",
        text: "Score release dates are AICPA targets and can move. Check the score release page for the latest.",
      },
    ],
    whyItMatters: [
      "If you are waiting on a Core score, plan your next section around 24 November rather than guessing.",
      "If you prepare US returns for pay, renew your PTIN before January.",
    ],
    sources: [
      { label: "AICPA: CPA Exam score release timeline", url: "https://www.aicpa-cima.com/resources/article/find-out-when-youll-get-your-cpa-exam-score" },
      { label: "IRS: IR-2026-130, renew PTINs for 2027", url: "https://www.irs.gov/newsroom/irs-reminder-tax-professionals-should-renew-their-ptins-for-2027" },
      {
        label: "IRS: IR-2026-132, Opportunity Zones designations",
        url: "https://www.irs.gov/newsroom/treasury-irs-announce-opportunity-zones-designations-for-over-6500-communities-across-america",
      },
    ],
    related: [
      { label: "Score release dates", href: "/cpa-score-release-dates" },
      { label: "Exam countdown", href: "/tools/cpa-exam-countdown" },
    ],
  },
  {
    slug: "pcaob-delinquency-notices-97-firms",
    title: "PCAOB moves to withdraw the registrations of 97 audit firms in its first use of a 2024 rule",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "The US audit regulator sent Notices of Delinquency and Impending Withdrawal to 97 registered firms under Rule 2107(h), a process meant to clear inactive firms from its public register.",
    eventDate: "2026-11-06",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 6 November 2026 the Public Company Accounting Oversight Board announced that it had sent a Notice of Delinquency and Impending Withdrawal to 97 PCAOB-registered audit firms under Rule 2107(h), Constructive Withdrawal Requests.",
      },
      {
        type: "p",
        text: "The Board adopted the rule in November 2024 so that its public record lists only firms that are in operation and want to stay registered. This is the first time it has been used. Chairman Demetrios (Jim) Logothetis said the action gives investors \"a more accurate picture\" of the firms still active in public company auditing.",
      },
      { type: "h2", text: "What the release does not say" },
      {
        type: "p",
        text: "The PCAOB's announcement does not name the firms or list the delinquencies involved. It directs firms with questions to its Registration staff.",
      },
    ],
    whyItMatters: [
      "Registration with the PCAOB is a precondition for auditing US public companies and SEC-registered broker-dealers, including for firms outside the US. Several Indian firms are registered.",
      "For AUD, remember who does what: the PCAOB registers and inspects audit firms of issuers and sets their auditing standards, under SEC oversight.",
      "Keeping a registration means keeping up with required PCAOB filings even in years with no issuer clients.",
    ],
    sources: [
      {
        label: "PCAOB: PCAOB Issues Notices of Delinquency and Impending Withdrawal to 97 Audit Firms (6 November 2026)",
        url: "https://pcaobus.org/news-events/news-releases/news-release-detail/pcaob-issues-notices-of-delinquency-and-impending-withdrawal-to-97-audit-firms",
      },
    ],
    related: [
      { label: "Key terms: PCAOB, GAAS and issuers", href: "/faq/key-terms" },
      { label: "AUD: audit reports", href: "/cpa/aud/audit-reports" },
    ],
  },
  {
    slug: "opportunity-zones-6576-tracts-2027",
    title: "Treasury designates 6,576 new Opportunity Zones, effective 1 January 2027 for ten years",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "Every eligible census tract nominated by the states, territories and District of Columbia has been designated, 2,594 of them rural. The designations run for ten years from 1 January 2027.",
    eventDate: "2026-11-05",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 5 November 2026 Treasury and the IRS announced the new round of Qualified Opportunity Zone designations (news release IR-2026-132). All 6,576 eligible census tracts that were nominated have been designated, effective 1 January 2027, and they keep the designation for ten years.",
      },
      {
        type: "table",
        head: ["Figure", "As stated by the IRS"],
        rows: [
          ["Census tracts designated", "6,576"],
          ["Of which in rural areas", "2,594"],
          ["Tracts that were eligible for nomination", "25,332 (8,334 rural)"],
          ["Effective date", "1 January 2027"],
          ["Length of designation", "Ten years"],
        ],
      },
      {
        type: "p",
        text: "The IRS says the Working Families Tax Cuts legislation permanently renewed the Opportunity Zone incentive, which began under the Tax Cuts and Jobs Act of 2017, added enhanced incentives for rural communities and set up a redesignation process every ten years. It reports more than $110 billion of private investment since the incentives began.",
      },
      {
        type: "p",
        text: "The full list and a map are published by the Treasury's CDFI Fund.",
      },
    ],
    whyItMatters: [
      "Opportunity Zone investing is a gain-deferral planning tool, which puts it in TCP's property transactions area. The exams test enacted law only after the usual lag, so check your review course before relying on the new rules.",
      "US clients of Indian outsourcing firms in real estate and private equity will ask about the new zones in 2027.",
    ],
    sources: [
      {
        label: "IRS: IR-2026-132, Treasury, IRS announce Opportunity Zones designations for over 6,500 communities (5 November 2026)",
        url: "https://www.irs.gov/newsroom/treasury-irs-announce-opportunity-zones-designations-for-over-6500-communities-across-america",
      },
      { label: "CDFI Fund: Opportunity Zones list and map", url: "https://www.cdfifund.gov/opportunity-zones" },
    ],
    related: [
      { label: "TCP: property transactions planning", href: "/cpa/tcp/property-transactions-advanced-planning" },
      { label: "REG: gains, losses and like-kind exchanges", href: "/cpa/reg/property-transactions-gains-losses-and-like-kind-exchanges" },
    ],
  },
  {
    slug: "ptin-renewal-2027",
    title: "Preparers: 2026 PTINs expire on 31 December. Renewal for 2027 costs $18.75",
    category: "candidates",
    status: "confirmed",
    summary:
      "Anyone paid to prepare US federal returns needs a valid preparer tax identification number for 2027. Online renewal takes about 15 minutes; a paper Form W-12 takes about six weeks.",
    eventDate: "2026-11-04",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 4 November 2026 the IRS reminded tax professionals (news release IR-2026-130) that current preparer tax identification numbers (PTINs) expire on 31 December 2026 and must be renewed for 2027.",
      },
      { type: "h2", text: "The essentials" },
      {
        type: "list",
        items: [
          "Who needs one: anyone who prepares, or assists in preparing, federal tax returns or refund claims for compensation.",
          "Fee: $18.75, nonrefundable and nontransferable.",
          "Online: sign in to your PTIN account, choose 'Renew my PTIN', update your details and pay. The IRS says this takes about 15 minutes.",
          "By post: Form W-12. Paper applications take about six weeks.",
          "Enrolled agents should renew their PTINs too; their enrolment renewal cycle runs to 31 January 2027.",
        ],
      },
    ],
    whyItMatters: [
      "Many Indian professionals prepare US returns for US firms. If you are paid to prepare or help prepare them, the PTIN requirement applies to you, wherever you sit.",
      "REG tests preparer rules: who is a preparer, signing requirements and preparer penalties. The PTIN is the identifier behind all of them.",
      "Renew before the US filing season starts in January, when the system is busiest.",
    ],
    sources: [
      {
        label: "IRS: IR-2026-130, Tax professionals should renew their PTINs for 2027 (4 November 2026)",
        url: "https://www.irs.gov/newsroom/irs-reminder-tax-professionals-should-renew-their-ptins-for-2027",
      },
    ],
    related: [
      { label: "REG: tax procedures and penalties", href: "/cpa/reg/federal-tax-procedures-and-penalties" },
      { label: "REG: Circular 230", href: "/cpa/reg/circular-230-and-practitioner-ethics" },
    ],
  },
  {
    slug: "aicpa-ai-practice-aid-auditors",
    title: "AICPA issues a practice aid on AI: clients' use in financial reporting and firms' use in audits",
    category: "industry",
    status: "reported",
    summary:
      "The two-part aid covers how a client's use of AI affects the audit, including hallucinations and bias, and how audit firms should manage their own AI tools. More guidance is planned.",
    eventDate: "2026-11-16",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "The AICPA has released a practice aid to help auditors deal with artificial intelligence, according to CPA Practice Advisor's November 2026 roundup of AICPA news. We could not find the AICPA's own announcement, so this story is marked as reported.",
      },
      {
        type: "table",
        head: ["Part", "What it covers"],
        rows: [
          [
            "1. The client's use of AI in financial reporting",
            "Effects on risk assessment, data quality and the audit team's capabilities, and new risks such as hallucinations and bias",
          ],
          [
            "2. The audit firm's use of AI tools",
            "Firm quality management policies, engagement team competence, planning and partner responsibilities",
          ],
        ],
      },
      {
        type: "p",
        text: "The roundup says more guidance is planned on risk assessment and audit evidence for the first part, and more questions and answers for the second.",
      },
    ],
    whyItMatters: [
      "The 2027 AUD Blueprint adds AI-generated evidence, and ISC already tests emerging technology risks. Expect questions on how AI changes evidence reliability.",
      "Part two lines up with the quality management standards (SQMS 1): a firm's AI tools are resources the firm must govern.",
      "Indian audit support teams are often first to use firm AI tools, so the competence and supervision points apply directly.",
    ],
    sources: [
      {
        label: "CPA Practice Advisor: AICPA News, November 2026 (16 November 2026)",
        url: "https://www.cpapracticeadvisor.com/2026/11/16/aicpa-news-nov-2026-part-1/193970/",
      },
    ],
    related: [
      { label: "ISC: emerging technology", href: "/cpa/isc/emerging-technology-considerations" },
      { label: "AUD: evidence types and procedures", href: "/cpa/aud/evidence-types-and-procedures" },
    ],
  },
  {
    slug: "senate-passes-taxpayer-assistance-and-service-act",
    title: "Senate passes the Taxpayer Assistance and Service Act; the House is next",
    category: "accounting-regulation",
    status: "reported",
    summary:
      "The bill, passed by unanimous consent, would expand electronic access to taxpayer information, digitise IRS correspondence and add preparer oversight measures. It still needs to pass the House.",
    eventDate: "2026-11-16",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "The US Senate has passed the Taxpayer Assistance and Service (TAS) Act by unanimous consent, according to the AICPA as reported by CPA Practice Advisor. The AICPA welcomed the vote and credited Senate Finance Committee Chairman Crapo and Ranking Member Wyden.",
      },
      { type: "h2", text: "What the bill would do, as the AICPA describes it" },
      {
        type: "list",
        items: [
          "Expand electronic access to taxpayer information.",
          "Digitise IRS correspondence and returns.",
          "Improve online account functionality and expand callback technology.",
          "Give more visibility into IRS processing backlogs.",
          "Add measures on preparer oversight and support for taxpayers facing economic hardship.",
        ],
      },
      {
        type: "p",
        text: "The bill is not law. The AICPA says it will work with the House to advance it. We have not seen the bill number or text, so details may change.",
      },
    ],
    whyItMatters: [
      "If enacted, preparer oversight provisions would matter to anyone preparing US returns, including from India.",
      "Exams test enacted law. Treat this as context until it passes both chambers and is signed.",
    ],
    sources: [
      {
        label: "CPA Practice Advisor: AICPA News, November 2026 (16 November 2026)",
        url: "https://www.cpapracticeadvisor.com/2026/11/16/aicpa-news-nov-2026-part-1/193970/",
      },
    ],
    related: [{ label: "REG: IRS procedures", href: "/cpa/reg/irs-procedures-and-appeals" }],
  },
  {
    slug: "trump-accounts-employer-contributions-aicpa-comments",
    title: "Employer contributions to Trump Accounts: AICPA asks for simpler rules and a deadline extension",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "Proposed regulations let employers make tax-free contributions to employees' Trump Accounts of up to $2,500 per employee in 2026 and 2027. The AICPA calls the proposal administratively burdensome.",
    eventDate: "2026-10-16",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 16 October 2026 the AICPA sent Treasury and the IRS comments on proposed regulations for employer contributions to Trump Accounts. The proposed rules cover employer programmes under Internal Revenue Code Section 128, with tax-free contributions subject to annual limits of $2,500 per employee in 2026 and 2027.",
      },
      { type: "h2", text: "What the AICPA recommends" },
      {
        type: "list",
        items: [
          "Simplified methods of compliance for employers.",
          "A standard process for communicating with account trustees.",
          "Extending the deadline for 2026 Trump Account contributions into 2027.",
          "Transition relief.",
          "More flexibility in the nondiscrimination rules.",
        ],
      },
      {
        type: "p",
        text: "The rules are still proposed, so details may change before they are final.",
      },
    ],
    whyItMatters: [
      "Excludable fringe benefits are a REG staple. Section 128 adds a new one, with a nondiscrimination test like other employer plans.",
      "Payroll teams in India serving US employers will need to track these contributions once final rules are issued.",
    ],
    sources: [
      {
        label: "AICPA: Comment letter on proposed regulations for employer contributions to Trump Accounts (16 October 2026)",
        url: "https://www.aicpa-cima.com/resources/download/aicpa-comment-letter-on-proposed-regulations-for-employer-contributions-to-trump-accounts",
      },
      {
        label: "CPA Practice Advisor: AICPA News, November 2026",
        url: "https://www.cpapracticeadvisor.com/2026/11/16/aicpa-news-nov-2026-part-1/193970/",
      },
    ],
    related: [{ label: "REG: employee benefits and payroll tax", href: "/cpa/reg/employee-benefits-and-payroll-tax" }],
  },
  {
    slug: "sec-cpas-accredited-investors-aicpa-support",
    title: "SEC proposal could let CPAs qualify as accredited investors by credential; AICPA backs it",
    category: "industry",
    status: "reported",
    summary:
      "The SEC has proposed new routes for individuals to qualify as accredited investors, including holding a CPA licence. The AICPA supported the idea in an October comment letter.",
    eventDate: "2026-10-27",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 30 September the SEC proposed new pathways for individual investors to qualify as accredited investors, including by being a CPA or holding certain other credentials, according to the Journal of Accountancy. The SEC is also considering an exam, developed by FINRA, as a route to qualify.",
      },
      {
        type: "p",
        text: "In a comment letter dated 27 October, signed by Sue Coffey, AICPA CEO–Public Accounting, the AICPA supported recognising CPAs by virtue of their credential. The letter says: \"CPAs satisfy that condition.\"",
      },
      { type: "h2", text: "Background" },
      {
        type: "p",
        text: "Accredited investors may buy securities in private offerings that are not registered with the SEC. The SEC last added new categories to the definition in 2020.",
      },
    ],
    whyItMatters: [
      "If adopted, the CPA licence would carry a direct financial benefit in the US beyond professional practice.",
      "BAR and REG touch on securities law exemptions. Private placements under Regulation D rely on accredited investor status.",
      "It is a proposal. Nothing changes until the SEC adopts a final rule.",
    ],
    sources: [
      {
        label: "Journal of Accountancy: AICPA supports SEC plan to recognize CPAs as accredited investors (11 November 2026)",
        url: "https://www.journalofaccountancy.com/news/2026/nov/aicpa-supports-sec-plan-to-recognize-cpas-as-accredited-investors/",
      },
    ],
    related: [
      { label: "BAR: public company reporting", href: "/cpa/bar/public-company-reporting-topics" },
      { label: "Why a US CPA: guide for Indian candidates", href: "/indian-candidates" },
    ],
  },
  {
    slug: "wyden-letters-big-four-malta-tax-structures",
    title: "Senator Wyden questions Big Four CEOs over Malta-based tax strategies",
    category: "industry",
    status: "reported",
    summary:
      "The top Democrat on the Senate Finance Committee sent seven questions to each firm about Malta subsidiary structures, marketing materials and fees, with answers due by 10 November 2026.",
    eventDate: "2026-10-21",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "Senator Ron Wyden, ranking member of the Senate Finance Committee, has written to the CEOs of Deloitte, EY, KPMG and PwC about consulting on tax strategies that use Malta-based subsidiaries, Accounting Today reported on 21 October 2026. The letters follow a New York Times report in August on how such strategies were marketed to clients.",
      },
      { type: "h2", text: "What he asked" },
      {
        type: "list",
        items: [
          "Whether the firm worked on Malta subsidiary structures, or advised on using Maltese entities to reduce tax, including under the global minimum tax (Pillar Two).",
          "Copies of any marketing materials on Malta strategies, with client identities redacted.",
          "Any written estimates of US taxes avoided.",
          "The number of clients and total fees earned.",
          "Whether the firm worked with Maltese law firms or government officials.",
        ],
      },
      {
        type: "p",
        text: "Answers were requested by 10 November 2026. We have not seen any public response from the firms. A letter from a senator is an inquiry, not a finding of wrongdoing.",
      },
    ],
    whyItMatters: [
      "TCP's international topics and REG's preparer ethics meet here: aggressive positions carry penalty and reputational risk for the adviser as well as the client.",
      "Indian tax teams in Big Four firms support international structuring work, so scrutiny of that work reaches them too.",
    ],
    sources: [
      {
        label: "Accounting Today: Big Four probed on offshore tax shelter consulting (21 October 2026)",
        url: "https://www.accountingtoday.com/news/big-four-probed-on-offshore-tax-shelter-consulting",
      },
    ],
    related: [
      { label: "TCP: international basics", href: "/cpa/tcp/multi-jurisdictional-and-international-basics" },
      { label: "REG: Circular 230", href: "/cpa/reg/circular-230-and-practitioner-ethics" },
    ],
  },
  {
    slug: "irs-2027-inflation-adjustments",
    title: "IRS sets 2027 tax figures: $33,200 joint standard deduction, $20,000 gift exclusion",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "Revenue Procedure 2026-35 adjusts almost 70 provisions for tax year 2027, for returns filed in 2028. The standard deduction, brackets, gift and estate exclusions and the child tax credit all rise.",
    eventDate: "2026-11-05",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 5 November 2026 the IRS published its annual inflation adjustments for tax year 2027 (news release IR-2026-133, Revenue Procedure 2026-35). They cover almost 70 provisions and generally apply to returns filed in 2028. The figures below are as the IRS published them.",
      },
      { type: "h2", text: "Standard deduction" },
      {
        type: "table",
        head: ["Filing status", "2027"],
        rows: [
          ["Married filing jointly", "$33,200 (up $1,000 from 2026)"],
          ["Single and married filing separately", "$16,600"],
          ["Head of household", "$24,925"],
        ],
      },
      { type: "h2", text: "Where each rate starts" },
      {
        type: "table",
        head: ["Rate", "Single: income over", "Married filing jointly: income over"],
        rows: [
          ["10%", "$0", "$0"],
          ["12%", "$12,800", "$25,600"],
          ["22%", "$52,025", "$104,050"],
          ["24%", "$109,125", "$218,250"],
          ["32%", "$208,325", "$416,650"],
          ["35%", "$264,550", "$529,100"],
          ["37%", "$661,375", "$793,650"],
        ],
      },
      { type: "h2", text: "Other figures candidates meet in REG and TCP" },
      {
        type: "table",
        head: ["Item", "2027", "2026"],
        rows: [
          ["Annual gift tax exclusion", "$20,000", "$19,000"],
          ["Estate basic exclusion amount", "$15,480,000", "$15,000,000"],
          ["Annual exclusion for gifts to a non-citizen spouse", "$201,000", "$194,000"],
          ["Child tax credit (maximum / refundable portion)", "$2,300 / $1,800", "$2,200 / $1,700"],
          ["Maximum earned income credit, three or more children", "$8,496", "$8,231"],
          ["AMT exemption, unmarried individuals", "$93,000 (phase-out from $515,950)", "—"],
          ["Foreign earned income exclusion", "$137,300", "$132,900"],
          ["Section 179 expensing limit", "$2,640,000", "$2,560,000"],
          ["Health FSA salary reduction limit", "$3,500", "$3,400"],
          ["Qualified transportation and parking, per month", "$350", "$340"],
        ],
      },
      {
        type: "p",
        text: "Personal exemptions remain at zero. The Lifetime Learning Credit phase-out range is not indexed and stays at $80,000 to $90,000 ($160,000 to $180,000 for joint returns).",
      },
    ],
    whyItMatters: [
      "The CPA Exam tests tax law in effect six months before the testing window, so these 2027 figures belong to exams from mid-2027 onward. Check your review course's tax-year cut-off before memorising any number.",
      "Indian candidates who work on US expatriate returns will use the $137,300 foreign earned income exclusion for 2027 years.",
      "The $20,000 annual gift exclusion and $15.48 million estate exclusion are classic REG and TCP calculation inputs.",
    ],
    sources: [
      {
        label: "IRS: IR-2026-133, tax inflation adjustments for tax year 2027 (5 November 2026)",
        url: "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts",
      },
    ],
    related: [
      { label: "REG: adjustments and deductions", href: "/cpa/reg/individual-taxation-adjustments-and-deductions" },
      { label: "REG: trusts, estates and gift tax", href: "/cpa/reg/trusts-estates-and-gift-tax-basics" },
      { label: "TCP: estate and gift tax planning", href: "/cpa/tcp/estate-and-gift-tax-planning" },
    ],
  },
  {
    slug: "irs-2027-retirement-plan-limits",
    title: "2027 retirement limits: 401(k) deferrals rise to $25,500, IRA limit stays at $7,500",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "IRS Notice 2026-66 raises the 401(k), 403(b), 457 and TSP deferral limit by $1,000 and the age-50 catch-up to $8,500. IRA contributions stay at $7,500, but the income phase-out ranges move up.",
    eventDate: "2026-11-12",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 12 November 2026 the IRS announced the 2027 cost-of-living adjustments for retirement plans (news release IR-2026-136, Notice 2026-66).",
      },
      {
        type: "table",
        head: ["Limit", "2027", "2026"],
        rows: [
          ["401(k), 403(b), governmental 457 and TSP elective deferrals", "$25,500", "$24,500"],
          ["Catch-up, age 50 and over (those plans)", "$8,500", "$8,000"],
          ["Higher catch-up at ages 60 to 63 (SECURE 2.0)", "$11,750", "—"],
          ["IRA contribution limit", "$7,500", "$7,500"],
          ["IRA catch-up, age 50 and over", "$1,100", "$1,100"],
          ["SIMPLE plan contribution limit", "$17,500", "$17,000"],
        ],
      },
      { type: "h2", text: "Income phase-out ranges" },
      {
        type: "table",
        head: ["Situation", "2027", "2026"],
        rows: [
          ["Traditional IRA deduction: single, covered by a workplace plan", "$83,000 to $93,000", "$81,000 to $91,000"],
          ["Traditional IRA deduction: joint, contributing spouse covered", "$133,000 to $153,000", "$129,000 to $149,000"],
          ["Traditional IRA deduction: not covered, spouse covered", "$250,000 to $260,000", "$242,000 to $252,000"],
          ["Roth IRA contributions: single and head of household", "$158,000 to $173,000", "$153,000 to $168,000"],
          ["Roth IRA contributions: married filing jointly", "$250,000 to $260,000", "$242,000 to $252,000"],
          ["Married filing separately (both IRA types)", "$0 to $10,000", "$0 to $10,000 (not indexed)"],
        ],
      },
      {
        type: "p",
        text: "With the age-50 catch-up, a participant aged 50 or over can defer up to $34,000 in 2027.",
      },
    ],
    whyItMatters: [
      "REG and TCP test the structure more than the numbers: deduction phase-outs apply only when the taxpayer or spouse is covered by a workplace plan, and Roth contributions phase out by income for everyone.",
      "The ages 60 to 63 catch-up is a SECURE 2.0 rule that question writers like because it breaks the simple 'age 50' pattern.",
      "If you are planning a move to the US for work, these are the limits your first US payroll will use.",
    ],
    sources: [
      {
        label: "IRS: IR-2026-136, 401(k) limit increases to $25,500 for 2027, IRA limit remains $7,500 (12 November 2026)",
        url: "https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500",
      },
    ],
    related: [
      { label: "REG: retirement plans", href: "/cpa/reg/retirement-plans-and-tax-planning-basics" },
      { label: "TCP: retirement planning strategies", href: "/cpa/tcp/retirement-planning-strategies" },
    ],
  },
  {
    slug: "non-itemizer-charitable-deduction-2026",
    title: "From 2026 returns, non-itemizers can deduct up to $1,000 of cash gifts to charity",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "A permanent deduction for taxpayers who take the standard deduction starts with tax year 2026: up to $1,000, or $2,000 on a joint return, for cash gifts to qualifying charities. Donor-advised funds do not count.",
    eventDate: "2026-11-10",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 10 November 2026 the IRS reminded taxpayers (news release IR-2026-135) that a permanent charitable deduction for people who do not itemize begins with tax year 2026, so it first appears on returns filed in 2027. The IRS credits the Working Families Tax Cuts legislation.",
      },
      { type: "h2", text: "The rules as the IRS states them" },
      {
        type: "list",
        items: [
          "Up to $1,000 of qualifying cash contributions, or $2,000 for married couples filing jointly.",
          "Available only to taxpayers who do not itemize deductions.",
          "Only cash contributions to qualified charitable organizations count. Noncash gifts, such as clothing or shares, do not.",
          "Cash given to supporting organizations, or to set up or maintain a donor-advised fund, does not qualify.",
          "Keep a receipt, canceled check, bank record or written statement from the charity showing its name, the date and the amount.",
        ],
      },
      {
        type: "p",
        text: "The IRS points readers to Publication 6196, Charitable Contribution Deduction Tips for Non-Itemizers, and to its Tax Exempt Organization Search tool to check that a charity qualifies.",
      },
    ],
    whyItMatters: [
      "A classic REG trap was that charitable gifts help only itemizers. From 2026 that is no longer true for cash gifts within these limits, so check which tax year your review materials cover.",
      "The exclusions are testable details: cash only, and not to donor-advised funds or supporting organizations.",
      "Expect this in TCP planning questions about bunching deductions, where the choice between itemizing and the standard deduction now has an extra variable.",
    ],
    sources: [
      {
        label: "IRS: IR-2026-135, permanent charitable contribution deduction for taxpayers who do not itemize (10 November 2026)",
        url: "https://www.irs.gov/newsroom/irs-reminder-permanent-charitable-contribution-deduction-begins-for-returns-filed-next-year-for-taxpayers-who-do-not-itemize",
      },
    ],
    related: [
      { label: "REG: adjustments and deductions", href: "/cpa/reg/individual-taxation-adjustments-and-deductions" },
      { label: "TCP: individual tax planning", href: "/cpa/tcp/individual-tax-planning-strategies" },
    ],
  },
  {
    slug: "irs-tax-pro-account-business-payments",
    title: "Tax professionals can now pay business clients' IRS balances through Tax Pro Account",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "The IRS has extended Tax Pro Account so authorised practitioners can make payments for business clients, including federal tax deposits and extension payments. Before, they could only view business balances.",
    eventDate: "2026-11-06",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 6 November 2026 the IRS announced (news release IR-2026-134) that authorised tax professionals can now make certain payments on behalf of business clients through Tax Pro Account, its online portal for practitioners. Until now they could see business clients' balances and payment activity but could not pay.",
      },
      { type: "h2", text: "Payments now available for business clients" },
      {
        type: "list",
        items: ["A full or partial balance due", "An amended return", "An extension", "A proposed tax assessment", "A federal tax deposit"],
      },
      {
        type: "p",
        text: "The IRS says practitioners must hold the appropriate authorisation for the client and the tax matters involved. Tax Pro Account, launched in July 2021, already let practitioners manage authorisations, link Centralized Authorization File (CAF) numbers, view client balances, pay for individual clients and set up payment plans for individuals.",
      },
    ],
    whyItMatters: [
      "Many Indian accounting firms prepare US business returns remotely. Paying deposits and balances directly, under a proper authorisation, removes a step that used to need the client.",
      "REG tests who may represent a taxpayer and under what authorisation. The practical version is Form 2848 (power of attorney) versus Form 8821 (information only); check which one a task needs before relying on the portal.",
    ],
    sources: [
      {
        label: "IRS: IR-2026-134, IRS expands Tax Pro Account for business client payments (6 November 2026)",
        url: "https://www.irs.gov/newsroom/irs-expands-tax-pro-account-for-business-client-payments",
      },
    ],
    related: [
      { label: "REG: Circular 230 and practitioner ethics", href: "/cpa/reg/circular-230-and-practitioner-ethics" },
      { label: "REG: IRS procedures", href: "/cpa/reg/irs-procedures-and-appeals" },
    ],
  },
  {
    slug: "sec-executive-compensation-disclosure-proposal-2026",
    title: "SEC proposes rewriting executive pay disclosure: two named officers and three new tables",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "The SEC's proposal would cut the named executive officers to the CEO and CFO in most cases, replace the four main pay tables with three, and raise the perquisite reporting threshold from $10,000 to $150,000.",
    eventDate: "2026-11-13",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 13 November 2026 the Securities and Exchange Commission proposed amendments to Item 402 of Regulation S-K, the rule that governs how public companies disclose executive and director pay (press release 2026-114). Chairman Paul Atkins said the amendments \"reflect a comprehensive reform of Item 402\".",
      },
      { type: "h2", text: "Main proposed changes" },
      {
        type: "table",
        head: ["Area", "Today", "Proposed"],
        rows: [
          ["Named executive officers", "Typically five or more people", "The principal executive officer and principal financial officer in most cases"],
          ["Pay tables", "Four primary tables", "Three: Earned Compensation, Granted Compensation and Status of Equity Awards"],
          ["Perquisites reporting threshold", "$10,000 in aggregate", "$150,000, with a de minimis tracking exclusion"],
          ["Compensation discussion and analysis", "Fifteen example topics", "More principles-based, covering three topics"],
          ["Pay versus performance", "'Compensation actually paid'", "Total compensation from the Earned Compensation Table, with fewer performance measures"],
          ["Pay ratio", "Median of all employees", "Median of US full-time employees, determined every five years"],
        ],
      },
      {
        type: "p",
        text: "The proposal would also remove the clawback check boxes from annual report cover pages and some clawback disclosures. Comments are open for 60 days after the proposal is published in the Federal Register.",
      },
      { type: "h2", text: "Where it stands" },
      {
        type: "p",
        text: "This is a proposal, not a final rule. Nothing changes for current filings until the SEC adopts final amendments.",
      },
    ],
    whyItMatters: [
      "BAR tests public company reporting, including Regulation S-K and S-X. Exams test adopted rules, so learn today's requirements until a final rule is issued.",
      "Proxy statements are among the first documents an auditor's client team reviews for related-party and compensation disclosures, so the change would reach audit work too.",
    ],
    sources: [
      {
        label: "SEC: Press release 2026-114, SEC Proposes Executive and Director Compensation Disclosure Reforms (13 November 2026)",
        url: "https://www.sec.gov/newsroom/press-releases/2026-114-sec-proposes-executive-director-compensation-disclosure-reforms",
      },
      {
        label: "SEC: Statement of Chairman Atkins on the proposal (13 November 2026)",
        url: "https://www.sec.gov/newsroom/speeches-statements/atkins-statement-proposing-release-executive-compensation-disclosure-reform-111326",
      },
    ],
    related: [
      { label: "BAR: public company reporting", href: "/cpa/bar/public-company-reporting-topics" },
      { label: "FAR: SEC reporting", href: "/cpa/far/sec-reporting-segments-and-interim-reporting" },
    ],
  },
  {
    slug: "fasb-indexation-proposal-815-40",
    title: "FASB proposes replacing the 'fixed-for-fixed' test for warrants and other equity-linked contracts",
    category: "accounting-regulation",
    status: "reported",
    summary:
      "A proposed update to Subtopic 815-40 would swap the fixed-for-fixed indexation assessment for an 'acceptable variables approach', so more contracts could qualify for equity classification. Comments are due 4 January 2027.",
    eventDate: "2026-11-02",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "The Financial Accounting Standards Board has issued a proposed Accounting Standards Update, Derivatives and Hedging—Contracts in Entity's Own Equity (Subtopic 815-40): Targeted Improvements to Indexation, according to the Journal of Accountancy and Accounting Today. Accounting Today reported it on 2 November 2026. We could not open FASB's own news page, so this story is marked as reported.",
      },
      { type: "h2", text: "The problem" },
      {
        type: "p",
        text: "To be classified in equity, a contract such as a warrant must be 'indexed to the entity's own stock'. Stakeholders told FASB the current guidance is complicated, costly to apply and a frequent cause of restatements, and that similar features are assessed differently in practice. When a contract fails the test it is a liability measured at fair value, and investors often strip those fair value changes out of their analysis.",
      },
      { type: "h2", text: "What the proposal would do" },
      {
        type: "list",
        items: [
          "Replace the current fixed-for-fixed assessment with an 'acceptable variables approach'.",
          "FASB expects more contracts to be considered indexed to the entity's own stock as a result.",
          "Add an annual disclosure of the variables that could cause, or did cause, the settlement amount of equity-classified contracts to vary significantly.",
        ],
      },
      { type: "p", text: "Comments are due by 4 January 2027." },
    ],
    whyItMatters: [
      "Warrant classification is a FAR equity topic and a BAR derivatives topic. Until a final standard is issued and effective, the exams test the current fixed-for-fixed rule.",
      "Warrant restatements were common at US special purpose acquisition companies, many of which have support teams in India. Simpler rules would change that work.",
    ],
    sources: [
      {
        label: "Journal of Accountancy: FASB proposes simpler approach for equity-linked contracts (November 2026)",
        url: "https://www.journalofaccountancy.com/news/2026/nov/fasb-proposes-simpler-approach-for-equity-linked-contracts/",
      },
      {
        label: "Accounting Today: FASB proposes to improve indexation guidance (2 November 2026)",
        url: "https://www.accountingtoday.com/news/fasb-proposes-to-improve-indexation-guidance",
      },
      {
        label: "FASB: news release on the proposed indexation improvements",
        url: "https://fasb.org/news-and-meetings/in-the-news/fasb-seeks-public-comment-on-proposed-targeted-improvements-to-indexation-guidance-425800",
      },
    ],
    related: [
      { label: "BAR: derivatives and hedge accounting", href: "/cpa/bar/derivatives-and-hedge-accounting" },
      { label: "FAR: equity and earnings per share", href: "/cpa/far/equity-and-earnings-per-share" },
    ],
  },
  {
    slug: "fasb-consideration-payable-to-customer-proposal",
    title: "FASB proposal: when payments to your customer's customers reduce your revenue",
    category: "accounting-regulation",
    status: "reported",
    summary:
      "A proposed amendment to Topic 606 would treat payments made on a customer's behalf, or to a customer's customers, as consideration payable to a customer when the entity promised them explicitly or implicitly. Comments close 23 November 2026.",
    eventDate: "2026-10-22",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "On 22 October 2026 FASB issued a proposed Accounting Standards Update, Revenue from Contracts with Customers (Topic 606): Consideration Payable to a Customer, according to the Journal of Accountancy and Accounting Today. Accounting Today says the proposal came from a recommendation of the Emerging Issues Task Force.",
      },
      { type: "h2", text: "The issue" },
      {
        type: "p",
        text: "Under Topic 606, consideration payable to a customer reduces the transaction price, and therefore revenue, unless it pays for a distinct good or service from the customer. The guidance does not say clearly when payments to parties outside the distribution chain count, so similar payments are accounted for differently.",
      },
      { type: "h2", text: "What the proposal says" },
      {
        type: "p",
        text: "Payments made on behalf of a customer, or to a customer of the entity's customer, would be consideration payable to a customer when made in connection with the entity satisfying its promise to the customer, if either:",
      },
      {
        type: "list",
        items: [
          "the entity has explicitly promised to make the payment, or",
          "the customer reasonably expects the payment, because the entity implicitly promised it or the payment is in substance a price concession.",
        ],
      },
      { type: "p", text: "Comments are due by 23 November 2026." },
    ],
    whyItMatters: [
      "Consideration payable to a customer is a FAR revenue topic: coupons, rebates and slotting fees reduce revenue rather than being expenses.",
      "Platform businesses that pay incentives to end users, such as ride-hailing, food delivery and payment apps, are where this matters most.",
      "It is still a proposal. Learn the current rule for the exam.",
    ],
    sources: [
      {
        label: "Journal of Accountancy: FASB seeks to reduce inconsistencies tied to customer-related payments (22 October 2026)",
        url: "https://www.journalofaccountancy.com/news/2026/oct/fasb-seeks-to-reduce-inconsistencies-tied-to-customer-related-payments/",
      },
      {
        label: "Accounting Today: FASB proposes to clarify guidance on consideration payable to customers (22 October 2026)",
        url: "https://www.accountingtoday.com/news/fasb-proposes-to-clarity-guidance-on-consideration-payable-to-customers",
      },
      {
        label: "FASB: news release on the proposal",
        url: "https://www.fasb.org/news-and-meetings/in-the-news/fasb-seeks-public-comment-on-proposal-to-clarify-the-consideration-payable-to-a-customer-guidance-425699",
      },
    ],
    related: [
      { label: "FAR: revenue recognition", href: "/cpa/far/revenue-recognition" },
      { label: "BAR: revenue for specific industries", href: "/cpa/bar/revenue-for-specific-industries" },
    ],
  },
  {
    slug: "oklahoma-cpa-pathways-effective-november-2026",
    title: "Oklahoma's new CPA licensure pathways are now in effect",
    category: "exam-policy",
    status: "reported",
    summary:
      "From 1 November 2026, Oklahoma candidates can choose among three routes to a CPA licence, including a bachelor's degree plus two years' experience, and the state moves to individual-based mobility.",
    eventDate: "2026-11-01",
    published: "2026-11-17",
    verified: "2026-11-17",
    body: [
      {
        type: "p",
        text: "The Oklahoma Society of CPAs reports that a licensure modernisation bill signed on 6 May 2026 lets candidates choose any of three pathways to a CPA licence from 1 November 2026. The law aligns Oklahoma with the ninth edition of the Uniform Accountancy Act.",
      },
      { type: "h2", text: "What changes" },
      {
        type: "list",
        items: [
          "A new pathway: a bachelor's degree, two years' experience and passing the CPA Exam.",
          "An individual-based mobility model for CPAs practising across state lines.",
          "Safe harbour protections for CPAs licensed under the current requirements.",
        ],
      },
      {
        type: "p",
        text: "The society's article does not cover exam credit rules or foreign-educated candidates. Those details sit with the Oklahoma Accountancy Board, so check its rules before you apply.",
      },
      { type: "h2", text: "Other states on the same path" },
      {
        type: "p",
        text: "Colorado's SB26-076, signed on 4 May 2026, adds new pathways from 1 January 2027, with its mobility changes taking effect when the state board adopts new rules, according to the Colorado Society of CPAs.",
      },
    ],
    whyItMatters: [
      "Indian candidates with a three-year BCom often struggle with the 150-hour rule. A bachelor's-plus-two-years pathway can make licensure possible without extra credits, if the board accepts your degree's evaluation.",
      "Individual-based mobility matters if you plan to practise in more than one state after licensure.",
      "Exam eligibility and licensure are separate. A new licensure pathway does not by itself change when you may sit for the exam.",
    ],
    sources: [
      {
        label: "Oklahoma Society of CPAs: CPA licensure modernisation bill signed into law (May 2026)",
        url: "https://oscpa.com/news/11e8c2f1-6419-4177-a870-2e364d805174:cpa-licensure-modernization-bill-signed-into-law-addressing-accounting-workforce-challenges",
      },
      {
        label: "Colorado Society of CPAs: CPA licensure modernisation signed into law (4 May 2026)",
        url: "https://cocpa.org/news/14364392-cpa-licensure-modernization-signed-into-law-2026-05-04",
      },
    ],
    related: [
      { label: "CPA licensure pathways", href: "/cpa-licensure-pathways" },
      { label: "State boards", href: "/state-boards" },
      { label: "Eligibility navigator", href: "/tools/cpa-eligibility-navigator" },
    ],
  },
  {
    slug: "cpa-exam-pass-rates-q3-2026",
    title: "Third-quarter 2026 pass rates: AUD passes 50% for the year, FAR stays the lowest Core section",
    category: "exam-policy",
    status: "confirmed",
    summary:
      "The AICPA's pass rates for July to September 2026 show AUD at 52.23% and ISC above 70%. FAR remains the lowest Core section at 44.49%, and TCP the highest of all at 80.08%.",
    eventDate: "2026-10-22",
    published: "2026-11-16",
    verified: "2026-11-16",
    body: [
      {
        type: "p",
        text: "The AICPA's scoring and pass rates page, dated 22 October 2026 when we read it, now includes the third quarter of 2026. These are the figures as published.",
      },
      {
        type: "table",
        head: ["Section", "Q1 2026", "Q2 2026", "Q3 2026", "2026 so far", "2025 full year"],
        rows: [
          ["AUD", "47.80%", "49.38%", "52.23%", "50.03%", "48.21%"],
          ["FAR", "43.46%", "42.47%", "44.49%", "43.54%", "42.12%"],
          ["REG", "66.65%", "66.87%", "65.37%", "66.32%", "63.12%"],
          ["BAR", "41.30%", "45.62%", "44.35%", "43.88%", "41.94%"],
          ["ISC", "66.79%", "67.98%", "70.22%", "68.56%", "67.79%"],
          ["TCP", "79.28%", "79.75%", "80.08%", "79.75%", "77.65%"],
        ],
      },
      { type: "h2", text: "What stands out" },
      {
        type: "list",
        items: [
          "AUD's third quarter (52.23%) is its best of the year and lifts its 2026 figure just above half.",
          "FAR is still the Core section fewest candidates pass. Fewer than 45 in 100 passed in every quarter this year.",
          "REG dipped slightly in the third quarter but remains about three points above its 2025 full-year rate.",
          "Every section's 2026 rate so far is higher than its 2025 full-year rate.",
          "The gap between the Disciplines is wide: about 36 points between BAR and TCP.",
        ],
      },
      { type: "h2", text: "How to read these numbers" },
      {
        type: "p",
        text: "A pass rate describes the candidates who sat a section as much as the section itself. TCP is taken mostly by candidates who work in tax and have just passed REG. BAR draws candidates willing to take on the most calculation-heavy material. Neither figure tells you how you would do. The AICPA also states that scores are not curved, so there is no quota of passes per quarter.",
      },
    ],
    whyItMatters: [
      "Use pass rates to set expectations, not to choose a Discipline. Fit with your background matters more than a 30-point gap.",
      "FAR and BAR have the lowest rates and the most material. Give them the most weeks in your plan.",
      "A section where roughly half of candidates fail is one where a retake is normal. Budget time and fees for one.",
    ],
    sources: [
      { label: "AICPA: Learn more about CPA Exam scoring and pass rates", url: "https://www.aicpa-cima.com/resources/article/learn-more-about-cpa-exam-scoring-and-pass-rates" },
    ],
    related: [
      { label: "Pass rate tracker: every quarter", href: "/cpa-exam-pass-rates" },
      { label: "Discipline selector", href: "/tools/cpa-discipline-selector" },
      { label: "Study planner", href: "/study-planner" },
    ],
  },
  {
    slug: "pcaob-enforcement-specialised-units-november-2026",
    title: "PCAOB sets up five specialised enforcement units, including one for AI in audits",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "The US audit regulator has reorganised its enforcement division into five units covering fraud response, advanced AI, the largest firms, smaller firms and non-US firms.",
    eventDate: "2026-11-10",
    published: "2026-11-16",
    verified: "2026-11-16",
    body: [
      {
        type: "p",
        text: "On 10 November 2026 the Public Company Accounting Oversight Board (PCAOB), which oversees audits of US public companies, announced five specialised units within its Division of Enforcement and Investigations. Each will be led by a unit chief and staffed by attorneys, accountants and other staff.",
      },
      { type: "h2", text: "The five units" },
      {
        type: "table",
        head: ["Unit", "What it will focus on"],
        rows: [
          ["Strategic Risk", "How auditors identify, evaluate and respond to signs of fraud and other significant accounting issues."],
          [
            "Super Intelligence",
            "Risks and possible misconduct linked to the use of what the PCAOB calls Super Intelligence in public company audits, without discouraging appropriate use. The unit will also build such tools for the division's own work.",
          ],
          ["Global Network Firm", "Investigations involving the largest registered accounting firms and the people associated with them."],
          ["Non-Affiliate Firm", "Investigations involving firms with smaller public company and broker-dealer audit practices. The PCAOB says firm size will not shield misconduct."],
          ["International", "Investigations involving non-US registered firms, using staff with language skills and cross-border experience, and working with foreign regulators."],
        ],
      },
      {
        type: "p",
        text: "The PCAOB says its enforcement division will continue to coordinate with the Securities and Exchange Commission, including the SEC's Financial Reporting and Accounting Unit and its Office of the Chief Accountant.",
      },
      { type: "h2", text: "What this is, and is not" },
      {
        type: "list",
        items: [
          "It is a reorganisation of enforcement staff. It does not change any auditing standard.",
          "It does not announce any investigation or penalty.",
          "It signals where the regulator intends to look: fraud response, technology used in audits, and firms outside the US.",
        ],
      },
    ],
    whyItMatters: [
      "Firms in India that audit, or do audit work for, US-listed companies are registered with the PCAOB. A dedicated international unit means that work is squarely within its enforcement focus.",
      "The fraud unit matches what AUD tests heavily: the auditor's responsibility to identify and respond to fraud risk.",
      "The regulator now treats the use of AI in audits as an enforcement subject, in the same year the 2027 Blueprint adds AI-generated evidence to AUD.",
      "For the exam, remember the split: the PCAOB sets standards for and inspects audits of issuers, while the AICPA sets standards for audits of private companies.",
    ],
    sources: [
      {
        label: "PCAOB: PCAOB Announces New Specialized Units in Enforcement Division (10 November 2026)",
        url: "https://pcaobus.org/news-events/news-releases/news-release-detail/pcaob-announces-new-specialized-units-in-enforcement-division",
      },
    ],
    related: [
      { label: "AUD: fraud risk", href: "/cpa/aud/fraud-risk" },
      { label: "AUD: evidence types and procedures", href: "/cpa/aud/evidence-types-and-procedures" },
      { label: "Key terms: PCAOB, GAAS and issuers", href: "/faq/key-terms" },
    ],
  },
  {
    slug: "pcaob-comfort-letter-proposal-as-6101",
    title: "PCAOB proposes dropping the 135-day limit on comfort letters",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "A proposed amendment to AS 6101 would replace a fixed 135-day rule with a test based on the company's own reporting obligations. Comments are due by 4 January 2027.",
    eventDate: "2026-11-03",
    published: "2026-11-16",
    verified: "2026-11-16",
    body: [
      {
        type: "p",
        text: "On 3 November 2026 the PCAOB issued for public comment targeted amendments to AS 6101, its standard on letters for underwriters and certain other requesting parties. These letters are known as comfort letters. Comments are due by 4 January 2027.",
      },
      { type: "h2", text: "What a comfort letter is" },
      {
        type: "p",
        text: "When a public company raises capital, the underwriter, usually an investment bank, may ask the company's auditor for a letter about unaudited interim figures and other financial information in the offering document. In it the auditor can give negative assurance on changes in specified items since the latest financial statements: a statement that nothing came to the auditor's attention to suggest a problem.",
      },
      { type: "h2", text: "The rule being changed" },
      {
        type: "p",
        text: "Under the current standard, an auditor may give that negative assurance only as of a date less than 135 days after the end of the most recent period that was audited or reviewed. The PCAOB says this assumes quarterly reporting, and that the standard has not been substantially amended since it was adopted as an interim standard in 2003.",
      },
      {
        type: "p",
        text: "The PCAOB's example is a calendar-year company. Once 135 days have passed after the third-quarter date of 30 September, the auditor cannot give negative assurance until the annual report is filed, even though the company is up to date with every filing requirement. Underwriters may be unwilling to proceed without it.",
      },
      { type: "h2", text: "The proposal" },
      {
        type: "list",
        items: [
          "Replace the 135-day convention with a test tied to the company's reporting obligations, whatever those obligations are in future.",
          "Keep the decision to give negative assurance a matter of the auditor's professional judgment.",
          "It is a proposal. Nothing changes until the PCAOB adopts a final amendment and the SEC approves it.",
        ],
      },
    ],
    whyItMatters: [
      "This is not yet testable. The exam tests a new requirement only once it is effective and eligible under the AICPA's policy on new pronouncements. Learn the current 135-day rule if your material covers it.",
      "It is a good worked example of negative assurance, a concept AUD tests in reviews and other limited-assurance work.",
      "If you work on US capital markets engagements, this would change when comfort letters can be issued around year end.",
    ],
    sources: [
      {
        label: "PCAOB: PCAOB Seeks Stakeholder Feedback on Proposal to Update Rules Related to Auditor Comfort Letters (3 November 2026)",
        url: "https://pcaobus.org/news-events/news-releases/news-release-detail/pcaob-seeks-stakeholder-feedback-on-proposal-to-update-rules-related-to-auditor-comfort-letters",
      },
    ],
    related: [
      { label: "AUD: reviews, compilations and agreed-upon procedures", href: "/cpa/aud/reviews-compilations-and-aup" },
      { label: "AUD: audit reports", href: "/cpa/aud/audit-reports" },
      { label: "Key terms: PCAOB, GAAS and issuers", href: "/faq/key-terms" },
    ],
  },
  {
    slug: "fasb-equity-method-proposal-october-2026",
    title: "FASB proposes one test for the equity method, whatever the investee's legal form",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "A proposed standard would apply a single threshold, significant influence, to all equity method investments and clarify earnings in complex allocation structures. Comments are due 11 January 2027.",
    eventDate: "2026-10-28",
    published: "2026-11-16",
    verified: "2026-11-16",
    body: [
      {
        type: "p",
        text: "On 28 October 2026 the Financial Accounting Standards Board (FASB) issued a proposed Accounting Standards Update on equity method investments. Comments are due by 11 January 2027.",
      },
      { type: "h2", text: "What the FASB says is wrong today" },
      {
        type: "list",
        items: [
          "Different criteria for applying the equity method to investments in corporations and to investments in partnerships and similar entities.",
          "No authoritative guidance on allocating earnings in complex allocation structures for investments outside real estate.",
          "The cost and complexity of applying the method.",
        ],
      },
      { type: "h2", text: "What the proposal would do" },
      {
        type: "list",
        items: [
          "Require a single threshold, significant influence, for applying the equity method, regardless of the legal form of the investee.",
          "Change some of the indicators of significant influence in Subtopic 323-10.",
          "Clarify how investors apply the method when the investee has a complex allocation structure.",
        ],
      },
      { type: "h2", text: "Also open from the FASB" },
      {
        type: "p",
        text: "The FASB's news page lists these other proposals and standards from recent months. We have read the titles and dates there, not each document.",
      },
      {
        type: "table",
        head: ["Date", "Item"],
        rows: [
          ["2 November 2026", "Proposal: targeted improvements to indexation guidance"],
          ["22 October 2026", "Proposal: clarifying the guidance on consideration payable to a customer"],
          ["23 September 2026", "Proposal: accounting for residential mortgage servicing rights"],
          ["9 September 2026", "Final standard: investment company fair value reporting"],
          ["2 September 2026", "Proposal: Codification improvements"],
          ["18 August 2026", "Proposal: cash equivalents disclosures, and the cash equivalents evaluation for certain digital assets"],
        ],
      },
    ],
    whyItMatters: [
      "Nothing changes for the exam yet. A proposal is not testable; study the equity method as it stands, including the significant influence concept that this proposal keeps.",
      "The direction is worth knowing: significant influence would become the one question to ask, which is how FAR already teaches the method for corporate investees.",
      "If you work in US GAAP reporting, partnership and limited liability company investments are where practice would change most.",
      "Several of these proposals touch topics FAR and BAR test: revenue, cash equivalents and digital assets. Watch for final standards, which become testable later under the AICPA's policy on new pronouncements.",
    ],
    sources: [
      {
        label: "FASB: FASB Seeks Public Comment on Proposed Targeted Improvements to the Accounting for Equity Method Investments (28 October 2026)",
        url: "https://www.fasb.org/news-and-meetings/in-the-news/fasb-seeks-public-comment-on-proposed-targeted-improvements-to-the-accounting-for-equity-method-investments-425722",
      },
      { label: "FASB: In the News", url: "https://www.fasb.org/news-and-meetings/in-the-news" },
    ],
    related: [
      { label: "FAR: investments in debt and equity securities", href: "/cpa/far/investments-debt-and-equity-securities" },
      { label: "FAR: business combinations and consolidations", href: "/cpa/far/business-combinations-and-consolidations" },
      { label: "Key terms: FASB, the Codification and US GAAP", href: "/faq/key-terms" },
    ],
  },
  {
    slug: "cpa-exam-scores-released-10-november-2026",
    title: "Core scores are out for 10 November. The next release is targeted for 24 November",
    category: "exam-policy",
    status: "confirmed",
    summary:
      "NASBA processed 8,397 AUD, FAR and REG scores on 10 November 2026. Here are the remaining target dates for this year, including the October Discipline window.",
    eventDate: "2026-11-10",
    published: "2026-11-15",
    verified: "2026-11-15",
    body: [
      {
        type: "p",
        text: "NASBA's Exam News page records that on 10 November 2026 it received and processed 2,715 AUD scores, 3,716 FAR scores and 1,966 REG scores from the AICPA, along with scores for international candidates. That is 8,397 Core scores in one release.",
      },
      {
        type: "p",
        text: "If you sat a Core section and your result is not there yet, the usual reason is timing: Core scores follow the date the AICPA receives your exam file from Prometric, not the date you sat.",
      },
      { type: "h2", text: "Remaining target dates for 2026" },
      {
        type: "table",
        head: ["Section", "If the AICPA has your exam file by / you tested in", "Target release date"],
        rows: [
          ["AUD, FAR, REG", "15 November 2026", "24 November 2026"],
          ["AUD, FAR, REG", "8 December 2026", "16 December 2026"],
          ["AUD, FAR, REG", "31 December 2026", "12 January 2027"],
          ["BAR, ISC, TCP", "1–31 October 2026 window", "15 December 2026"],
        ],
      },
      {
        type: "p",
        text: "These are the AICPA's target dates, and the AICPA says they can change. Your state board or NASBA releases the score to you, so it can appear a little later than the target date.",
      },
      { type: "h2", text: "If you are waiting on an October Discipline score" },
      {
        type: "p",
        text: "BAR, ISC and TCP have one release per testing window. October candidates should expect a result around 15 December, which is too late to plan a retake before the January 2027 window opens without preparing in advance. If you are unsure how it went, keep revising lightly rather than stopping completely.",
      },
    ],
    whyItMatters: [
      "A Core exam file that reaches the AICPA one day after a cut-off moves your score to the next release, often two weeks later.",
      "Your 30-month credit window (at most boards) is measured from score release dates, so these dates affect your overall timeline, not just your nerves.",
      "Discipline candidates get one release per window, so book the next window before the score arrives if a retake is possible.",
    ],
    sources: [
      { label: "NASBA: Exam News (10 November 2026 score release)", url: NASBA_EXAM_NEWS },
      { label: "AICPA: Find out when you'll get your CPA Exam score", url: AICPA_SCORES },
    ],
    related: [
      { label: "Score release date finder", href: "/cpa-score-release-dates" },
      { label: "CPA Exam pass rates by section", href: "/cpa-exam-pass-rates" },
      { label: "Exam countdown", href: "/tools/cpa-exam-countdown" },
    ],
  },
  {
    slug: "2027-cpa-exam-blueprints-published",
    title: "2027 CPA Exam Blueprint changes: small revisions in five sections, none in TCP",
    category: "exam-policy",
    status: "confirmed",
    summary:
      "The AICPA's revisions effective 1 January 2027 touch AUD, FAR, REG, BAR and ISC, and leave TCP alone. None is meant to change the scope of a section significantly. Here is each change.",
    eventDate: "2026-09-16",
    published: "2026-11-15",
    updated: "2026-11-15",
    verified: "2026-11-15",
    body: [
      {
        type: "p",
        text: "The AICPA Board of Examiners approved revisions to the Uniform CPA Examination Blueprints on 16 September 2026, effective for exams from 1 January 2027. The AICPA's Blueprint page now offers the 2027 Blueprints and a six-page Summary of Revisions. We read the summary in full.",
      },
      {
        type: "p",
        text: "For every section that changes, the summary says the revision is not intended to significantly change the nature or scope of the content eligible for testing. The summary lists no changes to the area weightings.",
      },
      { type: "h2", text: "What changes, section by section" },
      {
        type: "table",
        head: ["Section", "Where", "What changed"],
        rows: [
          [
            "AUD",
            "Area III: reliability of data and information",
            "The task on validating reliability now names authenticity and susceptibility to management bias alongside completeness and accuracy, adds checking search or query criteria as an example procedure, and covers information generated using technology, including artificial intelligence.",
          ],
          [
            "AUD",
            "Area III: sufficient appropriate evidence",
            "Information generated using technology, including artificial intelligence, is added as an example of a source of information used as audit evidence.",
          ],
          [
            "AUD",
            "Area III: sampling techniques",
            "The examples now separate the sampling method (attributes, variables) from the planned procedure (test of controls, test of details).",
          ],
          [
            "AUD",
            "Area III: investments in securities",
            "The task is reworded to focus on audit considerations for the measurement and disclosure of fair value.",
          ],
          ["FAR", "Section introduction", "A reference is added to National Council on Governmental Accounting Statements and Interpretations, to match BAR. No task changes."],
          [
            "REG",
            "Area IV: gross income",
            "The capital gain task now gives examples of investments (stocks, bonds, digital assets) and clarifies how digital assets fall within it.",
          ],
          [
            "BAR",
            "Area III: state and local government long-term liabilities",
            "The task on other post-employment benefits now covers plans administered through a trust and plans that are not.",
          ],
          [
            "ISC",
            "Section introduction and Area I",
            "Blockchain is narrowed. The task on using the Committee of Sponsoring Organizations (COSO) internal control framework to evaluate blockchain risks is removed, along with the related reference. Blockchain remains only as an example of a system that accounting systems interact with.",
          ],
          ["TCP", "None", "No revisions."],
        ],
      },
      { type: "h2", text: "What to do" },
      {
        type: "list",
        items: [
          "Sitting in 2026: nothing changes. Study from the 2026 Blueprint.",
          "Sitting AUD from January 2027: be ready for evidence questions where the information comes from an automated or artificial-intelligence tool. The test is the same as for any evidence: is it relevant and reliable?",
          "Sitting REG from January 2027: know that digital assets are treated as property, so a sale or exchange produces a capital gain or loss.",
          "Sitting BAR from January 2027: know the difference between a net liability (plan administered through a trust) and a total liability (no trust) for government post-employment benefits.",
          "Sitting ISC from January 2027: spend less time on blockchain controls. Know what a blockchain is and how it connects to accounting systems.",
          "Sitting FAR or TCP: no change to what you study.",
        ],
      },
      {
        type: "p",
        text: "We have updated the four SimplyCPA topics these revisions touch: audit evidence, individual gross income, government-wide financial statements and emerging technology.",
      },
    ],
    whyItMatters: [
      "These are clarifications, not a new syllabus. If you have been studying from 2026 material, almost all of it carries over.",
      "The Blueprint that applies is the one in force on your exam date, not the one in force when you started studying.",
      "The AUD wording on artificial intelligence is the clearest signal yet of where evidence questions are heading.",
    ],
    sources: [
      {
        label: "AICPA: Summary of revisions to the Uniform CPA Examination Blueprints, effective 1 January 2027 (PDF)",
        url: "https://assets.ctfassets.net/rb9cdnjh59cm/5CsrSRU2mFGsmWEo9FqwLy/83e5ec97beab5daff376dba518589e75/Summary_of_Changes_to_the_Exam_Blueprints_effective_01012027.pdf",
      },
      { label: "AICPA: Learn what is tested on the CPA Exam (Blueprint downloads)", url: AICPA_BLUEPRINTS },
    ],
    related: [
      { label: "AUD: evidence types and procedures", href: "/cpa/aud/evidence-types-and-procedures" },
      { label: "REG: individual gross income", href: "/cpa/reg/individual-taxation-gross-income" },
      { label: "BAR: government-wide financial statements", href: "/cpa/bar/government-wide-financial-statements" },
      { label: "ISC: emerging technology", href: "/cpa/isc/emerging-technology-considerations" },
      { label: "Free CPA resources: Blueprints and sample tests", href: "/free-cpa-resources" },
    ],
  },
  {
    slug: "cpa-exam-july-2027-new-platform-blackout",
    title: "July 2027: a new exam platform, an 11-day testing blackout and fewer score releases",
    category: "exam-policy",
    status: "confirmed",
    summary:
      "The CPA Exam moves to a new delivery platform in July 2027. No testing from 1 to 11 July, and for the following 12 months scores are released once per testing window.",
    eventDate: "2026-08-19",
    published: "2026-11-15",
    verified: "2026-11-15",
    body: [
      {
        type: "p",
        text: "The AICPA announced on 19 August 2026 that the CPA Exam will move to a new technology delivery platform beginning in July 2027, with changes to the user interface. The stated reasons are better accessibility, an improved processing cycle and a more modern exam experience.",
      },
      { type: "h2", text: "The dates" },
      {
        type: "list",
        items: [
          "1–11 July 2027: testing blackout. No appointments are available.",
          "12 July 2027: testing resumes on the new platform.",
          "13 July 2027: the last score release on the old schedule, for Core exam files the AICPA receives by 30 June 2027.",
        ],
      },
      { type: "p", text: "The AICPA describes these as current target dates." },
      { type: "h2", text: "Why scores slow down" },
      {
        type: "p",
        text: "The AICPA says interface changes can influence how exam questions perform statistically, so questions must be recalibrated using candidate responses from the new platform before scores can be reported. The score release schedule is adjusted for 12 months after the launch.",
      },
      {
        type: "p",
        text: "In practice, Core sections change from a release roughly every two weeks to one release per testing window:",
      },
      {
        type: "table",
        head: ["Sections", "Testing window", "Target score release"],
        rows: [
          ["AUD, FAR, REG", "12 July – 30 September 2027", "19 October 2027"],
          ["AUD, FAR, REG", "1 October – 15 December 2027", "28 December 2027"],
          ["AUD, FAR, REG", "1 January – 15 March 2028", "28 March 2028"],
          ["AUD, FAR, REG", "1 April – 15 June 2028", "27 June 2028"],
          ["BAR, ISC, TCP", "12 July – 12 August 2027", "28 September 2027"],
          ["BAR, ISC, TCP", "1–31 October 2027", "17 December 2027"],
          ["BAR, ISC, TCP", "1–31 January 2028", "17 March 2028"],
          ["BAR, ISC, TCP", "1–30 April 2028", "16 June 2028"],
        ],
      },
      { type: "h2", text: "What has not been announced" },
      {
        type: "p",
        text: "The announcement does not say that exam content or structure changes, and it does not yet say when sample tests or tutorials for the new interface will be available. The AICPA says more information is coming.",
      },
    ],
    whyItMatters: [
      "A Core candidate who sits on 12 July 2027 waits until about 19 October for a score. The same exam taken in June is scored by 13 July.",
      "With one release per window, you cannot sit, see a fail and retake in the same window. That makes each attempt from July 2027 more expensive in time.",
      "If you can be ready, sitting a Core section by late June 2027 keeps you on the faster schedule. If you cannot, plan for the wait rather than being surprised by it.",
      "Check how your state board measures the 30-month credit window before you plan sections on either side of the change.",
    ],
    sources: [
      { label: "AICPA: CPA Exam user interface changes coming in 2027 (19 August 2026)", url: AICPA_UI_2027 },
      { label: "AICPA: Find out when you'll get your CPA Exam score", url: AICPA_SCORES },
    ],
    related: [
      { label: "Score release date finder", href: "/cpa-score-release-dates" },
      { label: "Study planner", href: "/study-planner" },
      { label: "Exam countdown", href: "/tools/cpa-exam-countdown" },
    ],
  },
  {
    slug: "120-hour-pathway-states-effective-by-january-2027",
    title: "Six more boards switch on the 120-hour licensure pathway by 1 January 2027",
    category: "exam-policy",
    status: "confirmed",
    summary:
      "New York, Arizona, California, Colorado, Illinois and Indiana have new-pathway laws taking effect between 21 November 2026 and 1 January 2027, according to NASBA's list.",
    eventDate: "2026-10-01",
    published: "2026-11-15",
    verified: "2026-11-15",
    body: [
      {
        type: "p",
        text: "For decades a CPA licence needed 150 semester hours of education and about a year of experience. Most US jurisdictions have now passed laws adding a second route: a bachelor's degree, usually 120 semester hours, plus two years of experience.",
      },
      {
        type: "p",
        text: "NASBA keeps the official list of this legislation. Its pathways page said the map was current as of 1 October 2026 when we read it on 15 November 2026. On that list, six jurisdictions have effective dates falling in the next few weeks:",
      },
      {
        type: "table",
        head: ["Jurisdiction", "New pathway effective"],
        rows: [
          ["New York", "21 November 2026"],
          ["Arizona", "31 December 2026"],
          ["California", "1 January 2027"],
          ["Colorado", "1 January 2027"],
          ["Illinois", "1 January 2027"],
          ["Indiana", "1 January 2027"],
        ],
      },
      { type: "h2", text: "What this does not change" },
      {
        type: "list",
        items: [
          "The CPA Exam is the same exam whichever pathway you use.",
          "An effective date is when the law starts. Boards may still be finalising rules and forms, so read the board's own page before you apply.",
          "Each board still sets which accounting and business courses count. A bachelor's degree alone is not always enough.",
        ],
      },
      { type: "h2", text: "For Indian candidates" },
      {
        type: "p",
        text: "The question is still how your education is evaluated in US semester hours. A three-year B.Com is commonly evaluated at about 90 hours, which is short of 120 under either pathway. A B.Com with an M.Com or MBA usually clears 120. Only a formal credential evaluation settles it.",
      },
    ],
    whyItMatters: [
      "If you have 120 evaluated hours but not 150, more boards are now a realistic route to a licence, not just to the exam.",
      "The trade-off is a second year of experience, which is usually verified by a licensed CPA.",
      "California and New York are two of the largest licensing jurisdictions, so employer familiarity with the new route will grow quickly.",
    ],
    sources: [{ label: "NASBA: New licensure pathways legislation (current as of 1 October 2026)", url: NASBA_PATHWAYS }],
    related: [
      { label: "120 vs 150 by state: full tracker", href: "/cpa-licensure-pathways" },
      { label: "Eligibility navigator", href: "/tools/cpa-eligibility-navigator" },
      { label: "CPA for Indian students", href: "/indian-candidates" },
    ],
  },
  {
    slug: "india-international-testing-fee-check-november-2026",
    title: "Fee check: testing in India still costs $460 per section on top of the exam fee",
    category: "exam-policy",
    status: "confirmed",
    summary:
      "We re-read NASBA's international administration page on 15 November 2026. The India fee is unchanged at $460 per section, for all six sections, and is non-refundable.",
    eventDate: "2026-11-15",
    published: "2026-11-15",
    verified: "2026-11-15",
    body: [
      {
        type: "p",
        text: "NASBA's international administration page lists a separate fee schedule for India: $460.00 for each of AUD, FAR, REG, BAR, ISC and TCP. The general international fee shown on the same page for other locations is $390.00 per section.",
      },
      {
        type: "p",
        text: "The page says these fees are charged in addition to the normal exam fees and are non-refundable. It does not state an effective date for either schedule, so treat the figure as correct on the day we checked it and confirm it on NASBA's page before you pay.",
      },
      { type: "h2", text: "What that adds up to" },
      {
        type: "p",
        text: "Four sections taken in India carry $1,840 in international fees before any exam, application or evaluation fees. A retake pays the international fee again.",
      },
    ],
    whyItMatters: [
      "Third-party sites still quote $390 for India. Budgeting on that figure leaves you $280 short across four sections.",
      "Because the fee is non-refundable, pay it only once your exam date is realistic.",
    ],
    sources: [{ label: "NASBA: International administration of the CPA Exam", url: NASBA_INTERNATIONAL }],
    related: [
      { label: "Fee estimator", href: "/fees" },
      { label: "US CPA fees in INR", href: "/us-cpa-fees-in-inr" },
      { label: "Exam centres in India", href: "/cpa-exam-centres-india" },
    ],
  },
];
