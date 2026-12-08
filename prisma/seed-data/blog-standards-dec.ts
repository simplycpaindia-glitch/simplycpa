import type { BlogSeed } from "./blog";
import { sources } from "./blog-keywords";

/**
 * December 2026 standards pack: the FASB updates of 2025 and 2026, the disclosure
 * standards now taking effect, and the GASB Statements behind them. Facts about each ASU
 * come from FASB's own pages (list of updates, effective-dates table, news releases), read
 * on 6 December 2026. The tracker at /fasb-asu-updates holds the same data; keep the two in
 * step when FASB issues a new update.
 */

const FASB_LIST = "https://www.fasb.org/standards/accounting-standard-updates";
const FASB_EFFECTIVE = "https://www.fasb.org/standards/accounting-standard-updated-effective-date";
const FASB_NEWS = "https://www.fasb.org/news-and-meetings/in-the-news";
const AICPA_TESTED = "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam";
const asu = (id: string) => `https://www.fasb.org/Page/Document?pdf=ASU%20${id}.pdf`;

export const standardsPostsDec: BlogSeed[] = [
  {
    slug: "fasb-asu-2025-2026-cpa-candidates-guide",
    title: "FASB ASUs of 2025 and 2026: Which New Standards Matter for the CPA Exam",
    category: "Exam Updates",
    excerpt:
      "FASB issued 15 Accounting Standards Updates in 2025 and 2026. Here is which ones touch FAR and BAR, when each takes effect, and how to decide what to study now.",
    crux: [
      "The count: 12 ASUs in 2025 (2025-01 to 2025-12) and 3 so far in 2026 (2026-01 to 2026-03).",
      "In effect now: Only ASU 2025-05 (a credit-loss shortcut for receivables) and the SEC housekeeping update 2025-02 already apply to 2026 statements.",
      "2027 is the big year: Nine updates first apply to calendar-year public companies' 2027 statements, led by expense disaggregation and hedge accounting.",
      "Study rule: Learn the rule that is tested today, then the headline of the change. The AICPA's new-pronouncements policy decides when a new rule is testable.",
      "Biggest for FAR: Internal-use software (2025-06), credit losses (2025-05 and 2025-08) and expense disaggregation (2024-03).",
    ],
    content: `
<p>An Accounting Standards Update (ASU) is how the Financial Accounting Standards Board (FASB) changes US GAAP. Each one amends the FASB Accounting Standards Codification and says when the change takes effect. Between January 2025 and early December 2026, FASB issued fifteen. This guide sorts them by what a CPA candidate needs to do about each. For the full detail, open the <a href="/fasb-asu-updates">FASB ASU tracker</a>.</p>

<h2>First, how new standards reach the exam</h2>
<p>A new ASU does not appear on the exam the day it is issued. The AICPA applies a published <em>CPA Exam Policy on New Pronouncements</em>, linked from its "what is tested" page, to decide when a pronouncement becomes eligible for testing. Until then, the old rule is what you are tested on. Two practical rules follow:</p>
<ul>
<li>Study the <strong>current</strong> rule first. If an update is not yet effective, know its headline so a question about it does not surprise you.</li>
<li>Check your review course's cut-off date. Courses update their material when a standard becomes testable, and our study pages note "coming changes" the same way.</li>
</ul>

<h2>The 2025–2026 updates at a glance</h2>
<table>
<thead><tr><th>ASU</th><th>Subject</th><th>First calendar year (public companies)</th><th>Section</th></tr></thead>
<tbody>
<tr><td>2026-03</td><td>Fair value of restricted equity securities held by investment companies</td><td>2028</td><td>FAR, BAR</td></tr>
<tr><td>2026-02</td><td>Environmental credits and credit obligations (new Topic 818)</td><td>2028 (others 2029)</td><td>FAR, BAR</td></tr>
<tr><td>2026-01</td><td>Paid-in-kind dividends on equity-classified preferred stock</td><td>2027</td><td>FAR</td></tr>
<tr><td>2025-12</td><td>Codification improvements (33 issues)</td><td>2027</td><td>FAR</td></tr>
<tr><td>2025-11</td><td>Interim reporting improvements</td><td>2028 (others 2029)</td><td>FAR</td></tr>
<tr><td>2025-10</td><td>Government grants received by businesses (new Topic 832 guidance)</td><td>2029 (others 2030)</td><td>FAR, BAR</td></tr>
<tr><td>2025-09</td><td>Hedge accounting improvements</td><td>2027 (others 2028)</td><td>BAR</td></tr>
<tr><td>2025-08</td><td>Credit losses on purchased loans</td><td>2027</td><td>FAR</td></tr>
<tr><td>2025-07</td><td>Derivatives scope; shares received from customers</td><td>2027</td><td>BAR, FAR</td></tr>
<tr><td>2025-06</td><td>Internal-use software</td><td>2028</td><td>FAR</td></tr>
<tr><td>2025-05</td><td>Credit losses on current receivables and contract assets</td><td>2026</td><td>FAR</td></tr>
<tr><td>2025-04</td><td>Share-based consideration payable to a customer</td><td>2027</td><td>FAR, BAR</td></tr>
<tr><td>2025-03</td><td>Accounting acquirer when a variable interest entity is acquired</td><td>2027</td><td>FAR, BAR</td></tr>
<tr><td>2025-02</td><td>Removal of SEC Staff Accounting Bulletin 121 text</td><td>Immediate</td><td>FAR</td></tr>
<tr><td>2025-01</td><td>Effective date of expense disaggregation (ASU 2024-03)</td><td>2027</td><td>FAR</td></tr>
</tbody>
</table>
<p>"First calendar year" means the year ending 31 December for a public business entity, the term FASB uses for SEC filers and other companies with traded securities. Private companies and not-for-profits often get an extra year.</p>

<h2>What to do about each, by section</h2>
<h3>FAR: learn now</h3>
<ul>
<li><strong>Credit losses.</strong> The current expected credit loss model is tested today, and ASU 2025-05's shortcut for current receivables is already effective. See <a href="/blog/cecl-credit-losses-asc-326-explained">CECL explained</a>.</li>
<li><strong>Disclosure standards now arriving:</strong> segment reporting (ASU 2023-07), income tax disclosures (ASU 2023-09) and expense disaggregation (ASU 2024-03). See <a href="/blog/segment-reporting-asu-2023-07">segment reporting</a> and <a href="/blog/expense-disaggregation-asu-2024-03">expense disaggregation</a>.</li>
<li><strong>Crypto assets</strong> at fair value under ASU 2023-08. See <a href="/blog/crypto-assets-asu-2023-08">crypto assets explained</a>.</li>
</ul>
<h3>FAR: know the headline</h3>
<ul>
<li><strong>Internal-use software</strong> (2025-06): project stages disappear from 2028. See <a href="/blog/internal-use-software-asu-2025-06">the new capitalization rule</a>.</li>
<li><strong>Interim reporting</strong> (2025-11): a single list of required interim disclosures. See <a href="/blog/interim-reporting-asc-270-asu-2025-11">interim reporting explained</a>.</li>
<li><strong>Government grants</strong> (2025-10): the first US GAAP grant standard, not effective until 2029. See <a href="/blog/government-grants-asu-2025-10-vs-ind-as-20">grants under US GAAP vs Ind AS 20</a>.</li>
</ul>
<h3>BAR</h3>
<ul>
<li><strong>Hedge accounting</strong> (2025-09) widens what qualifies but keeps the three hedge types. See <a href="/blog/derivatives-hedge-accounting-us-gaap">derivatives and hedge accounting</a>.</li>
<li><strong>Variable interest entities</strong> (2025-03). See <a href="/blog/variable-interest-entities-vie-explained">VIEs explained</a>.</li>
<li><strong>Environmental credits</strong> (2026-02), a new Topic. See <a href="/blog/environmental-credits-asu-2026-02">environmental credits explained</a>.</li>
</ul>

<div class="callout callout-tip"><p><strong>Don't forget governments.</strong> The Governmental Accounting Standards Board (GASB) has three Statements taking effect in 2025–2026, including a rewrite of the reporting model. See <a href="/blog/gasb-statements-103-104-105-explained">GASB 103, 104 and 105 explained</a>.</p></div>

<h2>Still on FASB's desk</h2>
<p>FASB published nine proposals in 2026, from equity method investments to commodities held by banks. Proposals are not GAAP and are not tested, but they show where FAR and BAR are heading. The <a href="/fasb-asu-updates#proposals">open proposals tab</a> lists them with links to our Pulse stories.</p>

${sources([
  ["FASB — Accounting Standards Updates Issued", FASB_LIST],
  ["FASB — Accounting Standards Updates: Effective Dates", FASB_EFFECTIVE],
  ["FASB — In the News (news releases for each update)", FASB_NEWS],
  ["AICPA & CIMA — Learn what is tested on the CPA Exam (policy on new pronouncements)", AICPA_TESTED],
])}
`,
  },
  {
    slug: "internal-use-software-asu-2025-06",
    title: "Internal-Use Software Costs After ASU 2025-06: The New Capitalization Rule Explained",
    category: "Concepts Explained",
    excerpt:
      "ASU 2025-06 removes the three project stages from internal-use software accounting. Here is the rule tested today, the new 'probable-to-complete' threshold, and a worked example of each.",
    crux: [
      "Today's rule: Expense the preliminary stage, capitalize the application development stage, expense the post-implementation stage.",
      "The new rule: Capitalize once management has authorized and committed to funding the project and it is probable the software will be completed and used as intended.",
      "Why it changed: Agile and other iterative methods don't move through neat stages, so the old model was hard to apply.",
      "When: Annual periods beginning after 15 December 2027 for all entities, so 2028 for calendar-year companies. Early adoption is allowed from the start of a year.",
      "Unchanged: Training and data conversion are still expensed; software to be sold follows a different Subtopic (985-20).",
    ],
    content: `
<p>Internal-use software is software a company builds or buys for its own operations, not to sell: an enterprise resource planning (ERP) system, a billing platform, a customer app that is not sold separately. Subtopic 350-40 decides which of its costs become an intangible asset. In September 2025 FASB issued Accounting Standards Update (ASU) 2025-06 to rewrite that test.</p>

<h2>The rule tested today: three stages</h2>
<table>
<thead><tr><th>Stage</th><th>Typical activities</th><th>Treatment</th></tr></thead>
<tbody>
<tr><td>Preliminary project</td><td>Evaluating alternatives, choosing a vendor, deciding on technology</td><td>Expense</td></tr>
<tr><td>Application development</td><td>Design, coding, installing hardware, testing</td><td><strong>Capitalize</strong> external direct costs, payroll of employees working directly on the project, and interest</td></tr>
<tr><td>Post-implementation and operation</td><td>Training, maintenance</td><td>Expense</td></tr>
</tbody>
</table>
<p>Capitalization starts when the preliminary stage is complete and management commits to funding a project it believes will be completed. It stops when the software is substantially complete and ready for its intended use. General and administrative costs, overhead, training and most data conversion costs are always expensed. Upgrades that add functionality are capitalized; routine maintenance is not.</p>

<h2>Why FASB changed it</h2>
<p>FASB's news release says companies found it hard to tell the stages apart, "particularly in an iterative development environment (for example, agile)". In agile development, planning, coding and testing repeat in short cycles, so a single project can be in every "stage" at once. The update removes every reference to stages so the guidance is neutral to how the software is developed.</p>

<h2>The new rule: two conditions</h2>
<p>Under ASU 2025-06, an entity capitalizes software costs when <strong>both</strong> of these are met:</p>
<ol>
<li>Management has authorized and committed to funding the software project.</li>
<li>It is probable that the project will be completed and the software will be used to perform the function intended (FASB calls this the "probable-to-complete recognition threshold").</li>
</ol>
<p>In judging the second condition, the entity must consider whether there is <strong>significant uncertainty</strong> in the development activities. When the software involves novel or unproven features, or the performance requirements are still being worked out, the threshold may not be met yet, and costs are expensed until it is.</p>

<div class="callout callout-example"><p><strong>Example.</strong> A retailer approves and funds a new inventory app in January 2028. Its team spends February building prototypes to test whether an untested barcode technology can work at all; in March the approach is proven and development continues to launch in September. Under the new rule, February's costs are likely expensed (significant uncertainty, so completion is not yet probable). Eligible costs from March to September are capitalized. Under the old rule, the answer turned on whether February was "preliminary" or "application development", which is exactly the judgment FASB wanted to remove.</p></div>

<h2>What does not change</h2>
<ul>
<li>Which <em>kinds</em> of cost qualify: external direct costs of materials and services, and payroll costs of employees directly associated with the project.</li>
<li>Training costs are expensed.</li>
<li>Amortization is straight-line over the expected useful life once the software is ready for use, and the asset is tested for impairment like other long-lived assets.</li>
<li>Implementation costs of a cloud computing arrangement that is a service contract still follow the internal-use model and are expensed over the term of the arrangement.</li>
<li><strong>Software to be sold</strong> follows Subtopic 985-20: costs are expensed as research and development until technological feasibility, then capitalized until general release.</li>
</ul>

<h2>Effective date and the exam</h2>
<p>ASU 2025-06 applies to all entities for annual reporting periods beginning after 15 December 2027, and interim periods within them. Early adoption is permitted as of the beginning of an annual period. Until the AICPA treats it as testable, expect FAR questions on the three-stage model; know the new two-condition test as the "coming change". See the <a href="/cpa/far/intangible-assets-and-goodwill">FAR intangibles study page</a> and the <a href="/fasb-asu-updates#asu-2025-06">tracker entry</a>.</p>

${sources([
  ["FASB — ASU 2025-06 (PDF)", asu("2025-06")],
  ["FASB — FASB issues standard that makes targeted improvements to internal-use software guidance (18 September 2025)", `${FASB_NEWS}/fasb-issues-standard-that-makes-targeted-improvements-to-internal-use-software-guidance-423046`],
  ["FASB — Accounting Standards Updates: Effective Dates", FASB_EFFECTIVE],
])}
`,
  },
  {
    slug: "government-grants-asu-2025-10-vs-ind-as-20",
    title: "Government Grants Under US GAAP (ASU 2025-10) vs Ind AS 20 and IAS 20",
    category: "Concepts Explained",
    excerpt:
      "US GAAP had no standard for government grants to businesses until ASU 2025-10. How the new Topic 832 guidance works, how it compares with IAS 20 and India's Ind AS 20, and when it takes effect.",
    crux: [
      "The gap: For more than 50 years US GAAP had no authoritative guidance on grants received by businesses; companies borrowed IAS 20 or other models by analogy.",
      "The fix: ASU 2025-10 adds recognition, measurement, presentation and disclosure guidance for business entities.",
      "Scope: All entities except not-for-profits and employee benefit plans. Income tax credits stay in Topic 740.",
      "Close to IAS 20: Grants related to assets and grants related to income, recognized in earnings systematically as the related costs are recognized.",
      "Timing: Public business entities from annual periods beginning after 15 December 2028; others a year later.",
    ],
    content: `
<p>Governments pay businesses to build factories, hire workers, research new products or stay open in a crisis. In India, production-linked incentive schemes and state capital subsidies are familiar examples; in the US, semiconductor and clean-energy programs. For decades, US GAAP had no standard telling a business how to account for that money. In December 2025, FASB issued Accounting Standards Update (ASU) 2025-10 to fill the gap.</p>

<h2>Why the gap mattered</h2>
<p>FASB's chair said in the release that "during the more than 50 years that the FASB has existed, there has been a lack of authoritative GAAP guidance" on grants received by businesses. Companies chose a model by analogy, most often International Accounting Standard (IAS) 20, sometimes the not-for-profit contribution rules or gain contingency guidance. The same grant could be booked three ways. In 2021 FASB added disclosure-only requirements (ASU 2021-10); ASU 2025-10 now adds the accounting itself.</p>

<h2>What ASU 2025-10 does</h2>
<ul>
<li><strong>Defines</strong> a government grant and sets the scope: business entities, meaning everyone except not-for-profit entities and employee benefit plans.</li>
<li><strong>Recognition:</strong> a grant is recognized when it is probable that the entity will comply with the grant's conditions and that the grant will be received.</li>
<li><strong>Grants related to assets</strong> (for example, money to build a plant) are recognized in earnings over the life of the asset, either by recording deferred income or by reducing the asset's cost so depreciation is lower.</li>
<li><strong>Grants related to income</strong> (for example, money to cover wages) are recognized in earnings on a systematic basis as the related costs are recognized.</li>
<li><strong>Disclosures:</strong> the nature of the grants, the accounting policies used, and significant terms and conditions.</li>
</ul>

<div class="callout callout-example"><p><strong>Example.</strong> A company receives a $1,000,000 grant to build a $5,000,000 plant with a 20-year life, on condition that it operates the plant for ten years, and compliance is probable. <em>Deferred income approach:</em> record the $1,000,000 as a liability and recognize $50,000 a year in earnings, while depreciating the plant at $250,000 a year. <em>Cost-reduction approach:</em> record the plant at $4,000,000 and depreciate $200,000 a year. Net profit impact is the same $200,000 a year; the balance sheet and line items differ.</p></div>

<h2>US GAAP vs IAS 20 vs Ind AS 20</h2>
<table>
<thead><tr><th>Point</th><th>US GAAP (ASU 2025-10)</th><th>IAS 20 / Ind AS 20</th></tr></thead>
<tbody>
<tr><td>Recognition threshold</td><td>Probable that conditions will be met and grant received</td><td>Reasonable assurance of compliance and receipt</td></tr>
<tr><td>Grants related to assets</td><td>Deferred income or deduction from asset cost</td><td>Deferred income or deduction from carrying amount</td></tr>
<tr><td>Grants related to income</td><td>Earnings, systematically, as related costs are recognized</td><td>Profit or loss, systematically, as related costs are recognized</td></tr>
<tr><td>Credit directly to equity</td><td>No</td><td>No (the old Indian AS 12 capital-reserve treatment for promoters' contributions is not carried into Ind AS 20)</td></tr>
<tr><td>Not-for-profits</td><td>Out of scope (Topic 958 applies)</td><td>IAS 20 covers entities generally</td></tr>
</tbody>
</table>
<p>Ind AS 20 is converged with IAS 20, so Indian accountants who already apply it to production-linked incentives or capital subsidies will find the US model familiar. The biggest wording difference is the threshold: "probable" in US GAAP against "reasonable assurance" internationally.</p>

<h2>Effective date and the exam</h2>
<p>For public business entities, annual reporting periods beginning after 15 December 2028; for all other entities, a year later. That is far out, so for now the testable fact is the gap itself: <strong>US GAAP has no grant standard for businesses until ASU 2025-10 takes effect</strong>, while IFRS has IAS 20. It is a natural question in a US GAAP vs IFRS comparison; see <a href="/blog/us-gaap-vs-ifrs-key-differences">US GAAP vs IFRS</a> and <a href="/blog/us-gaap-vs-ind-as-key-differences">US GAAP vs Ind AS</a>.</p>

${sources([
  ["FASB — ASU 2025-10 (PDF)", asu("2025-10")],
  ["FASB — FASB issues new standard to add guidance on accounting for government grants by businesses (4 December 2025)", `${FASB_NEWS}/fasb-issues-new-standard-to-add-guidance-on-accounting-for-government-grants-by-businesses-423400`],
  ["FASB — Accounting Standards Updates: Effective Dates", FASB_EFFECTIVE],
  ["IFRS Foundation — List of IFRS Accounting Standards (IAS 20)", "https://www.ifrs.org/issued-standards/list-of-standards/"],
])}
`,
  },
  {
    slug: "environmental-credits-asu-2026-02",
    title: "Environmental Credits and Obligations (ASU 2026-02): The New Topic 818 Explained",
    category: "Concepts Explained",
    excerpt:
      "Carbon offsets, renewable energy certificates and emission allowances finally get their own US GAAP Topic. What ASU 2026-02 covers, the compliance vs noncompliance split, and when it applies.",
    crux: [
      "What it is: A new Codification Topic (818) for entities that generate, buy or receive environmental credits, or must settle a regulatory obligation with them.",
      "Assets: The ASU defines an environmental credit and when it is recognized as an asset.",
      "Two kinds: Compliance credits (held to settle a regulatory obligation) and noncompliance credits are measured differently after initial recognition.",
      "Liabilities: It defines environmental credit obligations and when and how a liability is recognized.",
      "Timing: Public business entities from annual periods beginning after 15 December 2027; others a year later.",
    ],
    content: `
<p>Companies now trade, earn and surrender credits tied to the environment: emission allowances under cap-and-trade programs, renewable energy certificates, carbon offsets bought to meet voluntary goals. Until 2026, US GAAP had no Topic for any of them, so some companies treated credits as inventory, others as intangible assets, and the liability to surrender them was measured in different ways. In May 2026 FASB issued Accounting Standards Update (ASU) 2026-02, creating Topic 818.</p>

<h2>Who it applies to</h2>
<p>All entities that generate, purchase or receive environmental credits, or that have a regulatory compliance obligation that may be settled with environmental credits. Typical examples:</p>
<ul>
<li>A power producer in a cap-and-trade program that must surrender allowances equal to its emissions.</li>
<li>A fuel refiner that must hold credits under a renewable fuel program.</li>
<li>A solar developer that generates renewable energy certificates and sells them.</li>
<li>A technology company that buys carbon offsets for a voluntary net-zero pledge.</li>
</ul>

<h2>What the update does</h2>
<ol>
<li><strong>Defines environmental credits</strong> and when they are recognized as assets.</li>
<li><strong>Splits credits into compliance and noncompliance credits</strong> for measurement after initial recognition. A compliance credit is one the entity holds to settle a regulatory obligation; credits held for other purposes, such as a voluntary pledge or trading, are noncompliance credits.</li>
<li><strong>Defines environmental credit obligations</strong>, sets when a liability arises under a regulatory program, and how it is measured.</li>
<li><strong>Adds disclosures</strong> on how credits are obtained, used and valued, and on the obligations.</li>
</ol>
<p>FASB stresses what is out of scope: measuring or tracking a company's voluntary net-zero initiatives or its actual greenhouse gas emissions. Topic 818 deals only with amounts in the financial statements.</p>

<div class="callout callout-example"><p><strong>Why it matters in practice.</strong> A utility emits 100,000 tonnes in a year and must surrender one allowance per tonne next spring. It already holds 80,000 allowances and will need to buy 20,000 more. Before Topic 818, one utility might book the liability at the cost of allowances held, another at current market prices for all 100,000. Topic 818 gives a single answer for when the obligation is recognized and how it is measured, so investors can compare the two.</p></div>

<h2>Effective date</h2>
<table>
<thead><tr><th>Entity</th><th>Annual periods beginning after</th><th>Calendar-year start</th></tr></thead>
<tbody>
<tr><td>Public business entities</td><td>15 December 2027</td><td>2028</td></tr>
<tr><td>All other entities</td><td>15 December 2028</td><td>2029</td></tr>
</tbody>
</table>
<p>Early adoption is permitted as of the beginning of an annual reporting period.</p>

<h2>For CPA candidates</h2>
<p>Topic 818 is new and not effective until 2028, so it will reach FAR and BAR study material only once the AICPA treats it as testable. For now, know that it exists, the compliance vs noncompliance distinction, and that it covers both the asset and the obligation side. It also shows up in audit work: auditors of utilities and refiners already test these balances, and the new disclosures will be part of that. Track it on the <a href="/fasb-asu-updates#asu-2026-02">ASU tracker</a>.</p>

${sources([
  ["FASB — ASU 2026-02 (PDF)", asu("2026-02")],
  ["FASB — FASB issues standard that improves financial accounting for and disclosure of environmental credits and environmental credit obligations (19 May 2026)", `${FASB_NEWS}/fasb-issues-standard-that-improves-financial-accounting-for-and-disclosure-of-environmental-credits-and-environmental-credit-obligations-424442`],
  ["FASB — Accounting Standards Updates: Effective Dates", FASB_EFFECTIVE],
])}
`,
  },
  {
    slug: "cecl-credit-losses-asc-326-explained",
    title: "CECL Explained: The Current Expected Credit Loss Model (ASC 326) With Examples",
    category: "Concepts Explained",
    excerpt:
      "How the allowance for credit losses works under ASC 326: lifetime expected losses, the aging-schedule method, available-for-sale debt securities, and the 2025 updates on receivables and purchased loans.",
    crux: [
      "Core idea: Record expected credit losses over the asset's whole contractual life from day one, not only when a loss is probable.",
      "Inputs: Past events, current conditions and reasonable and supportable forecasts, reverting to history beyond the forecast period.",
      "Scope: Financial assets at amortized cost (loans, trade receivables, held-to-maturity debt, contract assets, net investment in leases) and off-balance-sheet credit exposures.",
      "AFS debt is different: Available-for-sale debt securities use a separate model, with the allowance capped at the amount fair value is below amortized cost.",
      "2025 updates: ASU 2025-05 lets entities skip forecasts for current receivables; ASU 2025-08 widens the gross-up approach for purchased loans from 2027.",
    ],
    content: `
<p>CECL, the current expected credit loss model, is in Topic 326 of the FASB Codification. It replaced the old "incurred loss" model, under which a loss was recorded only once it was probable. Under CECL, an entity records the losses it <em>expects</em> over the life of an asset as soon as the asset is recognized. It is tested in FAR, usually with receivables.</p>

<h2>What is in scope</h2>
<ul>
<li>Financial assets measured at amortized cost: loans, trade accounts receivable, held-to-maturity debt securities, contract assets under Topic 606, and a lessor's net investment in leases.</li>
<li>Off-balance-sheet credit exposures, such as loan commitments and financial guarantees (shown as a liability).</li>
<li><strong>Not</strong> in scope: assets at fair value through net income, and available-for-sale debt securities, which have their own model in Subtopic 326-30.</li>
</ul>

<h2>How the allowance is measured</h2>
<p>The allowance reflects expected credit losses over the <strong>contractual term</strong>, using:</p>
<ol>
<li>Past events (historical loss experience),</li>
<li>Current conditions, and</li>
<li>Reasonable and supportable forecasts, reverting to historical loss information for periods beyond the forecast.</li>
</ol>
<p>No single method is required. Common ones are loss-rate methods, aging schedules, probability-of-default methods and discounted cash flows. Assets with similar risk characteristics are pooled. Even a low-risk portfolio usually needs some allowance, unless the expectation of nonpayment is zero (for example, US Treasury securities).</p>

<div class="callout callout-example"><p><strong>Aging-schedule example.</strong> Receivables of $500,000 at year-end:</p>
<table>
<thead><tr><th>Age</th><th>Balance</th><th>Expected loss rate</th><th>Allowance</th></tr></thead>
<tbody>
<tr><td>Current</td><td>$300,000</td><td>1%</td><td>$3,000</td></tr>
<tr><td>1–30 days past due</td><td>$120,000</td><td>4%</td><td>$4,800</td></tr>
<tr><td>31–90 days</td><td>$60,000</td><td>15%</td><td>$9,000</td></tr>
<tr><td>Over 90 days</td><td>$20,000</td><td>50%</td><td>$10,000</td></tr>
<tr><td><strong>Total</strong></td><td><strong>$500,000</strong></td><td></td><td><strong>$26,800</strong></td></tr>
</tbody>
</table>
<p>If the allowance before adjustment has a $6,000 credit balance, credit loss expense is $26,800 − $6,000 = $20,800. The historical rates are adjusted for current conditions and forecasts, for example raised if a recession is expected.</p></div>

<h2>Journal entries</h2>
<ul>
<li>Record expense: debit credit loss expense, credit allowance for credit losses.</li>
<li>Write off: debit allowance, credit accounts receivable (no effect on net receivables or income).</li>
<li>Recovery: reverse the write-off, then record the cash.</li>
</ul>

<h2>Available-for-sale debt securities</h2>
<p>When the fair value of an AFS debt security falls below amortized cost, the entity splits the decline. The credit-related part goes to an allowance through net income, but the allowance cannot exceed the amount by which fair value is below amortized cost. The rest goes to other comprehensive income. If the entity intends to sell, or will more likely than not be required to sell, before recovery, it writes the amortized cost down to fair value through net income instead.</p>

<h2>Purchased credit-deteriorated assets and ASU 2025-08</h2>
<p>For a purchased credit-deteriorated (PCD) asset, the initial allowance is added to the purchase price to set the amortized cost basis (the "gross-up" approach), so there is no day-one expense. Other acquired assets took a day-one charge to credit loss expense. FASB said stakeholders saw this as double counting for non-PCD assets. <strong>ASU 2025-08</strong>, effective for annual periods beginning after 15 December 2026, treats acquired loans (except credit cards) that meet its criteria as "purchased seasoned loans" that also use the gross-up approach.</p>

<h2>ASU 2025-05: a shortcut for current receivables</h2>
<p>For <strong>current</strong> accounts receivable and current contract assets arising under Topic 606, ASU 2025-05 lets any entity assume that conditions at the balance sheet date do not change for the rest of the asset's life, so no forecast is needed. Entities other than public business entities that use it may also elect to consider cash collected after the balance sheet date. It is effective for annual periods beginning after 15 December 2025, so it applies now.</p>

<p>Practice the topic on the <a href="/cpa/far/cash-receivables-and-bad-debts">FAR cash and receivables page</a>.</p>

${sources([
  ["FASB — ASU 2025-05 (PDF)", asu("2025-05")],
  ["FASB — ASU 2025-08 (PDF)", asu("2025-08")],
  ["FASB — FASB improves guidance on purchased loans (12 November 2025)", `${FASB_NEWS}/fasb-improves-guidance-on-purchased-loans-423314`],
  ["FASB — Accounting Standards Updates: Effective Dates", FASB_EFFECTIVE],
])}
`,
  },
  {
    slug: "segment-reporting-asu-2023-07",
    title: "Segment Reporting Under ASC 280 and ASU 2023-07: Tests, Disclosures and Examples",
    category: "Concepts Explained",
    excerpt:
      "How public companies identify operating and reportable segments, the 10% and 75% tests, and the significant segment expense disclosures added by ASU 2023-07.",
    crux: [
      "Who: Public entities only. Private companies are not required to report segments.",
      "Management approach: Segments follow how the chief operating decision maker (CODM) reviews results and allocates resources.",
      "10% tests: A segment is reportable if its revenue, profit or loss, or assets are 10% or more of the combined total.",
      "75% test: Reportable segments must cover at least 75% of consolidated external revenue; add segments until they do.",
      "ASU 2023-07: Adds significant segment expenses, other segment items, the CODM's title, and annual disclosures in interim periods; single-segment entities must comply too.",
    ],
    content: `
<p>Segment reporting tells investors how a public company's different businesses perform. The rules are in Topic 280 of the FASB Codification. They apply only to public entities; a private company does not report segments. FAR tests the reportable-segment tests, often with numbers.</p>

<h2>Step 1: operating segments</h2>
<p>An operating segment is a component of the business that earns revenues and incurs expenses, whose results are regularly reviewed by the <strong>chief operating decision maker (CODM)</strong>, and for which discrete financial information is available. The CODM is a function, not a title: usually the chief executive or an executive committee. This is the "management approach": segments follow how management runs the company. Operating segments with similar economic characteristics may be aggregated if they meet the aggregation criteria.</p>

<h2>Step 2: the quantitative tests</h2>
<p>An operating segment is reportable if it meets <strong>any one</strong> of these:</p>
<ul>
<li>Its revenue (external and intersegment) is 10% or more of combined revenue of all operating segments.</li>
<li>The absolute amount of its profit or loss is 10% or more of the greater of (a) the combined profit of all segments that made a profit and (b) the combined loss of all segments that made a loss.</li>
<li>Its assets are 10% or more of the combined assets of all operating segments.</li>
</ul>
<p>Then the <strong>75% test</strong>: the external revenue of reportable segments must be at least 75% of consolidated revenue. If it is not, add more segments until it is.</p>

<div class="callout callout-example"><p><strong>Profit or loss test example.</strong> Segments A to E report: A profit $90, B profit $40, C loss ($60), D loss ($10), E profit $20. Combined profits = $150; combined losses = $70. The test uses the greater, $150, so 10% is $15. A ($90), B ($40), C ($60 in absolute terms) and E ($20) pass; D ($10) fails this test but may still pass the revenue or asset test.</p></div>

<h2>What ASU 2023-07 added</h2>
<p>Issued in November 2023 and effective for fiscal years beginning after 15 December 2023 (interim periods a year later), ASU 2023-07 increases what each reportable segment discloses:</p>
<ul>
<li><strong>Significant segment expenses</strong> that are regularly provided to the CODM and included in the reported measure of segment profit or loss.</li>
<li>An amount for <strong>other segment items</strong> (the difference between segment revenue less significant expenses and segment profit), with a description of what it contains.</li>
<li>The <strong>title and position</strong> of the CODM and how the CODM uses the reported measures to assess performance and allocate resources.</li>
<li>All annual segment profit, loss and asset disclosures in <strong>interim periods</strong> too.</li>
<li>Permission to report <strong>more than one measure</strong> of segment profit, if the CODM uses them, as long as one is the measure most consistent with GAAP.</li>
<li>Companies with a <strong>single reportable segment</strong> must provide all the segment disclosures.</li>
</ul>
<p>The update did not change how segments are identified or the 10% and 75% tests.</p>

<h2>Entity-wide disclosures</h2>
<p>Regardless of segments, a public entity discloses revenue by product or service, revenue and long-lived assets by geography (domestic vs foreign, and any material individual country), and the fact (not the name) of any single customer providing 10% or more of revenue, with the segments reporting it.</p>

<p>Study it with interim and SEC reporting on the <a href="/cpa/far/sec-reporting-segments-and-interim-reporting">FAR SEC, segment and interim reporting page</a>.</p>

${sources([
  ["FASB — Accounting Standards Updates Issued (ASU 2023-07, Segment Reporting)", FASB_LIST],
  ["FASB — Accounting Standards Updates: Effective Dates (ASU 2023-07)", FASB_EFFECTIVE],
  ["AICPA & CIMA — FAR CPA Exam Blueprint", "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam"],
])}
`,
  },
  {
    slug: "expense-disaggregation-asu-2024-03",
    title: "Expense Disaggregation (ASU 2024-03): What Public Companies Must Disclose From 2027",
    category: "Concepts Explained",
    excerpt:
      "ASU 2024-03 requires public business entities to break down income statement expense lines into inventory purchases, employee pay, depreciation and more. The categories, the table format and the 2027 start date.",
    crux: [
      "Who: Public business entities only.",
      "What: A note table breaking each relevant expense caption into purchases of inventory, employee compensation, depreciation, intangible asset amortization and certain depletion.",
      "Plus: Total selling expenses and how the company defines them, annually.",
      "When: Annual periods beginning after 15 December 2026; interim periods within annual periods beginning after 15 December 2027 (clarified by ASU 2025-01).",
      "Not a format change: The face of the income statement stays the same; the detail goes in the notes.",
    ],
    content: `
<p>Investors have long complained that a single "cost of sales" or "selling, general and administrative" line hides what a company actually spends money on. In November 2024 FASB issued Accounting Standards Update (ASU) 2024-03, Disaggregation of Income Statement Expenses, often shortened to DISE. In January 2025, ASU 2025-01 clarified its interim start date.</p>

<h2>Who must comply</h2>
<p>Public business entities: broadly, companies that file with the SEC or whose securities trade on a market. Private companies and not-for-profits are not covered. (Not-for-profits already analyze expenses by nature and function under ASU 2016-14.)</p>

<h2>The required breakdown</h2>
<p>In a tabular note, for each <strong>relevant expense caption</strong> on the face of the income statement (a caption that contains any of the items below), the company discloses the amounts of:</p>
<ol>
<li>Purchases of inventory,</li>
<li>Employee compensation,</li>
<li>Depreciation,</li>
<li>Intangible asset amortization, and</li>
<li>Depreciation, depletion and amortization recognized as part of oil- and gas-producing activities.</li>
</ol>
<p>It also includes certain amounts already required elsewhere in GAAP (for example, some impairment charges) in the same table, and gives a qualitative description of whatever remains in each caption. Separately, it discloses <strong>total selling expenses</strong> and, in annual periods, its definition of selling expenses.</p>

<div class="callout callout-example"><p><strong>What the table looks like.</strong> A manufacturer reports "Cost of sales" of $800 million. Its note might show: purchases of inventory $450 million, employee compensation $200 million, depreciation $60 million, intangible asset amortization $10 million, other items $80 million (described as freight, utilities and changes in inventory). The total ties to the $800 million on the face of the statement.</p></div>

<h2>Effective dates</h2>
<table>
<thead><tr><th>Statements</th><th>Required for periods</th><th>Calendar-year company</th></tr></thead>
<tbody>
<tr><td>Annual</td><td>Annual reporting periods beginning after 15 December 2026</td><td>Year ending 31 December 2027</td></tr>
<tr><td>Interim</td><td>Interim periods within annual periods beginning after 15 December 2027</td><td>Quarters of 2028</td></tr>
</tbody>
</table>
<p>Early adoption is permitted. The amendments apply prospectively, with retrospective application to prior periods allowed.</p>

<h2>How it fits with other recent disclosure standards</h2>
<p>ASU 2024-03 is one of three investor-driven disclosure updates to arrive together:</p>
<ul>
<li><strong>ASU 2023-07</strong>, segment reporting: significant segment expenses. See <a href="/blog/segment-reporting-asu-2023-07">segment reporting explained</a>.</li>
<li><strong>ASU 2023-09</strong>, income taxes: a rate reconciliation with set categories and income taxes paid broken down by jurisdiction. See <a href="/blog/deferred-tax-assets-explained">deferred taxes explained</a>.</li>
<li><strong>ASU 2024-03</strong>, expense disaggregation.</li>
</ul>
<p>Together they move US GAAP closer to what IFRS 18 asks of companies reporting under international standards, though the approaches differ.</p>

<h2>For CPA candidates</h2>
<p>The FAR blueprint covers financial statement presentation and notes. Know who must comply, the five categories, the selling expense disclosure and the 2027 start date. See the <a href="/cpa/far/balance-sheet-and-income-statement-preparation">FAR statement preparation page</a> and the <a href="/fasb-asu-updates#asu-2025-01">tracker</a>.</p>

${sources([
  ["FASB — FASB clarifies interim effective date for new disaggregation of income statement expenses standard (6 January 2025)", `${FASB_NEWS}/fasb-clarifies-interim-effective-date-for-new-disaggregation-of-income-statement-expenses-standard-for-non-calendar-year-end-entities-420531`],
  ["FASB — Accounting Standards Updates: Effective Dates (ASU 2024-03 and 2025-01)", FASB_EFFECTIVE],
  ["FASB — Accounting Standards Updates Issued", FASB_LIST],
])}
`,
  },
  {
    slug: "crypto-assets-asu-2023-08",
    title: "Crypto Assets Under US GAAP (ASU 2023-08): Fair Value, Presentation and Disclosure",
    category: "Concepts Explained",
    excerpt:
      "How companies account for bitcoin and other crypto assets under Subtopic 350-60: the six scope criteria, fair value through net income, presentation, disclosures and the end of SAB 121.",
    crux: [
      "Before: Crypto was an indefinite-lived intangible: impaired when prices fell, never written back up.",
      "Now: In-scope crypto assets are measured at fair value, with changes in net income each period.",
      "Scope: Six criteria, including fungible, on a distributed ledger, secured by cryptography and not issued by the entity or its related parties.",
      "Presentation: Separate from other intangible assets on the balance sheet; fair value changes separate on the income statement.",
      "Effective: Fiscal years beginning after 15 December 2024 for all entities, via a cumulative-effect adjustment to retained earnings.",
    ],
    content: `
<p>Before 2025, a company holding bitcoin accounted for it as an indefinite-lived intangible asset: tested for impairment, written down when prices dropped, and never written back up when they recovered. Investors said that gave a meaningless number. In December 2023 FASB issued Accounting Standards Update (ASU) 2023-08, creating Subtopic 350-60 for crypto assets.</p>

<h2>Which crypto assets are in scope</h2>
<p>An asset is in scope only if it meets <strong>all six</strong> criteria:</p>
<ol>
<li>It meets the definition of an intangible asset.</li>
<li>It does not give the holder enforceable rights to, or claims on, underlying goods, services or other assets.</li>
<li>It is created or resides on a distributed ledger based on blockchain or similar technology.</li>
<li>It is secured through cryptography.</li>
<li>It is fungible.</li>
<li>It is not created or issued by the reporting entity or its related parties.</li>
</ol>
<p>Bitcoin and ether generally qualify. Non-fungible tokens (NFTs) fail criterion 5. Many stablecoins fail criterion 2, because the holder has a right to redeem them for cash, so they are assessed under other guidance (often as financial assets).</p>

<h2>Measurement</h2>
<p>In-scope crypto assets are measured at <strong>fair value</strong> each reporting date, with gains and losses in <strong>net income</strong>. Transaction costs to acquire them are generally capitalized (included in cost), unless the entity is an investment company or broker-dealer under industry guidance. Fair value follows Topic 820, using the principal market price.</p>

<div class="callout callout-example"><p><strong>Example.</strong> A company buys 10 bitcoin for $600,000 in March. At 31 December the price is $70,000, so fair value is $700,000. It records a $100,000 gain in net income. If the price falls to $55,000 next year, it records a $150,000 loss. Under the old impairment model, the December gain would never have been recorded.</p></div>

<h2>Presentation and disclosure</h2>
<ul>
<li><strong>Balance sheet:</strong> crypto assets are shown separately from other intangible assets.</li>
<li><strong>Income statement:</strong> remeasurement gains and losses are shown separately from changes in the carrying amount of other intangibles.</li>
<li><strong>Cash flows:</strong> crypto assets received as noncash consideration in the ordinary course of business and converted to cash nearly immediately are operating cash flows.</li>
<li><strong>Notes:</strong> for significant holdings, the name, cost basis, fair value and number of units; restrictions on sale; and an annual reconciliation of activity (additions, dispositions, gains and losses).</li>
</ul>

<h2>Effective date and transition</h2>
<p>ASU 2023-08 is effective for all entities for fiscal years beginning after 15 December 2024, including interim periods. Entities apply it with a cumulative-effect adjustment to opening retained earnings in the year of adoption.</p>

<h2>Crypto held for customers: SAB 121 and ASU 2025-02</h2>
<p>A separate question is crypto a company <em>safeguards for others</em>, such as an exchange holding customer wallets. SEC Staff Accounting Bulletin (SAB) 121 had required a liability and a matching asset for that obligation. The SEC staff rescinded it with SAB 122, and FASB's ASU 2025-02 removed the SAB 121 text from the Codification, effective immediately. Safeguarding obligations are now assessed under general liability and loss contingency guidance.</p>

<p>For the fair value framework behind all of this, see <a href="/blog/fair-value-hierarchy-level-1-2-3">fair value Levels 1, 2 and 3</a>; for the topic in FAR, see <a href="/cpa/far/intangible-assets-and-goodwill">intangibles and goodwill</a>.</p>

${sources([
  ["FASB — Accounting Standards Updates Issued (ASU 2023-08 and ASU 2025-02)", FASB_LIST],
  ["FASB — Accounting Standards Updates: Effective Dates (ASU 2023-08)", FASB_EFFECTIVE],
  ["FASB — ASU 2025-02 (PDF)", asu("2025-02")],
])}
`,
  },
  {
    slug: "interim-reporting-asc-270-asu-2025-11",
    title: "Interim Reporting (ASC 270): The Integral View, Taxes, Inventory and ASU 2025-11",
    category: "Concepts Explained",
    excerpt:
      "How quarterly financial statements are prepared under US GAAP: why each quarter is part of the year, the estimated annual effective tax rate, inventory exceptions, and what ASU 2025-11 changes from 2028.",
    crux: [
      "Integral view: Each interim period is treated as part of the annual period, not as a stand-alone year.",
      "Income tax: Use the estimated annual effective tax rate, applied to year-to-date income.",
      "Inventory: A temporary LIFO liquidation or a temporary market decline need not be recognized in a quarter.",
      "Annual costs: Spread costs that benefit the whole year (property taxes, annual bonuses) across the quarters.",
      "ASU 2025-11: From 2028 for public business entities, Topic 270 gets a full list of required interim disclosures and a principle to disclose material changes since year-end.",
    ],
    content: `
<p>Public companies in the US publish quarterly reports (Form 10-Q for the first three quarters) as well as annual reports. Topic 270 of the FASB Codification sets how those interim statements are prepared. It is a FAR topic, often tested with tax and inventory calculations.</p>

<h2>The integral view</h2>
<p>US GAAP treats each interim period as an <strong>integral part of the annual period</strong>. Most revenues and costs are recognized in a quarter just as they would be in the annual statements, but some items are estimated or spread so that each quarter reflects a fair share of the year. (IFRS takes the opposite, "discrete" view in IAS 34: each interim period stands alone, except for income tax.)</p>

<h2>The rules most often tested</h2>
<table>
<thead><tr><th>Item</th><th>Interim treatment</th></tr></thead>
<tbody>
<tr><td>Revenue</td><td>Recognized when earned, as in the annual statements. Seasonal revenue is not smoothed.</td></tr>
<tr><td>Costs directly tied to revenue (cost of goods sold)</td><td>Recognized with the revenue.</td></tr>
<tr><td>Costs that benefit the whole year (annual property tax, annual bonuses, major advertising for the year)</td><td>Allocated across the interim periods that benefit.</td></tr>
<tr><td>Inventory: market decline</td><td>Recognized in the quarter, unless it is temporary and expected to reverse before year-end. A later recovery in the same year is a gain, up to the earlier loss.</td></tr>
<tr><td>Inventory: LIFO liquidation</td><td>Not recognized if the layer is expected to be replaced by year-end; cost of sales uses the expected replacement cost.</td></tr>
<tr><td>Income tax</td><td>Estimated annual effective tax rate applied to year-to-date pretax income, less tax already recorded in earlier quarters.</td></tr>
<tr><td>Unusual or infrequent items, discontinued operations</td><td>Recognized in the quarter they occur, not spread.</td></tr>
</tbody>
</table>

<div class="callout callout-example"><p><strong>Tax example.</strong> In Q1 a company earns $100,000 pretax and expects a 24% annual effective rate: Q1 tax is $24,000. In Q2, year-to-date pretax income is $250,000 and the estimated annual rate is now 25%. Year-to-date tax is $62,500, so Q2 tax expense is $62,500 − $24,000 = $38,500. The change in estimate is absorbed in the current quarter; Q1 is not restated.</p></div>

<h2>What ASU 2025-11 changes</h2>
<p>FASB issued ASU 2025-11 in December 2025. Its chair said it clarifies "the applicability of the interim reporting guidance, the types of interim reporting, and the form and content of interim financial statements". It does not expand or reduce interim disclosure requirements. It:</p>
<ul>
<li>Clarifies that Topic 270 applies to <strong>all</strong> entities that provide interim financial statements and notes under GAAP, not only public companies.</li>
<li>Creates a <strong>comprehensive list</strong> in Topic 270 of the interim disclosures that are required.</li>
<li>Adds a <strong>disclosure principle</strong>, modeled on earlier SEC guidance: disclose events and changes since the end of the last fiscal year that have a material impact on the entity.</li>
<li>Improves guidance on what interim statements contain and their format.</li>
</ul>
<p>It is effective for public business entities for interim periods within annual periods beginning after 15 December 2027, and a year later for other entities. Early adoption is permitted, and it can be applied prospectively or retrospectively.</p>

<p>Study it with segments and SEC reporting on the <a href="/cpa/far/sec-reporting-segments-and-interim-reporting">FAR SEC, segment and interim reporting page</a>.</p>

${sources([
  ["FASB — FASB issues new standard to improve interim reporting (8 December 2025)", `${FASB_NEWS}/fasb-issues-new-standard-to-improve-interim-reporting-423439`],
  ["FASB — ASU 2025-11 (PDF)", asu("2025-11")],
  ["FASB — Accounting Standards Updates: Effective Dates", FASB_EFFECTIVE],
])}
`,
  },
  {
    slug: "gasb-statements-103-104-105-explained",
    title: "GASB Statements 103, 104 and 105 Explained: The New Rules for Government Financial Reports",
    category: "Concepts Explained",
    excerpt:
      "The three GASB Statements taking effect in 2025 and 2026: a rewritten financial reporting model, capital asset disclosures, and subsequent events. What each changes, from GASB's own summaries.",
    crux: [
      "Statement 103: Five-section MD&A, 'unusual or infrequent items' instead of extraordinary and special items, defined operating vs nonoperating items, and budget comparisons only as RSI.",
      "Statement 104: Lease, subscription and partnership right-to-use assets and other intangibles disclosed separately; new disclosures for capital assets held for sale.",
      "Statement 105: Subsequent events run to the date statements are 'available to be issued', and that date must be disclosed.",
      "Effective: 103 and 104 for fiscal years beginning after 15 June 2025; 105 a year later.",
      "Exam: Governmental accounting is tested in FAR and BAR.",
    ],
    content: `
<p>The Governmental Accounting Standards Board (GASB) sets accounting standards for US state and local governments: states, cities, school districts, public universities and utilities. Its Statements are numbered in sequence. Three now taking effect change what candidates study in FAR and BAR governmental accounting.</p>

<h2>Statement No. 103: Financial Reporting Model Improvements</h2>
<p>Issued April 2024; effective for fiscal years beginning after 15 June 2025 (so the year starting 1 July 2025 for most governments).</p>
<ul>
<li><strong>Management's discussion and analysis (MD&amp;A)</strong> stays as required supplementary information (RSI) but is limited to five sections: overview of the financial statements; financial summary; detailed analyses; significant capital asset and long-term financing activity; and currently known facts, decisions or conditions. The analyses must explain <em>why</em> balances changed, not only by how much, and avoid boilerplate.</li>
<li><strong>Unusual or infrequent items</strong> replace the old extraordinary items and special items. Transactions that are unusual in nature <em>or</em> infrequent in occurrence are shown separately as the last flows before the net change in the government-wide, governmental fund and proprietary fund statements.</li>
<li><strong>Proprietary funds:</strong> operating revenues and expenses are defined as everything that is not nonoperating. Nonoperating items are subsidies, contributions to endowments, financing revenues and expenses, resources from disposals of capital assets and inventory, and investment income and expenses. A new subtotal, operating income (loss) and noncapital subsidies, comes before other nonoperating items.</li>
<li><strong>Major component units</strong> are shown separately in the government-wide statements if readability allows; otherwise combining statements follow the fund statements.</li>
<li><strong>Budgetary comparison information</strong> is presented only as RSI (no longer as a basic statement), with variances between original and final budget and between final budget and actual, and explanations of significant variances in the notes to RSI.</li>
</ul>

<h2>Statement No. 104: Disclosure of Certain Capital Assets</h2>
<p>Issued September 2024; effective for fiscal years beginning after 15 June 2025.</p>
<ul>
<li>In the capital assets note, show separately, by major class of underlying asset: lease assets (Statement 87), intangible right-to-use assets from public-private partnerships (Statement 94), and subscription assets from IT arrangements (Statement 96).</li>
<li>Other intangible assets are disclosed separately by major class.</li>
<li>A capital asset is <strong>held for sale</strong> if the government has decided to sell it and it is probable the sale will be finalized within a year of the statement date. Disclose the ending balance (historical cost and accumulated depreciation by class) and the debt for which those assets are pledged as collateral.</li>
</ul>

<h2>Statement No. 105: Subsequent Events</h2>
<p>Issued December 2025; effective for fiscal years beginning after 15 June 2026.</p>
<ul>
<li>Subsequent events are events after the statement date but before the statements are <strong>available to be issued</strong>: complete in a form and format that complies with GAAP, with the approvals needed for issue obtained.</li>
<li>Governments must disclose the date through which subsequent events were evaluated.</li>
<li>The Statement clarifies recognized and nonrecognized events and sets disclosures for nonrecognized events.</li>
</ul>

<div class="callout callout-tip"><p><strong>Exam angle.</strong> The extraordinary/special item distinction appears in older study material and questions. Know that Statement 103 replaces both with one category of unusual or infrequent items, and that the budget-to-actual comparison is now always RSI. Compare subsequent events with the business rules in <a href="/blog/subsequent-events-type-1-vs-type-2">Type I vs Type II subsequent events</a>.</p></div>

<p>Keep studying with <a href="/blog/government-wide-vs-fund-financial-statements-gasb">government-wide vs fund statements</a>, <a href="/cpa/far/governmental-accounting">FAR governmental accounting</a> and the <a href="/fasb-asu-updates#gasb">GASB tab of the tracker</a>.</p>

${sources([
  ["GASB — Summary of Statement No. 103, Financial Reporting Model Improvements", "https://www.gasb.org/page/pronouncement?pageId=/standards-and-guidance/pronouncements/summary-statement-no-103.html"],
  ["GASB — Summary of Statement No. 104, Disclosure of Certain Capital Assets", "https://www.gasb.org/page/pronouncement?pageId=/standards-and-guidance/pronouncements/summary-statement-no-104.html"],
  ["GASB — Summary of Statement No. 105, Subsequent Events", "https://www.gasb.org/page/pronouncement?pageId=/standards-and-guidance/pronouncements/summary-statement-no-105.html"],
  ["GASB — Pronouncements", "https://www.gasb.org/standards-and-guidance/pronouncements"],
])}
`,
  },
  {
    slug: "variable-interest-entities-vie-explained",
    title: "Variable Interest Entities (VIEs) Explained: When You Consolidate Without Voting Control",
    category: "Concepts Explained",
    excerpt:
      "How US GAAP decides whether an entity is a VIE, who its primary beneficiary is, the private company alternative, and what ASU 2025-03 changes for acquisitions from 2027.",
    crux: [
      "Two models: Most entities are consolidated by majority voting interest; a VIE is consolidated by its primary beneficiary, whatever the votes say.",
      "VIE test: Insufficient equity at risk, equity holders who lack the usual powers and rights, or voting rights out of line with economics.",
      "Primary beneficiary: Has the power to direct the activities that most affect performance AND the obligation to absorb losses or right to receive benefits that could be significant.",
      "Private companies: May elect not to apply VIE guidance to entities under common control when conditions are met.",
      "ASU 2025-03: From 2027, the primary beneficiary of an acquired VIE that is a business is not automatically the accounting acquirer.",
    ],
    content: `
<p>Ordinarily a company consolidates another entity when it owns more than half the votes. But some entities are designed so that votes say little about who carries the risk: a leasing vehicle funded almost entirely by debt the sponsor guarantees, or a research venture whose returns flow to one company under contract. US GAAP handles these through the variable interest entity (VIE) model in Topic 810. It is tested in FAR and BAR.</p>

<h2>Step 1: is there a variable interest?</h2>
<p>A variable interest is a contractual, ownership or other interest that absorbs some of an entity's variability in value: equity, loans, guarantees, some leases and service contracts. If the reporting company has none, the VIE model does not apply to it.</p>

<h2>Step 2: is the entity a VIE?</h2>
<p>An entity is a VIE if <strong>any</strong> of these is true:</p>
<ol>
<li><strong>Insufficient equity at risk:</strong> the equity investment at risk is not enough for the entity to finance its activities without additional subordinated financial support. (Equity below 10% of total assets is presumed insufficient unless shown otherwise.)</li>
<li><strong>Equity holders lack the characteristics of control:</strong> as a group they lack the power to direct the activities that most significantly affect performance, the obligation to absorb expected losses, or the right to receive expected residual returns.</li>
<li><strong>Disproportionate voting:</strong> some investors' votes are not proportional to their economics, and substantially all of the activities are conducted for an investor with disproportionately few votes.</li>
</ol>

<h2>Step 3: who is the primary beneficiary?</h2>
<p>The primary beneficiary consolidates the VIE. It is the party with <strong>both</strong>:</p>
<ul>
<li>The <strong>power</strong> to direct the activities of the VIE that most significantly affect its economic performance, and</li>
<li>The <strong>obligation to absorb losses</strong> of the VIE, or the <strong>right to receive benefits</strong> from it, that could potentially be significant to the VIE.</li>
</ul>
<p>Only one party can be the primary beneficiary; if power is shared among unrelated parties, no one consolidates. The assessment is reconsidered continuously as facts change.</p>

<div class="callout callout-example"><p><strong>Example.</strong> A retailer sets up an entity to buy and lease it a warehouse. The entity is funded with $1 million of equity from an outside investor and $49 million of bank debt that the retailer guarantees. The retailer decides how the warehouse is used and absorbs losses through the guarantee. The equity ($1 million on $50 million of assets) is insufficient, so the entity is a VIE, and the retailer, with both power and the loss exposure, is its primary beneficiary. It consolidates the warehouse and the debt even though it owns no shares.</p></div>

<h2>Private company alternative</h2>
<p>A private company may elect not to apply the VIE guidance to a legal entity when both are under common control and certain conditions are met (for example, a business owner's separate company that leases property to the business). It must then disclose its exposure to those entities. The election came from the Private Company Council and is a frequent exam point.</p>

<h2>ASU 2025-03: VIEs and the accounting acquirer</h2>
<p>When a company acquires a VIE that is a business, the old guidance said the primary beneficiary is always the acquirer. ASU 2025-03, issued in May 2025, removes that automatic answer: the company considers the same factors used in any business combination (relative voting rights, board composition, senior management, relative size and who issued the shares). Some deals will now be <strong>reverse acquisitions</strong>, where the legal acquiree is the accounting acquirer. It is effective for annual periods beginning after 15 December 2026, applied prospectively.</p>

<p>See how consolidation works afterwards in <a href="/blog/advanced-consolidation-intercompany-eliminations">advanced consolidation</a> and <a href="/blog/business-combinations-asc-805-consolidation-basics">business combinations under ASC 805</a>, and practice on the <a href="/cpa/far/business-combinations-and-consolidations">FAR consolidations page</a>.</p>

${sources([
  ["FASB — ASU 2025-03 (PDF)", asu("2025-03")],
  ["FASB — Accounting Standards Updates: Effective Dates", FASB_EFFECTIVE],
  ["FASB — Accounting Standards Updates Issued", FASB_LIST],
])}
`,
  },
];
