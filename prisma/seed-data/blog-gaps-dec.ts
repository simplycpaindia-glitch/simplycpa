import type { BlogSeed } from "./blog";
import { sources } from "./blog-keywords";

/**
 * December 2026 coverage pack: CPA Exam topics that had a study page but no article.
 * Each is written from the official body's own material (AICPA, GAO, US Courts, the Uniform
 * Law Commission, the Supreme Court, IRS, HHS, the EU and India's Ministry of Electronics
 * and IT). Dollar thresholds that are indexed are given only where we read the current
 * figure at source; otherwise the article says the amount is adjusted.
 */

const AICPA_SSARS = "https://www.aicpa-cima.com/resources/landing/accounting-and-review-services-committee";
const AICPA_SSAE = "https://www.aicpa-cima.com/resources/landing/auditing-standards-board";
const BLUEPRINTS = "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam";

export const gapPostsDec: BlogSeed[] = [
  {
    slug: "foreign-currency-translation-vs-remeasurement",
    title: "Foreign Currency Translation vs Remeasurement (ASC 830): Functional Currency, Rates and OCI",
    category: "Concepts Explained",
    excerpt:
      "How a US parent reports an Indian or other foreign subsidiary: choosing the functional currency, the current rate method, the temporal method, and where each gain or loss goes, with a rupee example.",
    crux: [
      "Start with functional currency: The currency of the primary economic environment where the entity generates and spends cash.",
      "Translation (current rate method): Assets and liabilities at the year-end rate, income at average rates; the difference goes to other comprehensive income.",
      "Remeasurement (temporal method): Monetary items at the current rate, nonmonetary items at historical rates; the difference goes to net income.",
      "Highly inflationary: If cumulative inflation over three years is about 100% or more, remeasure into the reporting currency.",
      "Transactions: A receivable or payable in a foreign currency is adjusted to the current rate at each balance sheet date, with the gain or loss in net income.",
    ],
    content: `
<p>Thousands of US companies own subsidiaries in India that keep their books in rupees. When the US parent prepares consolidated statements in dollars, it must convert those rupee figures. Topic 830 of the FASB Codification decides how, and the answer depends on one judgment: the subsidiary's <strong>functional currency</strong>. Foreign currency is tested in BAR.</p>

<h2>Three currencies to keep apart</h2>
<ul>
<li><strong>Local currency:</strong> the currency of the country where the entity operates (rupees, for an Indian subsidiary).</li>
<li><strong>Recording currency:</strong> the currency its books are kept in (usually the local currency).</li>
<li><strong>Functional currency:</strong> the currency of the primary economic environment in which it generates and spends cash.</li>
<li><strong>Reporting currency:</strong> the currency of the consolidated statements (dollars for a US parent).</li>
</ul>
<p>Indicators of functional currency include the currency of sales prices, the sales market, expenses, financing, and how much the subsidiary depends on the parent. A self-contained Indian company that sells in India, pays Indian salaries and borrows from Indian banks has a rupee functional currency. An Indian captive center that only bills its US parent in dollars and is funded by it may have a dollar functional currency.</p>

<h2>The two methods</h2>
<table>
<thead><tr><th></th><th>Translation (current rate method)</th><th>Remeasurement (temporal method)</th></tr></thead>
<tbody>
<tr><td>When</td><td>Functional currency is the local currency; convert functional → reporting</td><td>Books are not in the functional currency; convert recording → functional</td></tr>
<tr><td>Assets and liabilities</td><td>All at the current (balance sheet date) rate</td><td>Monetary items at current rate; nonmonetary items (inventory at cost, fixed assets, prepaid items) at historical rates</td></tr>
<tr><td>Revenues and expenses</td><td>Weighted-average rate for the period (or the rate on the date)</td><td>Average rate, except items tied to nonmonetary assets (depreciation, cost of goods sold) at historical rates</td></tr>
<tr><td>Equity</td><td>Historical rates</td><td>Historical rates</td></tr>
<tr><td>Resulting difference</td><td><strong>Cumulative translation adjustment in other comprehensive income</strong></td><td><strong>Remeasurement gain or loss in net income</strong></td></tr>
</tbody>
</table>
<p>If the books are in a currency that is neither functional nor reporting, the entity first remeasures into the functional currency, then translates into the reporting currency.</p>

<div class="callout callout-example"><p><strong>Rupee example (translation).</strong> An Indian subsidiary with a rupee functional currency has net assets of ₹830 million at year-end and net income of ₹83 million. The year-end rate is ₹83 = $1 and the average rate ₹82 = $1. Assets and liabilities translate at ₹83, giving net assets of $10.0 million; net income translates at ₹82, giving about $1.01 million. Equity at historical rates and the income figure won't add up to the $10.0 million of net assets, and the balancing amount is the translation adjustment, reported in other comprehensive income, not net income.</p></div>

<h2>When the translation adjustment reaches net income</h2>
<p>The cumulative translation adjustment stays in accumulated other comprehensive income until the parent sells or substantially liquidates its investment in the foreign entity. Then it is reclassified to net income as part of the gain or loss on disposal.</p>

<h2>Highly inflationary economies</h2>
<p>If cumulative inflation over three years is approximately 100% or more, the local currency is considered unstable and the reporting currency is treated as the functional currency. The subsidiary's statements are therefore <em>remeasured</em> into the reporting currency, and differences go to net income.</p>

<h2>Foreign currency transactions</h2>
<p>A separate rule applies when a company buys or sells on credit in a foreign currency. An Indian exporter's receivable in dollars, or a US importer's payable in euros, is recorded at the spot rate on the transaction date and adjusted to the current rate at each balance sheet date; the transaction gain or loss goes to net income. Hedges of these exposures are covered in <a href="/blog/derivatives-hedge-accounting-us-gaap">derivatives and hedge accounting</a>.</p>

<p>The Indian equivalent standard is Ind AS 21, which uses the same functional-currency idea. Study the BAR treatment on <a href="/cpa/bar/foreign-currency-translation">the BAR foreign currency page</a>.</p>

${sources([
  ["AICPA & CIMA — BAR CPA Exam Blueprint", "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam"],
  ["FASB — Accounting Standards Codification (Topic 830, Foreign Currency Matters)", "https://asc.fasb.org/"],
  ["IFRS Foundation — List of IFRS Accounting Standards (IAS 21)", "https://www.ifrs.org/issued-standards/list-of-standards/"],
])}
`,
  },
  {
    slug: "stock-based-compensation-asc-718",
    title: "Stock-Based Compensation (ASC 718): Options, RSUs, Vesting and Journal Entries",
    category: "Concepts Explained",
    excerpt:
      "How companies expense stock options and restricted stock units under US GAAP: grant-date fair value, service, performance and market conditions, forfeitures, liability awards and taxes, with a worked example.",
    crux: [
      "Measure once: Equity-classified awards are measured at grant-date fair value and not remeasured.",
      "Expense over service: Recognize the cost over the requisite service period, usually the vesting period.",
      "Conditions matter: Performance conditions decide whether cost is recognized; market conditions are built into fair value and cost is recognized even if the target is missed.",
      "Forfeitures: A policy choice to estimate them or account for them as they occur.",
      "Liability awards: Cash-settled awards are remeasured at each reporting date until settlement.",
    ],
    content: `
<p>Employees at technology companies, in the US and increasingly in India, are paid partly in shares: stock options, restricted stock units (RSUs) and employee stock purchase plans. Topic 718 of the FASB Codification sets how the employer expenses them. It is tested in BAR, often with a multi-year schedule.</p>

<h2>The core rule</h2>
<ol>
<li><strong>Measure</strong> the award at its fair value on the <strong>grant date</strong>. For RSUs this is generally the share price; for options, an option-pricing model such as Black-Scholes-Merton or a lattice model.</li>
<li><strong>Recognize</strong> that cost over the <strong>requisite service period</strong> (usually the vesting period), debiting compensation expense and crediting additional paid-in capital.</li>
<li>For equity-classified awards, the grant-date fair value is <strong>not remeasured</strong> later, whatever happens to the share price.</li>
</ol>

<div class="callout callout-example"><p><strong>Example.</strong> On 1 January 2026 a company grants 10,000 options with a grant-date fair value of $12 each, cliff-vesting after four years. Total cost is $120,000. If it accounts for forfeitures as they occur, it records $30,000 a year:</p>
<p>Dr Compensation expense $30,000 / Cr Additional paid-in capital, stock options $30,000.</p>
<p>If 1,000 options are forfeited in year 3, the cumulative cost is recalculated on 9,000 options ($108,000 × 3/4 = $81,000). Expense already recorded is $60,000, so year 3 expense is $21,000. When options are exercised at $20 each, the company records cash, removes the option APIC and credits common stock and APIC for the shares issued.</p></div>

<h2>Vesting conditions</h2>
<table>
<thead><tr><th>Condition</th><th>Example</th><th>Effect</th></tr></thead>
<tbody>
<tr><td>Service</td><td>Stay employed for four years</td><td>Cost recognized over the service period; reversed for forfeitures</td></tr>
<tr><td>Performance</td><td>Revenue reaches $500 million</td><td>Recognize cost only if achievement is <strong>probable</strong>; reverse if it becomes improbable</td></tr>
<tr><td>Market</td><td>Share price reaches $50</td><td>Built into grant-date fair value; cost is recognized if the service is rendered, <strong>even if the target is never met</strong></td></tr>
</tbody>
</table>
<p>For awards that vest in tranches with only a service condition (graded vesting), a company may choose straight-line recognition over the whole period or recognize each tranche separately, but cumulative cost must at least equal the portion vested.</p>

<h2>Forfeitures</h2>
<p>Since ASU 2016-09, a company elects either to <strong>estimate</strong> the number of awards expected to be forfeited and true it up, or to <strong>account for forfeitures as they occur</strong>. The election is an accounting policy.</p>

<h2>Liability awards</h2>
<p>Awards that will be settled in cash, such as cash-settled stock appreciation rights, or that the employee can require to be settled in cash, are liabilities. They are remeasured at fair value (private companies may use intrinsic value) at each reporting date until settlement, with changes in compensation cost.</p>

<h2>Other points the exam likes</h2>
<ul>
<li><strong>Modifications:</strong> incremental fair value (fair value of the modified award less the original award immediately before the change) is recognized as extra cost.</li>
<li><strong>Employee stock purchase plans</strong> are noncompensatory only if the discount is no more than 5% (or justified), substantially all employees can participate, and there are no option features.</li>
<li><strong>Nonemployees:</strong> since ASU 2018-07, share-based payments to nonemployees for goods and services generally follow the same model.</li>
<li><strong>Taxes:</strong> for nonqualified options, a deferred tax asset builds up with book expense. Excess tax benefits or shortfalls when the deduction is known go to income tax expense, not equity.</li>
<li><strong>Private companies</strong> may use a calculated value (industry index volatility) when they cannot estimate their own volatility.</li>
<li><strong>Profits interests:</strong> ASU 2024-01 added examples to help decide whether a profits interest award is within Topic 718.</li>
</ul>

<p>Practice on the <a href="/cpa/bar/stock-compensation">BAR stock compensation page</a> and see how options affect diluted EPS in <a href="/blog/basic-vs-diluted-eps">basic vs diluted EPS</a>.</p>

${sources([
  ["AICPA & CIMA — BAR CPA Exam Blueprint", "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam"],
  ["FASB — Accounting Standards Updates Issued (ASU 2016-09, 2018-07, 2024-01)", "https://www.fasb.org/standards/accounting-standard-updates"],
  ["FASB — Accounting Standards Codification (Topic 718)", "https://asc.fasb.org/"],
])}
`,
  },
  {
    slug: "not-for-profit-accounting-basics",
    title: "Not-for-Profit Accounting Basics (ASC 958): Net Assets, Contributions and the Statement of Activities",
    category: "Concepts Explained",
    excerpt:
      "How US private not-for-profits report: two classes of net assets, conditional vs unconditional contributions, pledges, contributed services, expenses by nature and function, and the liquidity disclosure.",
    crux: [
      "Two net asset classes: With donor restrictions and without donor restrictions (since ASU 2016-14).",
      "Contributions: Unconditional promises are recognized when made; conditional ones (a barrier plus a right of return or release) wait until the condition is met.",
      "Contributed services: Recognized only if they create or enhance nonfinancial assets, or need specialized skills the organization would otherwise buy.",
      "Expenses: Every not-for-profit analyzes expenses by both nature and function.",
      "Liquidity: Disclose how financial assets meet cash needs for the year after the balance sheet date.",
    ],
    content: `
<p>Private not-for-profit organizations in the US, such as charities, private universities and hospitals, follow FASB's Topic 958. (Government-owned ones follow GASB.) Not-for-profit accounting is tested in FAR, and the vocabulary is different enough from business accounting that it is worth learning on its own.</p>

<h2>The financial statements</h2>
<ul>
<li><strong>Statement of financial position:</strong> assets, liabilities and net assets, with net assets split into two classes.</li>
<li><strong>Statement of activities:</strong> revenues, gains, expenses and other changes, showing the change in each class of net assets.</li>
<li><strong>Statement of cash flows:</strong> direct or indirect method. Cash received with donor restrictions for long-term purposes (endowments, buildings) is a financing inflow.</li>
<li><strong>Analysis of expenses by nature and function</strong>, in a separate statement, on the face of the statement of activities, or in the notes.</li>
</ul>

<h2>Two classes of net assets</h2>
<table>
<thead><tr><th>Class</th><th>Includes</th></tr></thead>
<tbody>
<tr><td>Without donor restrictions</td><td>Unrestricted gifts, fees for services, and board-designated funds (a board designation is not a donor restriction)</td></tr>
<tr><td>With donor restrictions</td><td>Gifts restricted by purpose or time, and perpetual endowments the donor requires to be maintained</td></tr>
</tbody>
</table>
<p>When a restriction is met (the money is spent for the purpose, or the time passes), the amount moves between classes as <strong>net assets released from restrictions</strong>. Expenses are always reported in the "without donor restrictions" class.</p>

<h2>Contributions</h2>
<p>ASU 2018-08 set the test that matters most:</p>
<ul>
<li>A contribution is <strong>conditional</strong> if the agreement has both a <strong>barrier</strong> the recipient must overcome (for example, raise matching funds or deliver a measurable outcome) and a <strong>right of return</strong> of assets or right of release from the promise. It is not recognized until the barrier is overcome. Cash received in advance is a refundable advance (a liability).</li>
<li>Otherwise it is <strong>unconditional</strong> and recognized as revenue when received or promised, in the appropriate class.</li>
<li>Unconditional promises to give (pledges) due in more than a year are measured at present value, with an allowance for amounts not expected to be collected.</li>
</ul>
<p>Also note: an exchange transaction (the resource provider receives something of commensurate value, like a research contract for a company) is revenue under Topic 606, not a contribution.</p>

<div class="callout callout-example"><p><strong>Example.</strong> A donor promises $100,000 to a museum, payable next year, "for the new children's wing". It is unconditional (no barrier) but purpose-restricted. The museum records a $100,000 receivable (discounted if material) and contribution revenue in net assets <em>with</em> donor restrictions. When it spends $100,000 on the wing, it reports the expense in net assets without donor restrictions and a $100,000 release from restrictions.</p></div>

<h2>Contributed services and gifts in kind</h2>
<p>Volunteer services are recognized only if they <strong>create or enhance nonfinancial assets</strong> (volunteers building a shelter) or require <strong>specialized skills</strong>, are provided by people with those skills, and would otherwise have to be purchased (an accountant doing the audit preparation, a doctor in a clinic). Contributed nonfinancial assets, such as donated equipment or food, are shown as a separate line with disaggregated disclosures under ASU 2020-07.</p>

<h2>Expenses, investments and liquidity</h2>
<ul>
<li>Expenses are classified by function (program services; supporting activities: management and general, and fundraising) and by nature (salaries, rent, depreciation), in one analysis.</li>
<li>Investment return is presented net of external and direct internal investment expenses.</li>
<li>A qualitative and quantitative <strong>liquidity disclosure</strong> explains how the organization manages liquid resources to meet cash needs for general expenditures within one year.</li>
</ul>

<p>Practice on the <a href="/cpa/far/not-for-profit-accounting">FAR not-for-profit page</a> and compare government reporting in <a href="/blog/gasb-statements-103-104-105-explained">GASB 103 to 105</a>.</p>

${sources([
  ["AICPA & CIMA — FAR CPA Exam Blueprint", "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam"],
  ["FASB — Accounting Standards Updates Issued (ASU 2016-14, 2018-08, 2020-07)", "https://www.fasb.org/standards/accounting-standard-updates"],
])}
`,
  },
  {
    slug: "compilation-review-preparation-engagements-ssars",
    title: "Preparation vs Compilation vs Review Engagements (SSARS): Assurance, Independence and Reports",
    category: "Auditing",
    excerpt:
      "The three nonaudit services CPAs provide on private companies' financial statements: what each involves, whether independence is required, what report is issued and how AUD tests the differences.",
    crux: [
      "Who sets the rules: The AICPA's Accounting and Review Services Committee issues SSARS for nonissuers (private entities).",
      "Preparation (AR-C 70): No assurance and no report; each page states that no assurance is provided.",
      "Compilation (AR-C 80): No assurance, but a report; the accountant may lack independence if the report says so.",
      "Review (AR-C 90): Limited assurance from inquiry and analytical procedures; independence and a representation letter are required.",
      "All three: Need an engagement letter agreed with management.",
    ],
    content: `
<p>Not every set of financial statements is audited. A small private company's banker may accept a review, and an owner may only need help preparing statements. These services are governed by Statements on Standards for Accounting and Review Services (SSARS), issued by the AICPA's Accounting and Review Services Committee and codified in the "AR-C" sections. They apply to nonissuers, meaning entities that are not SEC registrants. AUD tests them every exam.</p>

<h2>The three engagements side by side</h2>
<table>
<thead><tr><th></th><th>Preparation (AR-C 70)</th><th>Compilation (AR-C 80)</th><th>Review (AR-C 90)</th></tr></thead>
<tbody>
<tr><td>Assurance</td><td>None</td><td>None</td><td>Limited</td></tr>
<tr><td>Main work</td><td>Prepare statements from records and information supplied by management</td><td>Assist management in presenting statements; read them for obvious errors</td><td><strong>Inquiry and analytical procedures</strong>; obtain a management representation letter</td></tr>
<tr><td>Report</td><td>No report; a statement on each page that no assurance is provided</td><td>Compilation report</td><td>Review report</td></tr>
<tr><td>Independence</td><td>Not required; not determined</td><td>Not required, but lack of independence must be disclosed in the report</td><td><strong>Required</strong></td></tr>
<tr><td>Engagement letter</td><td>Required</td><td>Required</td><td>Required</td></tr>
<tr><td>Understanding of the entity</td><td>Knowledge of the framework and the entity's records</td><td>Knowledge of the industry and the framework</td><td>Sufficient knowledge of the industry and the entity to design procedures</td></tr>
</tbody>
</table>

<h2>Preparation engagements</h2>
<p>The accountant is engaged to <em>prepare</em> financial statements. There is no report. If the accountant cannot include the "no assurance is provided" legend on each page, a disclaimer must be issued instead or the engagement declined. Statements may omit substantially all disclosures if that fact is made clear. A preparation engagement is triggered by being engaged to prepare statements, not merely by producing them as part of another service such as bookkeeping or tax return preparation.</p>

<h2>Compilation engagements</h2>
<p>The accountant reads the statements for obvious material errors but does not verify information. The report says management is responsible for the statements, the accountant performed a compilation under SSARS, and no opinion, conclusion or assurance is expressed. If the accountant is not independent, the report must say so, and the accountant may (but need not) describe the reasons.</p>

<h2>Review engagements</h2>
<p>The accountant obtains limited assurance that no material modifications are needed for the statements to conform with the framework. The core procedures are:</p>
<ul>
<li><strong>Inquiry</strong> of management and others about accounting principles, unusual transactions, subsequent events, fraud and going concern.</li>
<li><strong>Analytical procedures</strong>: comparing to prior periods, budgets and expectations, and following up significant differences.</li>
<li>A written <strong>representation letter</strong> from management.</li>
</ul>
<p>A review does not involve testing internal control, confirmations, observation or inspection of documents the way an audit does. If the accountant is not independent, a review report cannot be issued (a compilation may be possible instead).</p>

<div class="callout callout-tip"><p><strong>Exam trap.</strong> "Limited assurance" belongs to a review only. A compilation and a preparation both give <em>no</em> assurance. Questions often offer "negative assurance" or "moderate assurance" as distractors.</p></div>

<h2>Recent changes</h2>
<p>SSARS have been updated to align with the AICPA's quality management standards, which apply to firms performing these engagements. Check the AICPA's list of currently effective SSARS for the latest numbers. Reviews of interim financial information of public companies are a different engagement under PCAOB and AICPA auditing standards, not SSARS.</p>

<p>Study it with attest engagements on the <a href="/cpa/aud/reviews-compilations-and-aup">AUD reviews, compilations and agreed-upon procedures page</a>.</p>

${sources([
  ["AICPA & CIMA — Statements on Standards for Accounting and Review Services currently effective", AICPA_SSARS],
  ["AICPA & CIMA — AUD CPA Exam Blueprint", "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam"],
  ["AICPA & CIMA — Learn what is tested on the CPA Exam", BLUEPRINTS],
])}
`,
  },
  {
    slug: "single-audit-yellow-book-explained",
    title: "Single Audits and the Yellow Book: Federal Awards, Major Programs and the $1 Million Threshold",
    category: "Auditing",
    excerpt:
      "When a government or not-for-profit needs a Single Audit, how Government Auditing Standards (the 2024 Yellow Book) add to GAAS, how major programs are chosen, and what the auditor reports.",
    crux: [
      "Yellow Book: Government Auditing Standards from the US GAO; the 2024 revision applies to financial audits of periods beginning on or after 15 December 2025.",
      "Single Audit: Required when a nonfederal entity spends $1,000,000 or more of federal awards in a fiscal year (for years beginning on or after 1 October 2024).",
      "Three layers: GAAS, plus Yellow Book requirements, plus the Uniform Guidance's compliance audit of major programs.",
      "Major programs: Chosen by a risk-based approach starting with larger (Type A) and smaller (Type B) programs.",
      "Extra reports: On internal control and compliance, and an opinion on compliance for each major program.",
    ],
    content: `
<p>State and local governments, universities and charities spend hundreds of billions of dollars of federal grants each year. Congress wants assurance that the money is spent as agreed, so these organizations often need audits under extra rules. AUD tests two of them: <strong>Government Auditing Standards</strong>, known as the Yellow Book, and the <strong>Single Audit</strong>.</p>

<h2>Government Auditing Standards (the Yellow Book)</h2>
<p>The US Government Accountability Office (GAO) issues generally accepted government auditing standards (GAGAS). They cover financial audits, attestation engagements and performance audits of government entities and of organizations that receive government awards, when a law, regulation or agreement requires them. For financial audits, GAGAS incorporates the AICPA's auditing standards (GAAS) and adds requirements, including:</p>
<ul>
<li>A conceptual framework for <strong>independence</strong>, with specific limits on nonaudit services.</li>
<li>Continuing professional education with a government focus.</li>
<li>A system of quality management and external peer review of the audit organization.</li>
<li><strong>Reporting on internal control over financial reporting and on compliance</strong> with laws, regulations, contracts and grant agreements, in addition to the opinion on the statements.</li>
</ul>
<p>GAO's current edition is the <strong>2024 Yellow Book</strong>. According to GAO, it is effective for financial audits, attestation engagements and reviews of financial statements for periods beginning on or after 15 December 2025, and for performance audits beginning on or after that date. Audit organizations had to design and implement a compliant system of quality management by 15 December 2025 and complete an evaluation of it by 15 December 2026.</p>

<h2>When a Single Audit is required</h2>
<p>Under the Single Audit Act and the federal Uniform Guidance (2 CFR Part 200, Subpart F), a nonfederal entity that <strong>expends $1,000,000 or more</strong> of federal awards in its fiscal year must have a Single Audit, for fiscal years beginning on or after 1 October 2024. (The threshold was $750,000 before.) An entity that spends less is exempt from federal audit requirements for that year, though records must still be available.</p>
<p>The "single" in the name means one organization-wide audit covering the financial statements and federal programs together, instead of a separate audit for each grant.</p>

<h2>What the auditor does</h2>
<ol>
<li>Audits the financial statements under GAAS and GAGAS.</li>
<li>Reports on the <strong>schedule of expenditures of federal awards</strong> (SEFA), prepared by the auditee, in relation to the financial statements as a whole.</li>
<li>Identifies <strong>major programs</strong> using a risk-based approach: programs are first split into larger Type A and smaller Type B programs, then assessed for risk. Coverage must reach a minimum percentage of total federal expenditures, lower for an auditee that qualifies as low-risk.</li>
<li>Performs a <strong>compliance audit</strong> of each major program and tests internal control over compliance, using the federal Compliance Supplement.</li>
<li>Issues a <strong>schedule of findings and questioned costs</strong>.</li>
</ol>

<h2>The reports</h2>
<table>
<thead><tr><th>Report</th><th>Under</th></tr></thead>
<tbody>
<tr><td>Opinion on the financial statements (with an in-relation-to opinion on the SEFA)</td><td>GAAS and GAGAS</td></tr>
<tr><td>Report on internal control over financial reporting and on compliance and other matters (no opinion)</td><td>GAGAS</td></tr>
<tr><td>Opinion on compliance for each major program, and report on internal control over compliance</td><td>Uniform Guidance</td></tr>
<tr><td>Schedule of findings and questioned costs</td><td>Uniform Guidance</td></tr>
</tbody>
</table>
<p>The auditee submits the reporting package to the Federal Audit Clearinghouse within 30 days of receiving the auditor's reports, or nine months after year-end, whichever is earlier.</p>

<div class="callout callout-tip"><p><strong>Exam pattern.</strong> Expect questions on which standards apply (GAAS alone, GAAS plus GAGAS, or all three), whether the auditor gives an <em>opinion</em> or only a <em>report</em> on internal control (a report, no opinion), and who prepares the SEFA (the auditee).</p></div>

<p>Study it with other compliance audits on the <a href="/cpa/aud">AUD topics page</a>; for government accounting itself, see <a href="/blog/governmental-fund-accounting-gasb-core-concepts">governmental fund accounting</a>.</p>

${sources([
  ["US GAO — Yellow Book: Government Auditing Standards", "https://www.gao.gov/yellowbook"],
  ["eCFR — 2 CFR Part 200 (Uniform Guidance), Subpart F: Audit Requirements", "https://www.ecfr.gov/current/title-2/subtitle-A/chapter-II/part-200"],
  ["AICPA & CIMA — AUD CPA Exam Blueprint", "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam"],
])}
`,
  },
  {
    slug: "attestation-engagements-examination-review-aup",
    title: "Attestation Engagements Explained: Examinations, Reviews and Agreed-Upon Procedures (SSAEs)",
    category: "Auditing",
    excerpt:
      "How CPAs give assurance on things other than financial statements, from SOC reports to compliance and sustainability data: the three types of attestation engagement, assertion-based vs direct, and the reports.",
    crux: [
      "Standards: AICPA Statements on Standards for Attestation Engagements (SSAEs), codified as AT-C sections.",
      "Examination: Reasonable assurance, expressed as an opinion.",
      "Review: Limited assurance from inquiry and analytical procedures, expressed as a conclusion.",
      "Agreed-upon procedures: No assurance; the practitioner reports findings and the user draws conclusions.",
      "Preconditions: Suitable and available criteria, and a responsible party that accepts responsibility for the subject matter.",
    ],
    content: `
<p>An audit gives an opinion on financial statements. But CPAs are also asked to report on other things: a service organization's controls, compliance with a loan covenant, a company's greenhouse gas figures, a projection. These are <strong>attestation engagements</strong>, governed by the AICPA's Statements on Standards for Attestation Engagements (SSAEs), codified as AT-C sections. AUD tests the three types and their reports.</p>

<h2>The vocabulary</h2>
<ul>
<li><strong>Subject matter:</strong> what is reported on (controls, compliance, emissions data).</li>
<li><strong>Criteria:</strong> the benchmarks used to measure it (for example, the trust services criteria for SOC 2). They must be <strong>suitable</strong> and <strong>available</strong> to users.</li>
<li><strong>Responsible party:</strong> the party responsible for the subject matter, usually management.</li>
<li><strong>Assertion-based engagement:</strong> the responsible party measures the subject matter and makes an assertion, and the practitioner reports on it.</li>
<li><strong>Direct engagement:</strong> the practitioner measures or evaluates the subject matter against the criteria itself (added by SSAE No. 21).</li>
</ul>

<h2>The three engagement types</h2>
<table>
<thead><tr><th></th><th>Examination</th><th>Review</th><th>Agreed-upon procedures</th></tr></thead>
<tbody>
<tr><td>Assurance</td><td>Reasonable</td><td>Limited</td><td>None</td></tr>
<tr><td>Work</td><td>Risk assessment and procedures like an audit's</td><td>Mainly inquiry and analytical procedures</td><td>Specific procedures agreed with the engaging party</td></tr>
<tr><td>Report expresses</td><td>An <strong>opinion</strong></td><td>A <strong>conclusion</strong> (whether the practitioner is aware of material modifications needed)</td><td><strong>Findings</strong> only</td></tr>
<tr><td>Examples</td><td>SOC 1 and SOC 2 reports, examination of a forecast, compliance examinations</td><td>Review of sustainability metrics</td><td>Testing a sample of transactions for a lender or regulator</td></tr>
</tbody>
</table>

<h2>Agreed-upon procedures after SSAE No. 19</h2>
<p>In an agreed-upon procedures (AUP) engagement, the engaging party agrees to the procedures and acknowledges they are appropriate for its purpose. The practitioner performs them and reports what was found, without an opinion or conclusion. Procedures must be specific enough to give objective findings; "review" or "evaluate" is too vague, while "compare the invoice amount with the purchase order" works. SSAE No. 19 made AUP more flexible: the practitioner may develop or help develop the procedures, the acknowledgment can come at the end, and the report does not always have to be restricted to specified parties.</p>

<h2>Prospective financial information</h2>
<p>A <strong>forecast</strong> is management's best estimate of expected results; a <strong>projection</strong> is based on hypothetical assumptions ("what if we open three stores"). A practitioner may examine or apply agreed-upon procedures to either, but cannot <em>review</em> prospective information. A projection's use is limited to the parties negotiating directly with the entity.</p>

<div class="callout callout-tip"><p><strong>Exam trap.</strong> Match the wording to the engagement: "in our opinion" means examination; "we are not aware of any material modifications" means review; "we found no exceptions" means agreed-upon procedures. SOC reports are examinations; see <a href="/blog/soc-1-vs-soc-2-reports">SOC 1 vs SOC 2</a> and <a href="/blog/soc-type-1-vs-type-2-reports">Type I vs Type II</a>.</p></div>

<p>Study it with SOC engagements on the <a href="/cpa/aud/attestation-and-soc-engagements">AUD attestation and SOC page</a>, and compare the nonattest services in <a href="/blog/compilation-review-preparation-engagements-ssars">preparation, compilation and review engagements</a>.</p>

${sources([
  ["AICPA & CIMA — Attestation standards currently effective (SSAEs)", AICPA_SSAE],
  ["AICPA & CIMA — AUD CPA Exam Blueprint", "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam"],
  ["AICPA & CIMA — 2017 Trust Services Criteria (with revised points of focus, 2022)", "https://www.aicpa-cima.com/resources/download/2017-trust-services-criteria-with-revised-points-of-focus-2022"],
])}
`,
  },
  {
    slug: "secured-transactions-ucc-article-9",
    title: "Secured Transactions (UCC Article 9): Attachment, Perfection and Priority for CPA REG",
    category: "Tax",
    excerpt:
      "How a lender's security interest is created and protected under Article 9 of the Uniform Commercial Code: attachment, the five ways to perfect, purchase-money security interests and who wins a priority contest.",
    crux: [
      "Attachment: Value given, debtor has rights in the collateral, and an authenticated security agreement (or the creditor has possession or control).",
      "Perfection: Usually by filing a financing statement; also possession, control, or automatically for a purchase-money interest in consumer goods.",
      "Priority: Between perfected creditors, first to file or perfect wins; perfected beats unperfected; unperfected creditors rank by attachment.",
      "PMSI super-priority: For inventory, perfect before the debtor takes possession and notify earlier secured parties; for other goods, perfect within 20 days.",
      "Buyers: A buyer in the ordinary course of business takes free of a security interest the seller created, even if perfected.",
    ],
    content: `
<p>When a business borrows against its equipment, inventory or receivables, the lender takes a <strong>security interest</strong>: a right to the collateral if the debtor does not pay. Article 9 of the Uniform Commercial Code (UCC), which every US state has adopted, governs these secured transactions. REG business law tests the rules, often as priority puzzles.</p>

<h2>Key terms</h2>
<ul>
<li><strong>Secured party:</strong> the lender or seller with the security interest.</li>
<li><strong>Debtor:</strong> the person whose property is the collateral.</li>
<li><strong>Collateral types:</strong> consumer goods, equipment, inventory, farm products, and intangibles such as accounts receivable.</li>
<li><strong>Purchase-money security interest (PMSI):</strong> a security interest taken by a seller (or a lender) that enables the debtor to buy the collateral.</li>
</ul>

<h2>Step 1: attachment (enforceable against the debtor)</h2>
<p>A security interest attaches when all three are met, in any order:</p>
<ol>
<li>The secured party gives <strong>value</strong> (for example, makes the loan).</li>
<li>The debtor has <strong>rights in the collateral</strong>.</li>
<li>There is a security agreement <strong>authenticated</strong> (signed) by the debtor that describes the collateral, <em>or</em> the secured party has possession or control of it.</li>
</ol>

<h2>Step 2: perfection (enforceable against third parties)</h2>
<table>
<thead><tr><th>Method</th><th>Typical use</th></tr></thead>
<tbody>
<tr><td>Filing a financing statement (UCC-1), usually with the state where the debtor is located</td><td>Most collateral: equipment, inventory, accounts. Effective for five years, renewable by a continuation statement in the last six months.</td></tr>
<tr><td>Possession</td><td>Goods, instruments, negotiable documents (a pawnbroker holding jewelry)</td></tr>
<tr><td>Control</td><td>Deposit accounts, investment property, electronic chattel paper</td></tr>
<tr><td>Automatic (attachment alone)</td><td>A PMSI in consumer goods (except vehicles subject to certificate-of-title laws)</td></tr>
<tr><td>Certificate of title</td><td>Motor vehicles, by notation on the title</td></tr>
</tbody>
</table>
<p>A financing statement may be filed before the security interest attaches; perfection happens when both have occurred.</p>

<h2>Step 3: priority</h2>
<ul>
<li>Perfected beats unperfected.</li>
<li>Between two perfected interests: the <strong>first to file or perfect</strong> wins, whichever came first for each.</li>
<li>Between two unperfected interests: the first to <strong>attach</strong> wins.</li>
<li>A <strong>PMSI</strong> can beat an earlier filed interest: in <strong>inventory</strong>, if it is perfected before the debtor receives the goods and the PMSI holder notifies earlier secured parties; in <strong>other goods</strong> (such as equipment), if it is perfected within <strong>20 days</strong> after the debtor receives them.</li>
<li>A <strong>buyer in the ordinary course of business</strong> (a customer buying from a dealer's inventory) takes free of a security interest created by the seller, even a perfected one.</li>
<li>For consumer goods with an automatically perfected PMSI, a consumer who buys from another consumer for personal use, without knowledge, takes free unless the secured party filed.</li>
<li>A bankruptcy trustee can generally set aside an <strong>unperfected</strong> security interest.</li>
</ul>

<div class="callout callout-example"><p><strong>Priority puzzle.</strong> Bank A lends to a shop on 1 March, takes a security interest in "all equipment, now owned or later acquired" and files on 1 March. On 10 April the shop buys an oven on credit from Seller B, which takes a PMSI and files on 25 April. The shop defaults. Seller B wins on the oven: a PMSI in equipment perfected within 20 days of delivery (10 to 25 April is 15 days) beats Bank A's earlier filing. Bank A keeps priority on all other equipment.</p></div>

<h2>Default</h2>
<p>After default the secured party may repossess the collateral without a breach of the peace and sell it in a commercially reasonable way, with notice to the debtor. Proceeds pay expenses, then the secured debt, then junior secured parties; any surplus goes to the debtor, and the debtor remains liable for a deficiency. The debtor can redeem the collateral before it is sold by paying the whole debt and expenses.</p>

<p>Study it with other debtor-creditor rules on the <a href="/cpa/reg/debtor-creditor-and-bankruptcy">REG debtor-creditor and bankruptcy page</a> and in <a href="/blog/bankruptcy-chapter-7-vs-11-vs-13">bankruptcy chapters 7, 11 and 13</a>.</p>

${sources([
  ["Uniform Law Commission — Uniform Commercial Code", "https://www.uniformlaws.org/acts/ucc"],
  ["AICPA & CIMA — REG CPA Exam Blueprint", "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam"],
])}
`,
  },
  {
    slug: "bankruptcy-chapter-7-vs-11-vs-13",
    title: "Bankruptcy Chapter 7 vs 11 vs 13: The Rules Tested in CPA REG",
    category: "Tax",
    excerpt:
      "Liquidation, reorganization and individual repayment plans under the US Bankruptcy Code: who can file, the automatic stay, preferences and fraudulent transfers, the order of priority, and which debts are not discharged.",
    crux: [
      "Chapter 7: Liquidation by a trustee; most individuals and businesses can file; consumers face a means test.",
      "Chapter 11: Reorganization, usually with the debtor in possession running the business under a confirmed plan.",
      "Chapter 13: Individuals with regular income repay over three to five years and keep their property.",
      "Automatic stay: Filing immediately stops most collection actions.",
      "Trustee's powers: Avoid preferences (90 days, one year for insiders) and fraudulent transfers (two years).",
    ],
    content: `
<p>Bankruptcy in the US is federal law, in Title 11 of the US Code, and cases are heard in federal bankruptcy courts. Its chapters offer different paths: sell everything and start fresh, or keep going under a court-approved plan. REG tests the main rules; auditors meet them in going-concern work too.</p>

<h2>The three chapters compared</h2>
<table>
<thead><tr><th></th><th>Chapter 7</th><th>Chapter 11</th><th>Chapter 13</th></tr></thead>
<tbody>
<tr><td>Purpose</td><td>Liquidation</td><td>Reorganization</td><td>Adjustment of an individual's debts</td></tr>
<tr><td>Who</td><td>Individuals, partnerships, corporations (not banks, insurers or railroads)</td><td>Businesses and individuals; small businesses may use Subchapter V</td><td>Individuals with regular income, within debt limits</td></tr>
<tr><td>Who manages assets</td><td>A trustee collects and sells nonexempt assets</td><td>Usually the debtor in possession</td><td>The debtor keeps property; a trustee distributes plan payments</td></tr>
<tr><td>Outcome</td><td>Discharge of most remaining debts (individuals)</td><td>Confirmed plan binds creditors</td><td>Discharge after completing a 3–5 year plan</td></tr>
<tr><td>Involuntary filing possible?</td><td>Yes</td><td>Yes</td><td>No</td></tr>
</tbody>
</table>

<h2>Voluntary and involuntary petitions</h2>
<p>A debtor files a voluntary petition and need not be insolvent. Creditors can file an involuntary petition under Chapter 7 or 11: three or more creditors are needed if the debtor has 12 or more creditors, or one is enough if there are fewer than 12, and the petitioners' unsecured claims must exceed a dollar threshold that is adjusted every three years. The court grants relief if the debtor is generally not paying debts as they come due, or a custodian took over most of the debtor's property within 120 days.</p>

<h2>The automatic stay</h2>
<p>Filing a petition automatically stops most collection activity: lawsuits, foreclosures, repossessions, wage garnishments and collection calls. Creditors may ask the court for relief from the stay, for example when collateral is losing value.</p>

<h2>What the trustee can undo</h2>
<ul>
<li><strong>Preferences:</strong> a transfer of the debtor's property to a creditor, for an existing debt, made while the debtor was insolvent, within <strong>90 days</strong> before filing (<strong>one year</strong> for insiders such as relatives, officers and directors), that lets the creditor get more than it would in a Chapter 7. Insolvency is presumed during the 90 days. Exceptions include contemporaneous exchanges for new value, payments in the ordinary course of business, and certain purchase-money security interests perfected promptly.</li>
<li><strong>Fraudulent transfers:</strong> transfers within <strong>two years</strong> before filing made with intent to hinder, delay or defraud creditors, or for less than reasonably equivalent value while insolvent.</li>
<li><strong>Unperfected security interests</strong> (see <a href="/blog/secured-transactions-ucc-article-9">UCC Article 9</a>).</li>
</ul>

<h2>Order of payment</h2>
<ol>
<li><strong>Secured creditors</strong> from their collateral (any shortfall becomes an unsecured claim).</li>
<li><strong>Priority unsecured claims</strong>, in the statutory order, beginning with domestic support obligations, then administrative expenses of the case, then (among others) employee wages and benefits earned shortly before filing up to a cap, and certain taxes.</li>
<li><strong>General unsecured creditors</strong>, pro rata.</li>
<li>Any remainder to the debtor (or, for a corporation, equity holders).</li>
</ol>

<h2>Debts that are not discharged</h2>
<p>An individual's discharge does not wipe out, among others: domestic support obligations (alimony, child support), most recent taxes, student loans unless repaying would cause undue hardship, debts from fraud or willful and malicious injury, debts for death or injury from drunk driving, fines and penalties owed to a government, and debts the debtor left off the schedules. Discharge can be denied entirely for misconduct such as concealing assets or false oaths.</p>

<div class="callout callout-example"><p><strong>Example.</strong> On 1 May a struggling company pays $40,000 on an old invoice to its supplier and $15,000 to the CEO's brother for a loan made two years ago. It files under Chapter 7 on 15 July. The supplier payment is within 90 days and on an existing debt, so the trustee can recover it unless it was in the ordinary course. The payment to the brother, an insider, can be recovered as a preference because it is within one year.</p></div>

<p>Study it with secured transactions on the <a href="/cpa/reg/debtor-creditor-and-bankruptcy">REG debtor-creditor and bankruptcy page</a>.</p>

${sources([
  ["United States Courts — Bankruptcy Basics (Chapters 7, 11 and 13)", "https://www.uscourts.gov/court-programs/bankruptcy/bankruptcy-basics"],
  ["United States Code — Title 11, Bankruptcy", "https://uscode.house.gov/browse/prelim@title11&edition=prelim"],
  ["AICPA & CIMA — REG CPA Exam Blueprint", "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam"],
])}
`,
  },
  {
    slug: "state-and-local-tax-nexus-wayfair",
    title: "State and Local Tax Nexus After Wayfair: Sales Tax, P.L. 86-272 and Apportionment",
    category: "Tax",
    excerpt:
      "When a business must collect sales tax or pay income tax in a US state: physical and economic nexus after South Dakota v. Wayfair, the P.L. 86-272 protection, and how multistate income is apportioned. Written for CPA TCP.",
    crux: [
      "Nexus: The connection a state needs before it can tax a business.",
      "Wayfair (2018): The Supreme Court dropped the physical-presence rule for sales tax; South Dakota's threshold was $100,000 of sales or 200 transactions.",
      "P.L. 86-272: Protects a seller from state net income tax if its only in-state activity is soliciting orders for tangible goods that are approved and shipped from outside the state.",
      "Limits: It does not cover services, intangibles or gross receipts taxes, or sales tax.",
      "Apportionment: Income is split among states by a formula; most states now weight or use only the sales factor.",
    ],
    content: `
<p>A US company that sells into all fifty states can owe tax in many of them. Before a state can tax a business, there must be <strong>nexus</strong>: a sufficient connection between the state and the business. The Tax Compliance and Planning (TCP) section tests nexus and apportionment in its multijurisdictional area; this matters to Indian teams supporting US e-commerce and software clients too.</p>

<h2>Sales tax nexus: South Dakota v. Wayfair</h2>
<p>For decades, the Supreme Court's 1992 decision in <em>Quill</em> meant a state could make a seller collect sales tax only if the seller had a <strong>physical presence</strong> there. In <em>South Dakota v. Wayfair, Inc.</em> (2018), the Court overruled that rule. South Dakota's law required sellers to collect if they delivered more than <strong>$100,000</strong> of goods or services into the state, or made <strong>200 or more separate transactions</strong>, in a year, and the Court upheld it.</p>
<p>Since then, states that impose a sales tax have adopted <strong>economic nexus</strong> thresholds, and most also make <strong>marketplace facilitators</strong> (platforms that process sales for third-party sellers) collect the tax. Thresholds differ by state and some have been changed, so always check the state's own rules.</p>

<h2>Income tax nexus and P.L. 86-272</h2>
<p>A federal law from 1959, Public Law 86-272 (15 U.S.C. 381), stops a state from imposing a <strong>net income tax</strong> on a business whose only activity in the state is:</p>
<ul>
<li><strong>Soliciting orders</strong> for sales of <strong>tangible personal property</strong>,</li>
<li>Where the orders are sent outside the state for approval, and</li>
<li>Filled by shipment or delivery from a point outside the state.</li>
</ul>
<p>The protection is narrow. It does <strong>not</strong> cover:</p>
<ul>
<li>Sales of services or intangibles (software as a service, consulting, licenses).</li>
<li>Activities beyond solicitation, such as repairs, installation, collecting payments or approving orders in the state.</li>
<li>Gross receipts taxes, franchise taxes measured by net worth, or sales and use taxes.</li>
</ul>

<h2>Apportionment</h2>
<p>A business taxable in several states divides its income among them using a formula. The traditional formula averaged three factors (property, payroll and sales); most states now double-weight sales or use a <strong>single sales factor</strong>. For services and intangibles, many states source sales to where the customer receives the benefit (market-based sourcing) rather than where the work is done.</p>

<div class="callout callout-example"><p><strong>Single sales factor example.</strong> A company has $10 million of taxable income; 30% of its sales are to customers in State X, which uses a single sales factor and a 6% rate. State X taxes $10 million × 30% = $3 million, so the tax is $180,000. Under an equally weighted three-factor formula with 20% of property and 10% of payroll in State X, the factor would be (20% + 10% + 30%) ÷ 3 = 20%, and the tax $120,000.</p></div>
<p>Two related rules: a <strong>throwback rule</strong> adds sales shipped to a state where the seller is not taxable back into the origin state's sales factor, and <strong>combined reporting</strong> treats a unitary group of related companies as one for apportionment.</p>

<h2>Other state taxes TCP mentions</h2>
<ul>
<li><strong>Use tax:</strong> owed by the buyer when sales tax was not collected on a taxable purchase.</li>
<li><strong>Pass-through entities:</strong> many states let partnerships and S corporations elect to pay entity-level tax, which can help owners with the federal limit on deducting state and local taxes.</li>
<li><strong>Residency:</strong> individuals are taxed on all income by their state of residence and on source income by other states, usually with a credit for taxes paid to other states.</li>
</ul>

<p>Study the topic on the <a href="/cpa/tcp/multi-jurisdictional-and-international-basics">TCP multijurisdictional page</a> and see <a href="/blog/tcp-exam-complete-guide">the TCP exam guide</a>.</p>

${sources([
  ["Supreme Court of the United States — South Dakota v. Wayfair, Inc., 585 U.S. (2018), opinion", "https://www.supremecourt.gov/opinions/17pdf/17-494_j4el.pdf"],
  ["United States Code — 15 U.S.C. 381 (Public Law 86-272)", "https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title15-section381&num=0&edition=prelim"],
  ["AICPA & CIMA — TCP CPA Exam Blueprint", "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam"],
])}
`,
  },
  {
    slug: "estate-and-gift-tax-2026-2027",
    title: "Estate and Gift Tax for 2026 and 2027: Exclusions, Portability and Basis Rules",
    category: "Tax",
    excerpt:
      "The 2026 and 2027 annual gift exclusion and estate exemption from the IRS, how the unified credit, marital deduction, gift splitting and portability work, and the basis rules for inherited and gifted property.",
    crux: [
      "Annual exclusion: $19,000 per recipient in 2026, rising to $20,000 in 2027.",
      "Basic exclusion amount: $15,000,000 for 2026 and $15,480,000 for 2027, shared by lifetime gifts and the estate.",
      "Top rate: 40% on transfers above the exclusion.",
      "Spouses: Unlimited marital deduction for a US-citizen spouse; gift splitting and portability let a couple use both exclusions.",
      "Basis: Inherited property gets a step-up to fair value at death; gifted property generally keeps the donor's basis.",
    ],
    content: `
<p>The US taxes large transfers of wealth, whether made during life (gift tax) or at death (estate tax), under one unified system. Few families pay it because the exclusion is high, but the rules are tested in REG and planned around in TCP. The 2025 tax law set the basic exclusion at $15 million from 2026, indexed for inflation.</p>

<h2>The figures</h2>
<table>
<thead><tr><th>Item</th><th>2026</th><th>2027</th></tr></thead>
<tbody>
<tr><td>Annual gift tax exclusion (per donor, per recipient)</td><td>$19,000</td><td>$20,000</td></tr>
<tr><td>Basic exclusion amount (estate and lifetime gifts)</td><td>$15,000,000</td><td>$15,480,000</td></tr>
<tr><td>Annual exclusion for gifts to a non-citizen spouse</td><td>$194,000</td><td>$201,000</td></tr>
<tr><td>Top estate and gift tax rate</td><td>40%</td><td>40%</td></tr>
</tbody>
</table>
<p>2027 figures are from Revenue Procedure 2026-35 (IRS news release IR-2026-133).</p>

<h2>Gift tax: what counts and what is excluded</h2>
<ul>
<li>A gift is a transfer for less than full value. Each year, gifts up to the <strong>annual exclusion</strong> per recipient are ignored; only present-interest gifts qualify (a gift in trust that the beneficiary cannot use now generally does not).</li>
<li><strong>Unlimited exclusions:</strong> tuition paid directly to a school and medical expenses paid directly to the provider, for anyone.</li>
<li><strong>Unlimited deductions:</strong> gifts to a US-citizen spouse (marital deduction) and to charities.</li>
<li><strong>Gift splitting:</strong> a married couple can elect to treat a gift by one spouse as made half by each, doubling the annual exclusion to $38,000 per recipient in 2026.</li>
<li>Taxable gifts above the annual exclusion first use up the donor's basic exclusion; tax is paid only once lifetime taxable gifts exceed it. A gift tax return (Form 709) is due by 15 April of the following year when a gift exceeds the annual exclusion or gift splitting is elected.</li>
</ul>

<h2>Estate tax: the calculation</h2>
<ol>
<li>Gross estate: everything the decedent owned or controlled at death, at fair value, including life insurance the decedent owned and half of property held jointly with a spouse.</li>
<li>Less deductions: debts, funeral and administration expenses, the marital deduction and the charitable deduction, giving the taxable estate.</li>
<li>Add adjusted taxable gifts made after 1976, compute tentative tax, subtract gift taxes paid and the <strong>unified credit</strong> (the tax on the basic exclusion amount).</li>
</ol>
<p>The estate tax return (Form 706) is due nine months after death, with a six-month extension available.</p>

<h2>Portability</h2>
<p>When the first spouse dies, the executor can elect on a timely filed Form 706 to pass the unused exclusion (the deceased spousal unused exclusion, or DSUE) to the surviving spouse. A couple can therefore shelter roughly twice the basic exclusion even if the first spouse leaves everything to the survivor.</p>

<h2>Basis: inherited vs gifted property</h2>
<table>
<thead><tr><th></th><th>Inherited</th><th>Gifted</th></tr></thead>
<tbody>
<tr><td>Basis</td><td>Fair value at date of death (or alternate valuation date six months later, if elected)</td><td>Donor's adjusted basis (carryover)</td></tr>
<tr><td>Special rule</td><td>Holding period is always long-term</td><td>If fair value at the gift date is below the donor's basis, use that lower value to measure a loss; between the two, no gain or loss</td></tr>
</tbody>
</table>

<div class="callout callout-example"><p><strong>Example.</strong> A parent bought shares for $10,000. If the parent gives them to a child when they are worth $50,000, the child's basis is $10,000; a sale at $55,000 gives a $45,000 gain. If instead the child inherits them when they are worth $50,000, the basis is $50,000 and the same sale gives a $5,000 gain. This is why advisers often hold appreciated assets until death.</p></div>

<p>Study it on the <a href="/cpa/reg/trusts-estates-and-gift-tax-basics">REG trusts, estates and gift tax page</a> and the <a href="/cpa/tcp/estate-and-gift-tax-planning">TCP estate and gift planning page</a>.</p>

${sources([
  ["IRS — IR-2026-133, tax inflation adjustments for tax year 2027", "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts"],
  ["IRS — Estate tax", "https://www.irs.gov/businesses/small-businesses-self-employed/estate-tax"],
  ["IRS — Gift tax", "https://www.irs.gov/businesses/small-businesses-self-employed/gift-tax"],
])}
`,
  },
  {
    slug: "privacy-regulations-hipaa-gdpr-ccpa-isc",
    title: "Privacy Laws for CPA ISC: HIPAA, GDPR, CCPA and India's DPDP Act Compared",
    category: "Information Systems",
    excerpt:
      "The privacy laws and frameworks the ISC exam expects you to recognize: who each applies to, the rights it gives people, breach-notification deadlines and penalties, plus the AICPA Privacy Management Framework.",
    crux: [
      "HIPAA: US health data held by covered entities and their business associates; breach notice to individuals within 60 days.",
      "GDPR: Personal data of people in the EU, wherever the company is; breach notice to the authority within 72 hours; fines up to €20 million or 4% of global turnover.",
      "CCPA (as amended by CPRA): California residents' rights to know, delete, correct and opt out of the sale or sharing of their data.",
      "India's DPDP Act, 2023: Consent-based processing of digital personal data, with duties for 'data fiduciaries'.",
      "Frameworks are not laws: The AICPA Privacy Management Framework and NIST Privacy Framework help organizations design programs; PCI DSS is a card-industry standard enforced by contract.",
    ],
    content: `
<p>The Information Systems and Controls (ISC) section tests whether you can recognize the main privacy laws and frameworks and the controls they require. You will not be asked to quote statutes, but you should know who each law covers, what rights it gives people, and what happens after a breach. This guide also covers India's law, because many Indian service teams handle data under several of these at once.</p>

<h2>The laws compared</h2>
<table>
<thead><tr><th></th><th>HIPAA (US)</th><th>GDPR (EU)</th><th>CCPA / CPRA (California)</th><th>DPDP Act (India)</th></tr></thead>
<tbody>
<tr><td>Covers</td><td>Protected health information held by covered entities (health plans, clearinghouses, most providers) and their business associates</td><td>Personal data of people in the EU, including by companies outside the EU that offer them goods or services or monitor them</td><td>Personal information of California residents, held by for-profit businesses above set thresholds</td><td>Digital personal data processed in India, and outside India when offering goods or services to people in India</td></tr>
<tr><td>Key rights</td><td>Access to and amendment of health records; an accounting of disclosures</td><td>Access, rectification, erasure, restriction, portability, objection</td><td>Know, delete, correct, opt out of sale or sharing, limit use of sensitive data</td><td>Access, correction, erasure, grievance redress, nominating another person</td></tr>
<tr><td>Breach notice</td><td>Individuals without unreasonable delay, no later than 60 days; HHS; media if 500+ residents of a state</td><td>Supervisory authority within 72 hours where feasible; individuals if high risk</td><td>Covered by California's breach-notification law; private right of action for some breaches</td><td>The Data Protection Board and affected individuals</td></tr>
<tr><td>Penalties</td><td>Civil penalties in tiers by culpability; criminal penalties for knowing misuse</td><td>Up to €20 million or 4% of worldwide annual turnover, whichever is higher</td><td>Administrative fines per violation, enforced by the California Privacy Protection Agency and the Attorney General</td><td>Monetary penalties imposed by the Data Protection Board</td></tr>
</tbody>
</table>

<h2>HIPAA in a little more detail</h2>
<p>The Health Insurance Portability and Accountability Act has three rules ISC candidates should name: the <strong>Privacy Rule</strong> (when health information may be used and disclosed), the <strong>Security Rule</strong> (administrative, physical and technical safeguards for electronic health information) and the <strong>Breach Notification Rule</strong>. A covered entity must have a business associate agreement with any vendor that handles protected health information for it, including an outsourced billing or coding firm in India.</p>

<h2>GDPR principles</h2>
<p>The EU General Data Protection Regulation sets principles every control should map to: lawfulness, fairness and transparency; purpose limitation; data minimization; accuracy; storage limitation; integrity and confidentiality; and accountability. Processing needs one of six lawful bases (such as consent, contract, legal obligation or legitimate interests). Some organizations must appoint a data protection officer, and transfers of personal data out of the EU need an approved mechanism.</p>

<h2>India's Digital Personal Data Protection Act, 2023</h2>
<p>India's law uses its own vocabulary: the person is the <strong>data principal</strong> and the organization deciding why and how data is processed is the <strong>data fiduciary</strong>. Processing generally needs the data principal's consent, given for a specified purpose, or a "legitimate use" listed in the Act. Fiduciaries must keep data accurate and secure, report breaches, and erase data when the purpose is served. The Ministry of Electronics and Information Technology administers it, and a Data Protection Board adjudicates breaches.</p>

<h2>Frameworks vs laws</h2>
<ul>
<li><strong>AICPA Privacy Management Framework (PMF):</strong> replaced the Generally Accepted Privacy Principles; used to design and assess privacy programs, and alongside the privacy criteria in SOC 2 reports.</li>
<li><strong>NIST Privacy Framework:</strong> a voluntary US framework built like the NIST Cybersecurity Framework.</li>
<li><strong>PCI DSS:</strong> the Payment Card Industry Data Security Standard. Not a law; card brands enforce it through contracts with merchants and processors.</li>
</ul>

<div class="callout callout-tip"><p><strong>Exam pattern.</strong> Questions usually describe a situation ("a US clinic sends records to an Indian coding vendor") and ask which law applies, what agreement is needed (a business associate agreement) or which control addresses a principle (data minimization: collect only what is needed). Know which items are laws and which are frameworks.</p></div>

<p>Study the topic on the <a href="/cpa/isc/privacy-frameworks">ISC privacy page</a> and see <a href="/blog/information-security-confidentiality-integrity-availability">confidentiality, integrity and availability</a>.</p>

${sources([
  ["US Department of Health and Human Services — HIPAA for professionals", "https://www.hhs.gov/hipaa/for-professionals/index.html"],
  ["EUR-Lex — Regulation (EU) 2016/679 (General Data Protection Regulation)", "https://eur-lex.europa.eu/eli/reg/2016/679/oj"],
  ["State of California Department of Justice — California Consumer Privacy Act", "https://oag.ca.gov/privacy/ccpa"],
  ["Ministry of Electronics and Information Technology, Government of India — Digital Personal Data Protection Act, 2023", "https://www.meity.gov.in/data-protection-framework"],
  ["AICPA & CIMA — ISC CPA Exam Blueprint", "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam"],
])}
`,
  },
];
