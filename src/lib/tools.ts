/** Every free student tool, in one list, so the hub, the menus and the homepage never disagree. */
export type Tool = {
  href: string;
  name: string;
  blurb: string;
  /** Which stage of the CPA journey the tool helps with. */
  stage: "Decide" | "Plan" | "Study" | "Track" | "Calculate";
  isNew?: boolean;
};

const CORE_TOOLS: Tool[] = [
  {
    href: "/tools/cpa-eligibility-navigator",
    name: "Eligibility Navigator",
    blurb: "Answer four questions to see where your education probably stands against 120 and 150 hours, and which boards to look at first.",
    stage: "Decide",
    isNew: true,
  },
  {
    href: "/tools/cpa-section-order",
    name: "Section Order Planner",
    blurb: "Which section first? Four questions give you a suggested order for FAR, AUD, REG and your Discipline, with reasons.",
    stage: "Plan",
    isNew: true,
  },
  {
    href: "/tools/cpa-discipline-selector",
    name: "Discipline Selector",
    blurb: "BAR, ISC or TCP? Six questions about your background and plans, with the reasoning shown.",
    stage: "Decide",
    isNew: true,
  },
  {
    href: "/fees",
    name: "Fee Estimator",
    blurb: "What the exam will cost, built from fees we track at their official source, each with a verification date.",
    stage: "Plan",
  },
  {
    href: "/us-cpa-fees-in-inr",
    name: "CPA Fees in INR",
    blurb: "The same fees converted to rupees, with the exchange rate and its date shown.",
    stage: "Plan",
  },
  {
    href: "/study-planner",
    name: "Study Planner",
    blurb: "A week-by-week, topic-by-topic plan to your exam date, with review weeks and mini-mocks.",
    stage: "Plan",
  },
  {
    href: "/tools/cpa-exam-countdown",
    name: "Exam Countdown",
    blurb: "Track your exam dates, see days left and the AICPA's target score release date for each one.",
    stage: "Track",
    isNew: true,
  },
  {
    href: "/cpa-score-release-dates",
    name: "Score Release Dates",
    blurb: "Enter a test date to see when the AICPA targets releasing your score.",
    stage: "Track",
  },
  {
    href: "/state-boards",
    name: "CPA Requirements by State",
    blurb: "Requirements for all 55 jurisdictions: sitting early, credit window, Social Security number and residency rules, and the 120-hour pathway.",
    stage: "Decide",
    isNew: true,
  },
  {
    href: "/cpa-licensure-pathways",
    name: "120 vs 150 by State",
    blurb: "Which boards have the new 120-hour licensure pathway, and from when.",
    stage: "Decide",
  },
  {
    href: "/tools/cpa-readiness-check",
    name: "Readiness Check",
    blurb: "A short diagnostic with a question from every topic in a section. Shows your strong, developing and priority areas.",
    stage: "Study",
    isNew: true,
  },
  {
    href: "/question-of-the-day",
    name: "Question of the Day",
    blurb: "One exam-style question a day with a full explanation.",
    stage: "Study",
  },
  {
    href: "/exam-simulator",
    name: "Exam Simulators",
    blurb: "Prometric-style full exams, 60-minute mini-sims and tutor review for all six CPA sections.",
    stage: "Study",
    isNew: true,
  },
  {
    href: "/mock-exam",
    name: "Full Mock Exams",
    blurb: "A four-hour exam in the real five-testlet structure for each section, with a weighted score and every explanation.",
    stage: "Study",
    isNew: true,
  },
  {
    href: "/mini-mock",
    name: "Weekly Mini-Mocks",
    blurb: "30 questions in 45 minutes, by section, to test yourself under time pressure.",
    stage: "Study",
  },
];


/** Accounting calculators: evergreen searches well beyond CPA candidates, each linking back to the study pages. */
export const CALCULATORS: Tool[] = [
  {
    href: "/tools/bond-amortization-calculator",
    name: "Bond Amortization Calculator",
    blurb: "Issue price, premium or discount, and a full effective-interest amortization schedule.",
    stage: "Calculate",
    isNew: true,
  },
  {
    href: "/tools/depreciation-calculator",
    name: "Depreciation Calculator",
    blurb: "Straight-line, double-declining, 150% declining and sum-of-the-years'-digits schedules, year by year.",
    stage: "Calculate",
    isNew: true,
  },
  {
    href: "/tools/lease-liability-calculator",
    name: "ASC 842 Lease Calculator",
    blurb: "Lease liability, right-of-use asset and the full schedule for finance and operating leases.",
    stage: "Calculate",
    isNew: true,
  },
  {
    href: "/tools/npv-irr-calculator",
    name: "NPV and IRR Calculator",
    blurb: "Net present value, internal rate of return, payback, discounted payback and profitability index.",
    stage: "Calculate",
    isNew: true,
  },
  {
    href: "/tools/break-even-calculator",
    name: "Break-Even Calculator",
    blurb: "Contribution margin, break-even units and sales, target profit after tax, margin of safety and operating leverage.",
    stage: "Calculate",
    isNew: true,
  },
  {
    href: "/tools/financial-ratio-calculator",
    name: "Financial Ratio Calculator",
    blurb: "Seventeen liquidity, solvency, profitability and activity ratios from one balance sheet and income statement.",
    stage: "Calculate",
    isNew: true,
  },
  {
    href: "/tools/loan-amortization-calculator",
    name: "Loan Amortization Calculator",
    blurb: "Payment, total interest and a full schedule, with the effect of extra principal payments.",
    stage: "Calculate",
    isNew: true,
  },
  {
    href: "/tools/eps-calculator",
    name: "EPS Calculator",
    blurb: "Basic and diluted EPS with options, convertible preferred and convertible bonds, including the antidilution test.",
    stage: "Calculate",
    isNew: true,
  },
  {
    href: "/tools/fifo-lifo-calculator",
    name: "FIFO and LIFO Calculator",
    blurb: "Cost of goods sold and ending inventory under FIFO, LIFO and weighted average.",
    stage: "Calculate",
    isNew: true,
  },
  {
    href: "/tools/present-value-calculator",
    name: "Present Value Calculator",
    blurb: "PV and FV of a single sum and of ordinary and due annuities, with all six factors.",
    stage: "Calculate",
    isNew: true,
  },
  {
    href: "/tools/cash-conversion-cycle-calculator",
    name: "Cash Conversion Cycle Calculator",
    blurb: "DSO, DIO, DPO, the cash conversion cycle, working capital and the current ratio.",
    stage: "Calculate",
    isNew: true,
  },
  {
    href: "/tools/cpa-credit-window-calculator",
    name: "CPA 30-Month Credit Calculator",
    blurb: "Enter the sections you've passed to see when each credit expires and your deadline for the rest.",
    stage: "Calculate",
    isNew: true,
  },
];

/** Every tool: the hub, the sitemap and site search read this. */
export const TOOLS: Tool[] = [...CORE_TOOLS, ...CALCULATORS];

export const TOOL_STAGES: { stage: Tool["stage"]; title: string }[] = [
  { stage: "Decide", title: "Decide: is the CPA right for me, and how?" },
  { stage: "Plan", title: "Plan: cost and schedule" },
  { stage: "Study", title: "Study: practice every day" },
  { stage: "Track", title: "Track: dates and progress" },
  { stage: "Calculate", title: "Calculate: free accounting calculators" },
];
