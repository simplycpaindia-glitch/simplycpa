import type { PulseArticle } from "./types";

/**
 * Late-November 2026 stories. Written as plain reports of what the official body announced:
 * no opinion, and the only links are to the official source (government sites, or the exam
 * body itself). Every figure was read on the linked page on the `verified` date.
 */
export const LATE_NOVEMBER_2026: PulseArticle[] = [
  {
    slug: "cpa-exam-scores-released-24-november-2026",
    title: "Core scores released on 24 November 2026; next target date is 16 December",
    category: "exam-policy",
    status: "confirmed",
    summary:
      "NASBA processed 7,556 AUD, FAR and REG scores on 24 November 2026. The next Core release is targeted for 16 December, and October Discipline scores for 15 December.",
    eventDate: "2026-11-24",
    published: "2026-11-29",
    verified: "2026-11-29",
    body: [
      {
        type: "p",
        text: "NASBA's Exam News page records that on 24 November 2026 it received and processed 2,428 AUD scores, 3,268 FAR scores and 1,860 REG scores from the AICPA, a total of 7,556 Core scores. It also lists 7 IQEX scores.",
      },
      {
        type: "p",
        text: "The same release included scores for candidates who tested at international locations: 400 AUD, 445 FAR and 271 REG.",
      },
      { type: "h2", text: "2026 releases so far in the autumn" },
      {
        type: "table",
        head: ["Release date", "AUD", "FAR", "REG"],
        rows: [
          ["9 October 2026", "3,443", "4,193", "2,718"],
          ["10 November 2026", "2,715", "3,716", "1,966"],
          ["24 November 2026", "2,428", "3,268", "1,860"],
        ],
      },
      { type: "h2", text: "Next target dates (AICPA)" },
      {
        type: "table",
        head: ["Section", "Exam file received by / testing window", "Target release"],
        rows: [
          ["BAR, ISC, TCP", "1–31 October 2026", "15 December 2026"],
          ["AUD, FAR, REG", "8 December 2026", "16 December 2026"],
          ["AUD, FAR, REG", "31 December 2026", "12 January 2027"],
          ["AUD, FAR, REG", "23 January 2027", "9 February 2027"],
        ],
      },
      {
        type: "p",
        text: "The AICPA describes all of these as target dates that can change. Scores are posted by NASBA or by the candidate's state board, so they can appear shortly after the target date.",
      },
    ],
    whyItMatters: [
      "Core scores follow the date the AICPA receives your exam file, not the date you sat, so two candidates who tested a day apart can be in different releases.",
      "At most state boards the 30-month credit window is counted from score release dates.",
    ],
    sources: [
      { label: "NASBA: Exam News (score releases of 9 October, 10 November and 24 November 2026)", url: "https://nasba.org/exams/news/" },
      { label: "AICPA: Find out when you'll get your CPA Exam score", url: "https://www.aicpa-cima.com/resources/article/find-out-when-youll-get-your-cpa-exam-score" },
    ],
    related: [
      { label: "Score release dates", href: "/cpa-score-release-dates" },
      { label: "Credit window calculator", href: "/tools/cpa-credit-window-calculator" },
      { label: "Exam countdown", href: "/tools/cpa-exam-countdown" },
      { label: "CPA Exam pass rates", href: "/cpa-exam-pass-rates" },
      { label: "Retake strategy", href: "/blog/cpa-exam-retake-strategy-failed-attempt" },
    ],
  },
  {
    slug: "irs-interest-rates-q1-2027",
    title: "IRS interest rates rise to 8% for individuals for the first quarter of 2027",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "For the quarter beginning 1 January 2027, the IRS rate on individual overpayments and underpayments is 8% a year, compounded daily. Large corporate underpayments carry 10%.",
    eventDate: "2026-11-24",
    published: "2026-11-29",
    verified: "2026-11-29",
    body: [
      {
        type: "p",
        text: "On 24 November 2026 the IRS announced its interest rates for the calendar quarter beginning 1 January 2027 (news release IR-2026-144). The rates are set by Revenue Ruling 2026-25, to be published in Internal Revenue Bulletin 2026-51 dated 14 December 2026.",
      },
      {
        type: "table",
        head: ["Who", "Rate a year (compounded daily)"],
        rows: [
          ["Individuals: overpayments", "8%"],
          ["Individuals: underpayments", "8%"],
          ["Corporations: overpayments", "7%"],
          ["Corporations: portion of an overpayment above $10,000", "5.5%"],
          ["Corporations: underpayments", "8%"],
          ["Large corporate underpayments", "10%"],
        ],
      },
      { type: "h2", text: "How the rates are set" },
      {
        type: "p",
        text: "The rates are based on the federal short-term rate for October 2026. The Internal Revenue Code sets the margin added to that rate: 3 percentage points for individual overpayments and underpayments and for corporate underpayments, 5 points for large corporate underpayments, 2 points for corporate overpayments and 0.5 points for the part of a corporate overpayment above $10,000.",
      },
    ],
    whyItMatters: [
      "Interest on underpayments and the related penalties are part of the tax procedure area of REG.",
      "The rates are reset every quarter, so a question about interest owed on a late payment depends on which quarters the balance was outstanding.",
    ],
    sources: [
      {
        label: "IRS: IR-2026-144, Interest rates increase for the first quarter of 2027 (24 November 2026)",
        url: "https://www.irs.gov/newsroom/interest-rates-increase-for-the-first-quarter-of-2027",
      },
    ],
    related: [
      { label: "REG study topics", href: "/cpa/reg" },
      { label: "Circular 230 and tax practitioner ethics", href: "/blog/circular-230-tax-practitioner-ethics" },
      { label: "Tax deadlines for the 2027 filing season", href: "/blog/tax-deadlines-2027" },
    ],
  },
  {
    slug: "irs-2027-vita-tce-grants",
    title: "IRS awards $58 million in VITA and TCE grants for the 2027 filing season",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "The IRS announced 331 grants (282 VITA and 49 TCE) totaling $58 million to organizations that prepare federal tax returns free of charge.",
    eventDate: "2026-11-18",
    published: "2026-11-29",
    verified: "2026-11-29",
    body: [
      {
        type: "p",
        text: "On 18 November 2026 the IRS announced its grants for the Volunteer Income Tax Assistance (VITA) and Tax Counseling for the Elderly (TCE) programs for the 2027 filing season (news release IR-2026-143).",
      },
      {
        type: "list",
        items: [
          "Total grants: $58 million across 331 awards.",
          "VITA: 282 grants totaling $46 million.",
          "TCE: 49 grants totaling $12 million.",
          "The IRS received 474 applications for the 2027 filing season.",
          "In the 2026 filing season, VITA and TCE sites prepared more than 2.9 million returns.",
        ],
      },
      {
        type: "p",
        text: "VITA offers free return preparation to people who generally earn below a set income level, people with disabilities and people with limited English. TCE focuses on taxpayers aged 60 and over.",
      },
    ],
    whyItMatters: [
      "VITA and TCE are the main IRS-backed free return preparation programs in the US, and volunteer roles are open to accounting students.",
    ],
    sources: [
      {
        label: "IRS: IR-2026-143, IRS announces 2027 Tax Counseling for the Elderly and Volunteer Income Tax Assistance program grants (18 November 2026)",
        url: "https://www.irs.gov/newsroom/irs-announces-2027-tax-counseling-for-the-elderly-and-volunteer-income-tax-assistance-program-grants",
      },
    ],
    related: [
      { label: "REG: filing status, credits and AMT", href: "/cpa/reg/filing-status-credits-and-amt" },
      { label: "US federal income tax basics", href: "/blog/us-federal-income-tax-basics-cpa-reg" },
      { label: "Get ready for the 2027 filing season", href: "/pulse/irs-get-ready-2027-filing-season" },
    ],
  },
  {
    slug: "irs-advisory-council-2026-annual-report",
    title: "IRS Advisory Council publishes its annual report with recommendations on 33 issues",
    category: "accounting-regulation",
    status: "confirmed",
    summary:
      "The IRS Advisory Council's 2026 public report covers 33 issues, including ghost preparers, identity theft, Form W-4, penalty abatement and AI use by return preparers.",
    eventDate: "2026-11-18",
    published: "2026-11-29",
    verified: "2026-11-29",
    body: [
      {
        type: "p",
        text: "On 18 November 2026 the IRS Advisory Council (IRSAC) issued its annual public report, IRS Publication 5316 (news release IR-2026-142). IRSAC is a federal advisory committee that gives the IRS an organized public forum for discussing tax administration.",
      },
      { type: "h2", text: "Topics the report covers" },
      {
        type: "list",
        items: [
          "IRS resources that support revenue collection",
          "Reducing compliance friction for taxpayers",
          "Ghost preparers (people who prepare returns for pay but do not sign them)",
          "Resolving tax-related identity theft",
          "Elective withholding by partnerships on behalf of partners",
          "Simplifying Form W-4",
          "Processing of penalty and interest abatement",
          "Use of artificial intelligence by tax return preparers",
          "Worker classification and Form SS-8",
          "Tax literacy for small businesses",
        ],
      },
      {
        type: "p",
        text: "The release thanks 14 departing members and names Kris Thiessen as IRSAC chair for 2027.",
      },
    ],
    whyItMatters: [
      "Preparer responsibilities, worker classification and penalties are tested in REG's ethics, professional responsibilities and federal tax procedures area.",
    ],
    sources: [
      {
        label: "IRS: IR-2026-142, IRS Advisory Council issues annual public report (18 November 2026)",
        url: "https://www.irs.gov/newsroom/irs-advisory-council-issues-annual-public-report",
      },
    ],
    related: [
      { label: "Circular 230 and tax practitioner ethics", href: "/blog/circular-230-tax-practitioner-ethics" },
      { label: "REG study topics", href: "/cpa/reg" },
    ],
  },
];
