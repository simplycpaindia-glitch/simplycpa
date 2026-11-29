import type { BlogSeed } from "./blog";
import { sources } from "./blog-keywords";

/**
 * Careers part 2 (deploy 4 of the December 2026 plan): US accounting careers and the two
 * neighbouring credentials. Pay and outlook come only from the Bureau of Labor Statistics;
 * CMA facts from the Institute of Management Accountants (the body that awards it); EA facts
 * from the IRS. No employer, salary-survey or review-course sources.
 */

const BLS_OOH = "https://www.bls.gov/ooh/business-and-financial/accountants-and-auditors.htm";
const BLS_CLERKS = "https://www.bls.gov/ooh/office-and-administrative-support/bookkeeping-accounting-and-auditing-clerks.htm";
const IMA_QUALIFY = "https://help.imanet.org/s/article/What-do-you-need-to-qualify-for-the-CMA-certification";
const IMA_TOPICS = "https://help.imanet.org/s/article/What-topics-are-covered-on-the-CMA-exams";
const IMA_CASE = "https://sea.imanet.org/cma-case-based-questions";
const IRS_EA_FAQ = "https://www.irs.gov/tax-professionals/enrolled-agents/enrolled-agents-frequently-asked-questions";
const IRS_IRB_2026_21 = "https://www.irs.gov/irb/2026-21_IRB";

export const careerPosts2: BlogSeed[] = [
  {
    slug: "accountant-salary-us-bls-data",
    title: "Accountant Salary in the US: What Government Data Shows",
    category: "Career",
    excerpt:
      "Median pay, the range from the lowest to the highest earners, job growth and yearly openings for US accountants and auditors, from the Bureau of Labor Statistics, and what moves pay up.",
    crux: [
      "Median pay: The Bureau of Labor Statistics put the median annual wage for accountants and auditors at $81,680 in May 2024.",
      "Range: The lowest 10% earned under $52,780 and the highest 10% over $141,420.",
      "Outlook: Employment is projected to grow 5% from 2024 to 2034, faster than the average for all occupations.",
      "Openings: About 124,200 openings a year on average, mostly to replace people retiring or changing careers.",
      "What raises pay: The CPA licence, specialisation, management responsibility, industry and location.",
    ],
    content: `
<p>Salary surveys from recruiters and review courses vary widely and are often written to sell something. The most neutral source for US pay is the Bureau of Labor Statistics (BLS), part of the US Department of Labor, which surveys employers across the country. Here is what it reports for accountants and auditors.</p>

<h2>The headline figures</h2>
<table>
<thead><tr><th>Measure</th><th>Accountants and auditors</th></tr></thead>
<tbody>
<tr><td>Median annual wage (May 2024)</td><td>$81,680 (about $39.27 an hour)</td></tr>
<tr><td>Lowest 10% earned less than</td><td>$52,780</td></tr>
<tr><td>Highest 10% earned more than</td><td>$141,420</td></tr>
<tr><td>Projected employment growth, 2024–2034</td><td>5%, faster than average</td></tr>
<tr><td>Openings each year, on average</td><td>About 124,200</td></tr>
<tr><td>Typical entry-level education</td><td>Bachelor's degree</td></tr>
</tbody>
</table>
<p>The median is the midpoint: half of accountants and auditors earned more and half less. BLS updates these figures every year, so check the <a href="${BLS_OOH}" target="_blank" rel="noopener noreferrer">current Occupational Outlook Handbook page</a> for the latest numbers.</p>

<h2>Why the range is so wide</h2>
<p>The gap between the lowest and highest 10% (roughly $53,000 against $141,000) reflects very different jobs under one title:</p>
<ul>
<li><strong>Experience and level:</strong> a first-year staff accountant and a controller are both "accountants" in the data.</li>
<li><strong>Licence:</strong> many senior roles in audit, and most partner and CFO paths, expect the CPA.</li>
<li><strong>Specialism:</strong> tax, technical accounting, IT audit and forensic work tend to command premiums.</li>
<li><strong>Employer and place:</strong> pay differs by industry and by metropolitan area; BLS publishes state and metro breakdowns.</li>
</ul>

<h2>Accountants vs bookkeeping clerks</h2>
<p>BLS tracks bookkeeping, accounting and auditing clerks as a separate occupation, with its own pay and outlook figures. Compare them on its <a href="${BLS_CLERKS}" target="_blank" rel="noopener noreferrer">clerks page</a>. The move from recording transactions to analysing and judging them is where pay rises, and it is the theme of <a href="/blog/is-accounting-a-good-career-ai">accounting careers in the age of AI</a>.</p>

<h2>Turning the data into a plan</h2>
<ol>
<li>Learn the fundamentals properly: start with our free <a href="/blog/accounting-for-beginners-complete-guide">accounting for beginners</a> series.</li>
<li>Get into a role with real responsibility early. See <a href="/blog/what-does-a-staff-accountant-do">what a staff accountant does</a>.</li>
<li>Plan the CPA around your state's rules: <a href="/state-boards">requirements by state</a> and <a href="/blog/how-long-does-it-take-to-become-a-cpa">how long it takes</a>.</li>
<li>Prepare for interviews with our <a href="/blog/accounting-interview-questions">accounting interview questions</a>.</li>
</ol>
<p>Candidates based in India should read <a href="/blog/us-cpa-salary-in-india-roles-experience">US CPA salary in India</a>, which covers a different market.</p>

${sources([
  ["US Bureau of Labor Statistics: Accountants and Auditors (Occupational Outlook Handbook)", BLS_OOH],
  ["US Bureau of Labor Statistics: Bookkeeping, Accounting, and Auditing Clerks", BLS_CLERKS],
])}
`,
  },
  {
    slug: "what-does-a-staff-accountant-do",
    title: "What Does a Staff Accountant Do? Duties, Skills and Career Path",
    category: "Career",
    excerpt:
      "A staff accountant's day-to-day work in industry and in public accounting, the skills employers test for, and the usual path to senior accountant, manager, controller and CFO.",
    crux: [
      "The role: An entry-level professional who records transactions, reconciles accounts and helps close the books each month.",
      "Two settings: In industry (a company's own finance team) or in public accounting (audit or tax work for clients, where the title is often 'associate').",
      "Core skills: Journal entries, reconciliations, Excel, attention to detail and clear communication.",
      "Path: Staff → senior → supervisor or manager → controller → CFO, typically over 8–15 years.",
      "The CPA: Not needed to start, but it opens the senior end of both paths.",
    ],
    content: `
<p>"Staff accountant" is the most common first job for accounting graduates in the US. The title is the same across thousands of companies, but the work depends heavily on whether you're in a company's own finance team or at an accounting firm.</p>

<h2>In industry: the month-end close</h2>
<p>Most of a staff accountant's month revolves around closing the books:</p>
<ul>
<li>Recording <a href="/blog/journal-entries-examples">journal entries</a> for accruals, prepaid expenses and depreciation.</li>
<li>Reconciling balance sheet accounts: cash (<a href="/blog/bank-reconciliation-explained">bank reconciliations</a>), receivables, payables, fixed assets, intercompany balances.</li>
<li>Investigating variances: why is rent expense higher than budget this month?</li>
<li>Supporting accounts payable, receivables and payroll teams.</li>
<li>Preparing schedules for the external auditors and answering their questions.</li>
</ul>
<p>The first week after month-end is the busiest; the rest of the month goes to reconciliations, projects and process improvements.</p>

<h2>In public accounting: audit or tax</h2>
<ul>
<li><strong>Audit associate:</strong> tests clients' records against evidence: confirming balances, testing controls, vouching transactions, documenting work papers. See <a href="/blog/tests-of-controls-vs-substantive-procedures">tests of controls vs substantive procedures</a>.</li>
<li><strong>Tax associate:</strong> prepares returns and supporting workpapers for individuals, partnerships and corporations, with a heavy January to April season.</li>
</ul>
<p>Public accounting usually means longer hours in busy season, more variety and faster exposure to many businesses. Many people start there and move to industry after two to four years. See <a href="/blog/public-vs-private-accounting">public vs private accounting</a>.</p>

<h2>Skills employers test for</h2>
<table>
<thead><tr><th>Skill</th><th>What "good" looks like</th></tr></thead>
<tbody>
<tr><td>Accounting fundamentals</td><td>You can explain debits and credits, accruals and the link between the statements without notes</td></tr>
<tr><td>Excel</td><td>Lookups, pivot tables, SUMIFS, clean formatting; see <a href="/blog/excel-skills-for-accountants">Excel skills for accountants</a></td></tr>
<tr><td>Reconciliation mindset</td><td>You don't stop until the difference is explained, not just plugged</td></tr>
<tr><td>Systems</td><td>Comfort with an ERP or accounting package and learning new ones quickly</td></tr>
<tr><td>Communication</td><td>Clear emails and the ability to ask good questions of non-accountants</td></tr>
</tbody>
</table>

<h2>The usual career path</h2>
<table>
<thead><tr><th>Level</th><th>Typical experience</th><th>Main change</th></tr></thead>
<tbody>
<tr><td>Staff accountant / associate</td><td>0–2 years</td><td>Doing the work</td></tr>
<tr><td>Senior accountant</td><td>2–5 years</td><td>Reviewing others' work, owning complex areas</td></tr>
<tr><td>Supervisor / manager</td><td>5–8 years</td><td>Managing people and deadlines</td></tr>
<tr><td>Controller</td><td>8–12+ years</td><td>Owning the whole close, reporting and controls</td></tr>
<tr><td>CFO</td><td>12+ years</td><td>Strategy, financing and investors</td></tr>
</tbody>
</table>
<p>Timelines vary a lot. What speeds the climb: the CPA licence, taking ownership of messy areas, and learning the business beyond the ledger.</p>

<h2>Getting the job</h2>
<p>Practise with our <a href="/blog/accounting-interview-questions">accounting interview questions</a>, and if you're still studying, read the <a href="/blog/accounting-internships-guide">internships guide</a>. Pay data is in <a href="/blog/accountant-salary-us-bls-data">accountant salary in the US</a>.</p>
`,
  },
  {
    slug: "accounting-interview-questions",
    title: "Accounting Interview Questions (With Model Answers): Technical and Behavioural",
    category: "Career",
    excerpt:
      "Thirty questions interviewers ask accounting candidates, from debits and credits to 'walk me through the three statements', with model answers and how to handle the behavioural round.",
    crux: [
      "Two rounds: Technical questions test fundamentals; behavioural questions test how you work with people and pressure.",
      "Most-asked technical question: Walk me through how a transaction affects all three financial statements.",
      "Answer style: State the rule, give a short example, and say why it matters.",
      "Behavioural method: Situation, task, action, result (STAR), in under two minutes.",
      "Prepare: Know your own CV in detail, and have three questions ready for them.",
    ],
    content: `
<p>Accounting interviews for staff, associate and internship roles follow a familiar pattern. Interviewers aren't trying to catch you out; they want to see that you understand the fundamentals and can explain them clearly. Here are the questions that come up most, with model answers you can adapt.</p>

<h2>Technical: the fundamentals</h2>
<ol>
<li><strong>What is the accounting equation?</strong> Assets = Liabilities + Equity. Every transaction keeps it in balance. (<a href="/blog/accounting-equation-explained">More</a>.)</li>
<li><strong>What's the difference between a debit and a credit?</strong> Left and right sides of an account. Assets and expenses increase with debits; liabilities, equity and revenue with credits. (<a href="/blog/debits-and-credits-explained">More</a>.)</li>
<li><strong>Accrual vs cash basis?</strong> Accrual records revenue when earned and expenses when incurred; cash basis when money moves. US GAAP requires accrual.</li>
<li><strong>What are the three main financial statements and how do they link?</strong> Net income flows to retained earnings on the balance sheet; the cash flow statement explains the change in cash. (<a href="/blog/how-financial-statements-connect">More</a>.)</li>
<li><strong>Give an example of an accrual and a deferral.</strong> Accrual: December wages paid in January. Deferral: a year's insurance paid upfront. (<a href="/blog/accruals-vs-deferrals">More</a>.)</li>
<li><strong>What is depreciation and why do we record it?</strong> Allocating an asset's cost over its useful life, so expense matches the periods that benefit.</li>
<li><strong>What's working capital?</strong> Current assets minus current liabilities: a measure of short-term liquidity.</li>
<li><strong>What is a reconciliation and why does it matter?</strong> Agreeing a balance to an independent source (a bank statement, a sub-ledger) so errors and fraud surface quickly.</li>
<li><strong>What's the difference between a capital expenditure and an expense?</strong> Capital spending creates an asset with future benefit and is depreciated; an expense is used up now.</li>
<li><strong>What is an allowance for doubtful accounts?</strong> A contra-asset that reduces receivables to the amount expected to be collected.</li>
</ol>

<h2>Technical: the "walk me through" questions</h2>
<ol start="11">
<li><strong>Depreciation goes up by $10. Walk me through the three statements (assume a 25% tax rate).</strong> Income statement: pre-tax income falls $10, tax falls $2.50, net income falls $7.50. Cash flow: start with −$7.50, add back $10 of depreciation, so cash rises $2.50 (the tax saving). Balance sheet: cash +$2.50, fixed assets −$10, so assets fall $7.50; retained earnings fall $7.50. It balances.</li>
<li><strong>A customer pays $1,000 in advance for next year's service. What happens?</strong> Cash +$1,000; unearned revenue (a liability) +$1,000. No revenue yet, no income statement effect.</li>
<li><strong>Inventory is bought on credit for $500. Effect?</strong> Inventory +$500, accounts payable +$500. No income statement effect until it's sold.</li>
<li><strong>Why can a profitable company run out of cash?</strong> Profit includes sales not yet collected and excludes cash spent on assets, inventory and loan repayments.</li>
<li><strong>How would you find an error if the trial balance doesn't balance?</strong> Re-add the columns, look for the difference or half of it, and check for transpositions if it's divisible by 9. (<a href="/blog/trial-balance-explained">More</a>.)</li>
</ol>

<h2>Audit and tax roles</h2>
<ol start="16">
<li><strong>What's materiality?</strong> The size of misstatement that would change a reasonable user's decision. (<a href="/blog/what-is-materiality-in-auditing">More</a>.)</li>
<li><strong>What are management assertions?</strong> The claims implied by the financial statements: existence, completeness, accuracy, valuation, cut-off, rights and obligations, presentation. (<a href="/blog/management-assertions-in-auditing">More</a>.)</li>
<li><strong>Test of controls vs substantive test?</strong> One tests whether a control works; the other tests the numbers directly.</li>
<li><strong>What's professional scepticism?</strong> A questioning mind that critically assesses evidence rather than accepting management's word.</li>
<li><strong>Tax credit vs deduction?</strong> A deduction reduces taxable income; a credit reduces the tax itself, dollar for dollar. (<a href="/blog/tax-credits-vs-tax-deductions">More</a>.)</li>
</ol>

<h2>Behavioural questions</h2>
<p>Use the STAR method: describe the <strong>situation</strong>, your <strong>task</strong>, the <strong>action</strong> you took and the <strong>result</strong>, in under two minutes.</p>
<ol start="21">
<li>Tell me about yourself. (Two minutes: education, relevant experience, why this role.)</li>
<li>Why accounting? Why this firm or company?</li>
<li>Tell me about a time you found a mistake in your own work.</li>
<li>Describe a time you had several deadlines at once. How did you prioritise?</li>
<li>Tell me about a time you disagreed with a colleague or manager.</li>
<li>Give an example of explaining something technical to a non-accountant.</li>
<li>Tell me about a time you improved a process.</li>
<li>How do you handle repetitive, detailed work?</li>
<li>Where do you see yourself in five years? (Mention the CPA if you plan it; see <a href="/blog/how-long-does-it-take-to-become-a-cpa">the CPA timeline</a>.)</li>
<li>What questions do you have for us? (Always have three: training, how the team works during busy periods, what success looks like in the first year.)</li>
</ol>

<h2>Preparing in a week</h2>
<ul>
<li>Days 1–3: work through the <a href="/blog/accounting-for-beginners-complete-guide">accounting basics series</a> and say each answer above out loud.</li>
<li>Days 4–5: write three STAR stories that can answer most behavioural questions.</li>
<li>Day 6: research the employer and the role. Read <a href="/blog/what-does-a-staff-accountant-do">what a staff accountant does</a>.</li>
<li>Day 7: a mock interview with a friend, timed.</li>
</ul>
`,
  },
  {
    slug: "accounting-internships-guide",
    title: "Accounting Internships: How to Find, Apply For and Make the Most of One",
    category: "Career",
    excerpt:
      "When accounting students should apply for internships, the difference between audit, tax and industry internships, how recruiting timelines work, and how an internship can lead to a full-time offer and count towards the CPA.",
    crux: [
      "Timing: Public accounting firms often recruit interns a year or more ahead, so sophomores and juniors should start early in the academic year.",
      "Types: Audit, tax, advisory and corporate (industry) internships each build different skills.",
      "Where to find them: Your university's career centre and accounting society, campus recruiting events, and employers' own career pages.",
      "Goal: Many firms use internships as their main route to full-time offers.",
      "CPA link: Some states count internship credit towards education hours, within limits; check your board's rules.",
    ],
    content: `
<p>For accounting students in the US, an internship is often the most direct route to a first job. Many accounting firms fill a large share of their graduate roles from their own interns. Here is how the process usually works.</p>

<h2>When to start</h2>
<ul>
<li><strong>First and second year:</strong> join your accounting society or a chapter of an accounting honour society, attend firm information sessions, and look for "discovery" or "leadership" programmes aimed at early students.</li>
<li><strong>Second and third year:</strong> apply for summer or winter (busy season) internships. Public accounting recruiting often happens in the autumn, many months before the internship starts.</li>
<li><strong>Final year:</strong> if you haven't interned, apply for full-time roles directly; an internship is helpful, not compulsory.</li>
</ul>

<h2>Types of internship</h2>
<table>
<thead><tr><th>Type</th><th>What you do</th><th>When</th></tr></thead>
<tbody>
<tr><td>Audit</td><td>Help test clients' financial records and controls, prepare work papers</td><td>Often winter/spring (busy season) or summer</td></tr>
<tr><td>Tax</td><td>Prepare returns and research questions for individuals or businesses</td><td>Busy season (January–April) or summer</td></tr>
<tr><td>Advisory / consulting</td><td>Support projects on risk, systems, transactions or forensic work</td><td>Usually summer</td></tr>
<tr><td>Corporate (industry)</td><td>Help a company's finance team with the close, reconciliations, budgeting</td><td>Any time; often summer</td></tr>
</tbody>
</table>

<h2>Applying</h2>
<ol>
<li><strong>A one-page CV</strong> with GPA (if strong), accounting courses, Excel and software skills, and any leadership or work experience, with results where possible.</li>
<li><strong>Networking that is genuine:</strong> talk to recruiters and current staff at campus events, ask specific questions, and follow up briefly.</li>
<li><strong>Interview preparation:</strong> see <a href="/blog/accounting-interview-questions">accounting interview questions</a>.</li>
</ol>

<h2>Doing well once you're there</h2>
<ul>
<li>Write down what you're asked to do, and ask questions early rather than late.</li>
<li>Check your own work before handing it in: tie out the numbers.</li>
<li>Learn how your piece fits the whole engagement or close.</li>
<li>Get to know people across levels; your evaluators include seniors, not only managers.</li>
<li>Ask at the end what you could do better. Many interns receive a full-time offer before they leave.</li>
</ul>

<h2>Internships and the CPA</h2>
<p>Some state boards let a limited number of internship credit hours count towards the education requirement; Colorado, Louisiana, Missouri and Oregon, for example, set caps. Whether internship <em>work</em> counts as licensing experience is a separate rule. Check your state on our <a href="/state-boards">requirements by state</a> page and read <a href="/blog/cpa-three-licensure-pathways-explained">the three licensure pathways</a>.</p>
<p>What comes after: <a href="/blog/what-does-a-staff-accountant-do">what a staff accountant does</a>.</p>
`,
  },
  {
    slug: "cma-exam-guide",
    title: "The CMA Exam Explained: Parts, Format, Requirements and How It Compares With the CPA",
    category: "Career",
    excerpt:
      "The Certified Management Accountant exam from the Institute of Management Accountants: its two parts, the move from essays to case-based questions in 2026, the passing score, the experience requirement and when the CMA makes more sense than the CPA.",
    crux: [
      "What it is: The Certified Management Accountant (CMA) credential, awarded by the Institute of Management Accountants (IMA). It focuses on management accounting and financial management.",
      "Two parts: Part 1 Financial Planning, Performance, and Analytics; Part 2 Strategic Financial Management.",
      "Format: Each part has 100 multiple-choice questions (3 hours) and a 1-hour written section. Case-based questions replace essays for the English exam from the September/October 2026 window.",
      "Requirements: A bachelor's degree, two years of relevant experience, IMA membership and passing both parts. The passing score is 360 on a 0–500 scale.",
      "CMA or CPA: The CMA suits corporate finance and FP&A careers; only the CPA licenses public accounting and audit opinions.",
    ],
    content: `
<p>The Certified Management Accountant (CMA) is the main US-based credential for accountants who work inside companies: in planning, budgeting, cost management and financial strategy. It is awarded by the Institute of Management Accountants (IMA), and unlike the CPA it is the same worldwide, with no state boards.</p>

<h2>The two exam parts</h2>
<table>
<thead><tr><th>Part</th><th>Title</th><th>Typical areas</th></tr></thead>
<tbody>
<tr><td>Part 1</td><td>Financial Planning, Performance, and Analytics</td><td>External reporting, planning and budgeting, performance management, cost management, internal controls, technology and analytics</td></tr>
<tr><td>Part 2</td><td>Strategic Financial Management</td><td>Financial statement analysis, corporate finance, decision analysis, risk management, investment decisions, professional ethics</td></tr>
</tbody>
</table>
<p>The IMA publishes the detailed content outline; check it for the weightings before you study.</p>

<h2>Format and scoring</h2>
<ul>
<li>Each part: 100 multiple-choice questions in 3 hours, then a 1-hour written section.</li>
<li>The written section is changing: from the September/October 2026 testing window, case-based questions replace essays for the English-language exam. The May/June 2026 window was the last in which English candidates could choose essays.</li>
<li>Multiple-choice questions carry 75% of the score and the written section 25%.</li>
<li>The passing score is 360 on a scale of 0 to 500.</li>
<li>The exam is offered in testing windows during the year; the IMA publishes the dates and registration deadlines.</li>
</ul>

<h2>Requirements for the credential</h2>
<ol>
<li>A bachelor's degree (the IMA's pages describe accepted degrees and related professional certifications; check the current handbook).</li>
<li>Two continuous years of professional experience in management accounting or financial management, which can be completed before passing or within seven years after.</li>
<li>Active IMA membership and entry into the CMA programme. Candidates must complete the programme within three years of entry.</li>
<li>Passing both parts and following the IMA Statement of Ethical Professional Practice.</li>
</ol>

<h2>CMA vs CPA</h2>
<table>
<thead><tr><th></th><th>CMA</th><th>CPA</th></tr></thead>
<tbody>
<tr><td>Focus</td><td>Inside the company: planning, costing, analysis, strategy</td><td>Financial reporting, audit, tax, regulation</td></tr>
<tr><td>Awarded by</td><td>IMA (global)</td><td>State boards of accountancy (US)</td></tr>
<tr><td>Exam</td><td>2 parts</td><td>4 sections (3 Core + 1 Discipline)</td></tr>
<tr><td>Legal rights</td><td>None reserved</td><td>Required to sign audit opinions and practise public accounting</td></tr>
<tr><td>Best for</td><td>FP&amp;A, cost accounting, corporate finance</td><td>Audit, tax, controllership, CFO track, public accounting</td></tr>
</tbody>
</table>
<p>Many professionals hold both. If you're deciding between them, the CPA's BAR Discipline overlaps most with the CMA (cost accounting, analysis, forecasting): see the <a href="/blog/bar-exam-complete-guide">BAR guide</a> and the <a href="/tools/cpa-discipline-selector">Discipline selector</a>. Indian candidates comparing three credentials should read <a href="/blog/cpa-vs-cma-vs-acca">CPA vs CMA vs ACCA</a>.</p>

<h2>Related tools</h2>
<p>The CMA tests calculation-heavy topics our free tools cover: <a href="/tools/break-even-calculator">break-even and contribution margin</a>, <a href="/tools/npv-irr-calculator">NPV and IRR</a> and <a href="/tools/financial-ratio-calculator">financial ratios</a>.</p>

${sources([
  ["IMA: What do you need to qualify for the CMA certification?", IMA_QUALIFY],
  ["IMA: What topics are covered on the CMA exams?", IMA_TOPICS],
  ["IMA: The CMA exam format is evolving (case-based questions)", IMA_CASE],
])}
`,
  },
  {
    slug: "enrolled-agent-exam-guide",
    title: "The Enrolled Agent Exam (SEE): Parts, Fees, Scheduling and Passing",
    category: "Career",
    excerpt:
      "How to become an IRS enrolled agent: the three-part Special Enrollment Examination, current fees per part, how retakes and score validity work, and the enrollment steps after you pass.",
    crux: [
      "What an EA is: A tax practitioner licensed by the IRS with unlimited rights to represent taxpayers before the IRS.",
      "The exam: The Special Enrollment Examination (SEE) has three parts: individuals, businesses, and representation, practices and procedures.",
      "Format: Each part has 100 multiple-choice questions with 3.5 hours to answer them, delivered by Prometric.",
      "Fees: The IRS FAQ lists $317 per part (an IRS user fee of $66 plus Prometric's $251) for the May 2026 to February 2027 testing period.",
      "After passing: Passed parts stay valid for three years. Apply for enrollment, with a $140 fee, within one year of passing the last part.",
    ],
    content: `
<p>An enrolled agent (EA) is a tax practitioner licensed directly by the Internal Revenue Service (IRS). EAs can represent any taxpayer before the IRS on any tax matter, the same representation rights as CPAs and attorneys. Unlike the CPA, the credential is federal: there are no state requirements, and there is no degree requirement.</p>

<h2>The Special Enrollment Examination</h2>
<table>
<thead><tr><th>Part</th><th>Covers</th></tr></thead>
<tbody>
<tr><td>Part 1</td><td>Individuals</td></tr>
<tr><td>Part 2</td><td>Businesses</td></tr>
<tr><td>Part 3</td><td>Representation, practices and procedures</td></tr>
</tbody>
</table>
<ul>
<li>Each part is a 100-question multiple-choice exam with a 3.5-hour time limit.</li>
<li>The exam is delivered for the IRS by Prometric at test centres.</li>
<li>Parts can be taken in any order.</li>
<li>You may take each part up to four times in each testing window.</li>
</ul>

<h2>Fees</h2>
<p>The IRS's enrolled agent FAQ lists the fee as <strong>$317 per part</strong>, paid when you schedule. That is made up of an IRS user fee of $66 and the contractor's fee of $251 for the May 2026 to February 2027 testing period, as published in the Internal Revenue Bulletin. Older IRS forms show lower amounts; use the current figures. After passing, the enrollment application fee is <strong>$140</strong>, paid through Pay.gov.</p>

<h2>Passing and enrollment</h2>
<ol>
<li>Get a Preparer Tax Identification Number (PTIN) before scheduling.</li>
<li>Pass all three parts. Passing scores stay valid for three years from the date each part is taken.</li>
<li>Apply for enrollment within one year of passing the last part, and pass the IRS's suitability check, which includes a review of your own tax compliance.</li>
<li>Keep the credential with continuing education and renewal under the IRS's rules.</li>
</ol>

<h2>EA or CPA?</h2>
<p>The EA is narrower (tax only), much faster and cheaper, and needs no degree. The CPA covers financial reporting, audit and tax and opens far more doors, but takes years. Many tax professionals start as EAs. See <a href="/blog/enrolled-agent-vs-cpa">enrolled agent vs CPA</a>, and if tax is your direction, the CPA's <a href="/blog/tcp-exam-complete-guide">TCP Discipline</a> and <a href="/cpa/reg">REG topics</a> overlap heavily with the SEE.</p>
<p>Recent tax law changes the SEE will reflect once tested are summarised in <a href="/blog/one-big-beautiful-bill-tax-changes-explained">the One Big Beautiful Bill Act explained</a>.</p>

${sources([
  ["IRS: Enrolled agents frequently asked questions", IRS_EA_FAQ],
  ["IRS: Internal Revenue Bulletin 2026-21 (enrolled agent examination fees)", IRS_IRB_2026_21],
])}
`,
  },
];
