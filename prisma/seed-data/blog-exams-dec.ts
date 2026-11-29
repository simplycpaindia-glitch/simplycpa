import type { BlogSeed } from "./blog";
import { sources } from "./blog-keywords";

/**
 * Exam guides (deploy 5 of the December 2026 plan). CPA facts come from the AICPA and the
 * site's own trackers (which copy the AICPA); CIA facts from The IIA, the body that awards it;
 * pay and outlook from the Bureau of Labor Statistics. No review-course sources.
 */

const AICPA_BLUEPRINTS = "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam";
const AICPA_SCORING = "https://www.aicpa-cima.com/resources/article/learn-more-about-cpa-exam-scoring-and-pass-rates";
const IIA_CIA = "https://www.theiia.org/en/certifications/cia/cia-2025/";
const IIA_HANDBOOK = "https://www.theiia.org/globalassets/site/certifications/certification-candidate-handbook.pdf";
const BLS_OOH = "https://www.bls.gov/ooh/business-and-financial/accountants-and-auditors.htm";
const NASBA_PATHWAYS = "https://nasba.org/pathways/";

export const examPostsDec: BlogSeed[] = [
  {
    slug: "bar-vs-far-cpa-exam",
    title: "BAR vs FAR: How the Two CPA Sections Differ, and Which to Take First",
    category: "Study Strategy",
    excerpt:
      "BAR builds on FAR, and both have the lowest pass rates on the CPA Exam. Their Blueprint areas, question formats and overlap compared, with a recommended order and study plan.",
    crux: [
      "Relationship: FAR is a Core section everyone takes; BAR is an optional Discipline that goes deeper into FAR's hardest topics and adds business analysis.",
      "Same format: Both have 50 multiple-choice questions and 7 task-based simulations, each worth half the score.",
      "Pass rates: The lowest on the exam. In 2026 (Q1–Q3) FAR was 43.54% and BAR 43.88%.",
      "Content: FAR covers financial reporting broadly; BAR adds business analysis (40–50%), advanced technical accounting (35–45%) and state and local governments (10–20%).",
      "Order: Take FAR first, then BAR soon after, while the shared material is fresh.",
    ],
    content: `
<p>If you're choosing BAR as your CPA Discipline, the obvious question is how it relates to FAR. The short answer: BAR is FAR's harder sequel, plus a block of business analysis. Taking them close together is the most efficient path.</p>

<h2>Side by side</h2>
<table>
<thead><tr><th></th><th>FAR</th><th>BAR</th></tr></thead>
<tbody>
<tr><td>Type</td><td>Core (required)</td><td>Discipline (choose one of BAR, ISC, TCP)</td></tr>
<tr><td>Format</td><td>50 MCQs and 7 simulations</td><td>50 MCQs and 7 simulations</td></tr>
<tr><td>Score weighting</td><td>50% MCQs, 50% simulations</td><td>50% MCQs, 50% simulations</td></tr>
<tr><td>Testing</td><td>Year-round</td><td>Limited windows each quarter</td></tr>
<tr><td>Pass rate, 2026 (Q1–Q3)</td><td>43.54%</td><td>43.88%</td></tr>
</tbody>
</table>
<p>Pass rates for every quarter are on our <a href="/cpa-exam-pass-rates">pass rates page</a>, copied from the AICPA.</p>

<h2>Blueprint areas</h2>
<table>
<thead><tr><th>FAR area</th><th>Weight</th><th>BAR area</th><th>Weight</th></tr></thead>
<tbody>
<tr><td>I. Financial Reporting</td><td>30–40%</td><td>I. Business Analysis</td><td>40–50%</td></tr>
<tr><td>II. Select Balance Sheet Accounts</td><td>30–40%</td><td>II. Technical Accounting and Reporting</td><td>35–45%</td></tr>
<tr><td>III. Select Transactions</td><td>25–35%</td><td>III. State and Local Governments</td><td>10–20%</td></tr>
</tbody>
</table>

<h2>Where they overlap</h2>
<ul>
<li><strong>Business combinations:</strong> FAR tests the basics; BAR tests consolidations in depth. See <a href="/blog/business-combinations-asc-805-consolidation-basics">business combinations basics</a> and <a href="/blog/advanced-consolidation-intercompany-eliminations">advanced consolidation</a>.</li>
<li><strong>Leases:</strong> FAR covers lessee accounting; BAR adds the lessor side. Practise with the <a href="/tools/lease-liability-calculator">lease calculator</a>.</li>
<li><strong>Governmental accounting:</strong> FAR covers the basics; BAR has a whole area on state and local governments. See <a href="/blog/governmental-fund-accounting-gasb-core-concepts">governmental fund accounting</a>.</li>
<li><strong>Derivatives, stock compensation, foreign currency:</strong> mostly BAR. See <a href="/blog/derivatives-hedge-accounting-us-gaap">derivatives and hedge accounting</a>.</li>
</ul>

<h2>What's only in BAR</h2>
<p>Business Analysis is the biggest area and has little FAR equivalent: ratio and trend analysis, variance analysis, cost accounting, forecasting, capital budgeting and data analytics. Our calculators cover several of these: <a href="/tools/financial-ratio-calculator">financial ratios</a>, <a href="/tools/break-even-calculator">break-even</a> and <a href="/tools/npv-irr-calculator">NPV and IRR</a>. Read <a href="/blog/cost-accounting-variance-analysis-cpa-bar">variance analysis</a> and <a href="/blog/financial-statement-analysis-ratios-cpa-bar">financial statement analysis</a>.</p>

<h2>Recommended order</h2>
<ol>
<li><strong>FAR first.</strong> It is the foundation for BAR and for AUD.</li>
<li><strong>BAR next, or after one more Core section,</strong> while consolidations, leases and governmental topics are fresh. Check which months BAR is offered and plan around the <a href="/cpa-score-release-dates">score release dates</a>.</li>
<li>Track your deadline with the <a href="/tools/cpa-credit-window-calculator">credit window calculator</a>.</li>
</ol>
<p>Still deciding on BAR? Compare with ISC and TCP in <a href="/blog/how-to-choose-your-cpa-discipline">how to choose your Discipline</a> or use the <a href="/tools/cpa-discipline-selector">Discipline selector</a>. Section guides: <a href="/blog/far-exam-complete-guide">FAR</a> and <a href="/blog/bar-exam-complete-guide">BAR</a>.</p>

${sources([
  ["AICPA & CIMA: What is tested on the CPA Exam (Blueprints)", AICPA_BLUEPRINTS],
  ["AICPA & CIMA: CPA Exam scoring and pass rates", AICPA_SCORING],
])}
`,
  },
  {
    slug: "cia-exam-guide",
    title: "The CIA Exam Explained: Parts, Passing Score, Requirements and CIA vs CPA",
    category: "Career",
    excerpt:
      "The Certified Internal Auditor exam from The IIA: three parts, question counts and time limits, the 600 passing score, the three-year window, experience requirements and how the CIA compares with the CPA.",
    crux: [
      "What it is: The Certified Internal Auditor (CIA) credential, awarded by The Institute of Internal Auditors (The IIA). It is the main global credential for internal auditors.",
      "Three parts: Part 1 has 125 questions in 150 minutes; Parts 2 and 3 each have 100 questions in 120 minutes.",
      "Passing: Scores are scaled from 250 to 750, and 600 is the pass mark for each part.",
      "Time limit: Candidates must pass all three parts within three years of applying to the programme.",
      "CIA or CPA: The CIA is for internal audit and risk careers; the CPA is the licence for external audit and public accounting.",
    ],
    content: `
<p>Internal auditors work inside organisations, testing controls, risk management and governance and reporting to the audit committee. Their main professional credential is the Certified Internal Auditor (CIA), awarded worldwide by The Institute of Internal Auditors (The IIA). The exam was revised in 2025 to match the IIA's current standards.</p>

<h2>The three parts</h2>
<table>
<thead><tr><th>Part</th><th>Focus</th><th>Questions</th><th>Time</th></tr></thead>
<tbody>
<tr><td>Part 1</td><td>Essentials of internal auditing</td><td>125</td><td>150 minutes</td></tr>
<tr><td>Part 2</td><td>Practice of internal auditing</td><td>100</td><td>120 minutes</td></tr>
<tr><td>Part 3</td><td>Business knowledge for internal auditing</td><td>100</td><td>120 minutes</td></tr>
</tbody>
</table>
<p>All questions are multiple choice. The IIA doesn't prescribe an order, though most candidates take Part 1 first. The detailed syllabus for each part is on the IIA's site.</p>

<h2>Scoring</h2>
<p>Raw scores are converted to a scale from 250 to 750, and a scaled score of <strong>600</strong> passes. As with the CPA, the scaled score isn't a percentage: the number of correct answers needed can differ between exam forms because it depends on the difficulty of the questions.</p>

<h2>Requirements</h2>
<ul>
<li><strong>Education:</strong> the IIA sets education tiers, and the higher your education, the less experience you need.</li>
<li><strong>Experience:</strong> internal audit or related experience, from one year for master's degree holders to more for others. Check the exact tiers in the IIA's candidate handbook.</li>
<li><strong>Time limit:</strong> pass all three parts within three years of applying.</li>
<li><strong>Shortcut:</strong> holders of the IIA's Internal Audit Practitioner designation can be exempt from Part 1.</li>
<li><strong>After passing:</strong> continuing professional education to keep the credential active.</li>
</ul>

<h2>CIA vs CPA</h2>
<table>
<thead><tr><th></th><th>CIA</th><th>CPA</th></tr></thead>
<tbody>
<tr><td>Focus</td><td>Internal audit, risk, controls, governance</td><td>Financial reporting, external audit, tax, regulation</td></tr>
<tr><td>Awarded by</td><td>The IIA (global)</td><td>US state boards</td></tr>
<tr><td>Exam</td><td>3 parts, all multiple choice</td><td>4 sections, multiple choice and simulations</td></tr>
<tr><td>Legal rights</td><td>None reserved</td><td>Required to sign external audit opinions</td></tr>
</tbody>
</table>
<p>The two overlap most in internal control and risk. The CPA's AUD section covers <a href="/blog/coso-internal-control-framework">COSO</a>, <a href="/blog/segregation-of-duties-explained">segregation of duties</a> and <a href="/blog/fraud-triangle-auditor-responsibility">fraud risk</a>, and the ISC Discipline covers IT controls: see <a href="/blog/it-general-controls-itgcs">IT general controls</a>. Many internal audit leaders hold both credentials.</p>
<p>Other credentials compared: <a href="/blog/cma-exam-guide">the CMA exam</a> and <a href="/blog/enrolled-agent-exam-guide">the enrolled agent exam</a>.</p>

${sources([
  ["The IIA: Certified Internal Auditor (CIA 2025)", IIA_CIA],
  ["The IIA: Certification candidate handbook", IIA_HANDBOOK],
])}
`,
  },
  {
    slug: "is-the-cpa-worth-it",
    title: "Is the CPA Worth It? Costs, Time and What It Opens Up",
    category: "CPA Basics",
    excerpt:
      "A neutral look at whether the CPA licence is worth the cost and the years: what it costs, how long it takes, what only CPAs can do, and when another path makes more sense.",
    crux: [
      "Costs: For the boards we track with full fee data, evaluation, application and four section fees come to about $1,270–$1,360, before study materials, retakes, ethics exams and licence fees.",
      "Time: Usually 12–18 months for the exam, plus one or two years of experience; the 120-hour pathway now saves many graduates a fifth year of college.",
      "What only CPAs can do: Sign audit opinions and practise public accounting. Many senior finance roles expect the licence.",
      "Labour market: The BLS projects 5% growth for accountants and auditors (2024–2034) and about 124,200 openings a year.",
      "When it may not be worth it: If your career is in FP&A, internal audit or tax preparation only, the CMA, CIA or EA may fit better.",
    ],
    content: `
<p>The CPA is the most recognised accounting credential in the US, but it costs money and several years of evenings and weekends. Whether it's worth it depends on where you want your career to go. Here are the facts to decide with.</p>

<h2>What it costs</h2>
<p>Exam fees are set by NASBA and the state boards. For the 35 boards whose fees we have in full, the education evaluation fee, the exam application fee and four section fees come to between about $1,270 and $1,360 (testing outside the US costs more). The exact figure for your state is on our <a href="/state-boards">requirements by state</a> page, and the <a href="/fees">fee estimator</a> adds it up. On top of that:</p>
<ul>
<li>Study materials: free (our <a href="/blog/free-cpa-study-material">free CPA study material</a>) to several thousand dollars for a paid course.</li>
<li>Retakes: a failed section means paying that section's fee again.</li>
<li>Ethics exam and licence fees, which vary by state.</li>
<li>Extra college credits, if your degree falls short; for many candidates the <a href="/blog/cpa-three-licensure-pathways-explained">120-hour pathway</a> removes this cost.</li>
</ul>

<h2>What it takes in time</h2>
<p>Most candidates spend 12–18 months passing the four sections, often while working full time, plus one or two years of supervised experience. See <a href="/blog/how-long-does-it-take-to-become-a-cpa">how long it takes to become a CPA</a>.</p>

<h2>What only a CPA can do</h2>
<ul>
<li><strong>Sign audit and review reports</strong> on financial statements, through a licensed CPA firm.</li>
<li><strong>Practise public accounting</strong> and call yourself a CPA; the title is protected by state law.</li>
<li><strong>Represent taxpayers before the IRS</strong> without limits (also open to enrolled agents and attorneys).</li>
</ul>
<p>Beyond the legal rights, controller, CFO and audit partner roles commonly list the CPA as required or preferred.</p>

<h2>The labour market</h2>
<p>The Bureau of Labor Statistics projects employment of accountants and auditors to grow 5% from 2024 to 2034, faster than the average for all occupations, with about 124,200 openings a year. The median annual wage was $81,680 in May 2024. The BLS doesn't publish separate pay for CPAs. Details in <a href="/blog/accountant-salary-us-bls-data">accountant salary in the US</a>.</p>

<h2>When the CPA is clearly worth it</h2>
<ul>
<li>You want to work in external audit or public accounting, or become a partner.</li>
<li>You're aiming for controller or CFO.</li>
<li>You want the broadest set of options in accounting and finance.</li>
</ul>

<h2>When another credential might fit better</h2>
<table>
<thead><tr><th>If your goal is…</th><th>Consider</th></tr></thead>
<tbody>
<tr><td>Corporate finance, FP&amp;A, cost management</td><td><a href="/blog/cma-exam-guide">CMA</a></td></tr>
<tr><td>Internal audit and risk</td><td><a href="/blog/cia-exam-guide">CIA</a></td></tr>
<tr><td>Tax preparation and IRS representation only</td><td><a href="/blog/enrolled-agent-exam-guide">Enrolled agent</a></td></tr>
</tbody>
</table>
<p>Many people combine them later. If you're an Indian CA weighing the US CPA, read <a href="/blog/is-us-cpa-worth-it-for-an-indian-ca">is the US CPA worth it for an Indian CA?</a>, which covers a different market.</p>

<h2>Lowering the cost</h2>
<ul>
<li>Study with free material: <a href="/cpa">topic notes</a>, <a href="/cpa-practice-questions">practice questions</a>, <a href="/free-cpa-simulators">simulations</a> and <a href="/mock-exam">mock exams</a>.</li>
<li>Pass first time: plan with the <a href="/study-planner">study planner</a> and take sections in a sensible <a href="/tools/cpa-section-order">order</a>.</li>
<li>Ask your employer about exam fee reimbursement; many accounting firms offer it.</li>
</ul>

${sources([
  ["US Bureau of Labor Statistics: Accountants and Auditors", BLS_OOH],
  ["NASBA: CPA licensure pathways", NASBA_PATHWAYS],
])}
`,
  },
];
