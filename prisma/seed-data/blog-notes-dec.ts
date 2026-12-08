import type { BlogSeed } from "./blog";
import { sources } from "./blog-keywords";

/**
 * December 2026 notes-review pack. A topic-by-topic comparison of older (2024) review-course
 * notes with this site and the AICPA's Blueprints effective January 1, 2026 found blueprint
 * content that the site covered thinly or not at all. These articles are original writing:
 * the notes showed what was missing, and every rule was checked against the official body's
 * own material (AICPA, COSO, GAO, the Department of Labor, CIS, NIST, the US Code). Facts that
 * had changed since the notes were written (the COSO ERM framework, the Yellow Book revision,
 * CIS Controls version 8.1, and the 2025 renaming of the international tax regimes) are given
 * as they stand now.
 */

const BLUEPRINTS = "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam";

export const notesPostsDec: BlogSeed[] = [
  {
    slug: "special-purpose-frameworks-cash-tax-basis",
    title: "Special Purpose Frameworks: Cash, Modified Cash and Tax Basis Statements for FAR and AUD",
    category: "Concepts Explained",
    excerpt:
      "What special purpose frameworks (once called OCBOA) are, how cash, modified cash and tax-basis statements differ from GAAP, what the statements must be called, and how the auditor reports on them.",
    crux: [
      "Five frameworks: Cash, modified cash, tax, regulatory and contractual bases are the special purpose frameworks the AICPA recognizes.",
      "Titles matter: Don't call them a balance sheet or income statement; the title must signal the basis, such as 'statement of revenues and expenses — income tax basis'.",
      "Lighter rules: No statement of cash flows is required, and differences from GAAP are described but don't have to be quantified.",
      "Modified cash basis: Each modification needs substantial support, which in practice means following GAAP for that item.",
      "The audit report: An emphasis-of-matter paragraph alerts readers to the basis; reports on contractual and many regulatory bases are restricted in use.",
    ],
    content: `
<p>Most of what you study for Financial Accounting and Reporting (FAR) is Generally Accepted Accounting Principles (GAAP). But thousands of small US companies, partnerships and nonprofits never prepare GAAP statements. Their owners care about cash or taxable income, and their lenders accept something simpler. Those entities use a <strong>special purpose framework</strong>. The term replaced "other comprehensive basis of accounting" (OCBOA), which you will still see in older books. The topic is tested in FAR (preparing the statements) and in Auditing and Attestation (AUD) (reporting on them).</p>

<h2>The five frameworks</h2>
<table>
<thead><tr><th>Framework</th><th>Recognition</th><th>Who uses it</th></tr></thead>
<tbody>
<tr><td>Cash basis</td><td>Revenue when cash is received, expenses when cash is paid</td><td>Very small businesses and sole proprietors</td></tr>
<tr><td>Modified cash basis</td><td>Cash basis, with modifications that have substantial support</td><td>Small entities that want fixed assets, debt and taxes on the face of the statements</td></tr>
<tr><td>Tax basis</td><td>The method used on the federal income tax return</td><td>Closely held companies and partnerships</td></tr>
<tr><td>Regulatory basis</td><td>A regulator's prescribed rules</td><td>Insurers, utilities, some state and local governments</td></tr>
<tr><td>Contractual basis</td><td>Rules written into a contract</td><td>Borrowers reporting under a loan agreement; joint venture partners</td></tr>
</tbody>
</table>
<p>The first three are sometimes called <em>non-GAAP but general use</em>: anyone may read them. Regulatory and contractual bases are prepared for specific users.</p>

<h2>What "modified" cash basis can modify</h2>
<p>A modification must have <strong>substantial support</strong>. In practice that means it follows GAAP for the item. Accepted modifications include:</p>
<ul>
<li>Capitalizing property and equipment and depreciating it.</li>
<li>Recording borrowings as liabilities and accruing the related interest.</li>
<li>Accruing income taxes.</li>
<li>Reporting investments at fair value.</li>
</ul>
<p>Recording revenue when a contract is signed, or picking and choosing accruals to smooth results, is not a valid modification. If enough items are accrued, the statements stop being a cash basis at all and should be GAAP.</p>

<h2>Titles and statements</h2>
<table>
<thead><tr><th>Basis</th><th>Position statement</th><th>Results statement</th></tr></thead>
<tbody>
<tr><td>Cash</td><td>Statement of assets, liabilities and equity arising from cash transactions</td><td>Statement of cash receipts and disbursements</td></tr>
<tr><td>Modified cash</td><td>Statement of assets, liabilities and equity — modified cash basis</td><td>Statement of revenues collected and expenses paid</td></tr>
<tr><td>Tax</td><td>Statement of assets, liabilities and equity — income tax basis</td><td>Statement of revenues and expenses — income tax basis</td></tr>
</tbody>
</table>
<ul>
<li>A <strong>statement of cash flows is not required</strong> under any special purpose framework.</li>
<li>The notes must describe the basis of accounting and how it differs from GAAP. The effects of the differences don't have to be quantified.</li>
<li>Where an item in the statements is similar to a GAAP item, the disclosures should be similar too (for example, debt maturities, related parties, subsequent events).</li>
</ul>

<h2>Converting cash-basis income to accrual</h2>
<p>Exam questions often give cash-basis figures and ask for accrual-basis revenue, expense or income. Work through each balance sheet change:</p>
<table>
<thead><tr><th>Change during the year</th><th>Adjustment to cash-basis income</th></tr></thead>
<tbody>
<tr><td>Accounts receivable increased</td><td>Add (revenue earned, not yet collected)</td></tr>
<tr><td>Unearned revenue increased</td><td>Subtract (cash collected, not yet earned)</td></tr>
<tr><td>Accounts payable or accrued expenses increased</td><td>Subtract (expense incurred, not yet paid)</td></tr>
<tr><td>Prepaid expenses increased</td><td>Add (cash paid for a later period's expense)</td></tr>
<tr><td>Depreciation for the year</td><td>Subtract (non-cash expense)</td></tr>
</tbody>
</table>
<div class="callout callout-example"><p><strong>Worked example.</strong> A consultant's cash receipts from clients were $240,000. Receivables rose from $18,000 to $30,000 and unearned retainers fell from $9,000 to $4,000. Accrual revenue = $240,000 + $12,000 (increase in receivables) + $5,000 (retainers earned from last year's cash) = $257,000.</p></div>

<h2>How the auditor reports</h2>
<p>AU-C section 800 covers audits of special purpose framework statements. The auditor first agrees with management on the framework and checks that the statements describe it adequately.</p>
<ul>
<li>The opinion says whether the statements are presented fairly, in all material respects, <strong>in accordance with the special purpose framework</strong> (for example, "the income tax basis of accounting described in Note 1").</li>
<li>An <strong>emphasis-of-matter paragraph</strong> refers to the note describing the basis and states that it is a basis other than GAAP.</li>
<li>For contractual and many regulatory bases, an <strong>other-matter paragraph restricts the use</strong> of the report to the specified parties.</li>
<li>If the statements don't adequately describe the framework or its differences from GAAP, the auditor modifies the opinion.</li>
</ul>
<p>Related standards: AU-C 805 covers audits of a <strong>single financial statement or a specific element, account or item</strong> (materiality is set for that element), and AU-C 806 covers reports on <strong>compliance with aspects of contractual agreements or regulatory requirements</strong>, given alongside an audit, as negative assurance (nothing came to the auditor's attention).</p>

<div class="callout callout-tip"><p><strong>Exam pattern.</strong> If an answer choice calls tax-basis statements a "balance sheet", or says a statement of cash flows is required, it is wrong. If a report on tax-basis statements gives an adverse opinion just because the statements aren't GAAP, that is wrong too: fair presentation is judged against the framework.</p></div>

<p>Study the topic on the <a href="/cpa/far/conceptual-framework-and-financial-statement-presentation">FAR conceptual framework page</a> and the <a href="/cpa/aud/audit-reports">AUD audit reports page</a>, and see <a href="/blog/accrual-vs-cash-basis-accounting">accrual vs cash basis accounting</a>.</p>

${sources([
  ["AICPA & CIMA — Statements on Auditing Standards currently effective (AU-C 800, 805 and 806)", "https://www.aicpa-cima.com/resources/download/aicpa-statements-on-auditing-standards-currently-effective"],
  ["AICPA & CIMA — Uniform CPA Examination Blueprints", BLUEPRINTS],
])}
`,
  },
  {
    slug: "auditor-independence-sec-pcaob-gao-department-of-labor",
    title: "Auditor Independence Beyond the AICPA: SEC, PCAOB, GAO and Department of Labor Rules",
    category: "Auditing",
    excerpt:
      "Which independence rules apply to public company audits, government audits and employee benefit plan audits, how they differ from the AICPA Code, and why you always follow the strictest one.",
    crux: [
      "Layered rules: The AICPA Code is the base; the SEC and PCAOB add rules for public companies, the GAO for government audits, and the Department of Labor for benefit plans.",
      "Strictest wins: When more than one set applies, follow the most restrictive rule on each point.",
      "Issuers: Bookkeeping, valuation, internal audit outsourcing and other listed services are banned, and the audit committee pre-approves everything.",
      "Yellow Book: A conceptual framework, no management responsibilities, and management must be able to oversee any nonaudit service; the 2024 revision applies to periods beginning on or after December 15, 2025.",
      "Department of Labor: Any direct financial interest in the plan or the plan sponsor impairs independence, however small.",
    ],
    content: `
<p>Most Auditing and Attestation (AUD) ethics questions use the Code of Professional Conduct of the American Institute of Certified Public Accountants (AICPA). But the blueprint also names three other regulators whose independence rules apply to particular audits: the Securities and Exchange Commission (SEC) and Public Company Accounting Oversight Board (PCAOB) for public companies, the Government Accountability Office (GAO) for audits under <em>Government Auditing Standards</em>, and the Department of Labor (DOL) for audits of employee benefit plans. The blueprint asks you to apply each one, so you need to know where they are stricter than the AICPA.</p>

<h2>The rule for choosing</h2>
<p>These rules are layered, not alternatives. A member of the AICPA auditing a public company follows the AICPA Code <em>and</em> the SEC and PCAOB rules. Where they differ, the <strong>more restrictive</strong> rule wins.</p>

<h2>Public companies: SEC and PCAOB</h2>
<ul>
<li><strong>Prohibited nonaudit services</strong> for an audit client: bookkeeping; financial information systems design and implementation; appraisal, valuation and fairness opinions; actuarial services; internal audit outsourcing; management functions; human resources; broker-dealer, investment adviser or investment banking services; legal services; and expert services unrelated to the audit.</li>
<li><strong>Audit committee pre-approval</strong> of all audit and permitted nonaudit services, including tax services.</li>
<li><strong>Partner rotation:</strong> the lead and concurring partners rotate off after five years, with a five-year time-out.</li>
<li><strong>Cooling-off:</strong> one year before a member of the audit team can join the client as chief executive officer, chief financial officer, controller or chief accounting officer.</li>
<li><strong>Contingent fees</strong> from an audit client are prohibited, as are certain tax services such as marketing aggressive tax shelters, and tax services for people in a financial reporting oversight role at the client.</li>
<li>The PCAOB requires communication with the audit committee about relationships that may bear on independence before the firm accepts a new audit client, and each year after.</li>
</ul>

<h2>Government audits: the Yellow Book</h2>
<p><em>Government Auditing Standards</em>, issued by the GAO and known as the Yellow Book, apply to audits of governments and of entities receiving federal awards (including single audits). The current version is the <strong>2024 revision</strong>, effective for financial audits, attestation engagements and reviews of financial statements for periods beginning on or after December 15, 2025, and for performance audits beginning on or after that date.</p>
<ul>
<li>It uses a <strong>conceptual framework</strong>: identify threats, evaluate their significance, and apply safeguards to reduce them to an acceptable level, or decline or end the work.</li>
<li>Auditors must not take on <strong>management responsibilities</strong>.</li>
<li>Before providing a nonaudit service, the auditor must conclude that management has someone with <strong>suitable skills, knowledge or experience</strong> to oversee it, and document that.</li>
<li>Threats that are significant must be documented, with the safeguards applied.</li>
</ul>

<h2>Employee benefit plans: the Department of Labor</h2>
<p>Large employee benefit plans file an annual report (Form 5500) with the Department of Labor, which generally must include an audit by an independent qualified public accountant. The Department's interpretive bulletin on independence (title 29 of the Code of Federal Regulations, section 2509.75-9) says independence is impaired if, during the period of the engagement or of the financial statements, the accountant or the firm:</p>
<ul>
<li>has or committed to acquire <strong>any direct financial interest, or any material indirect financial interest</strong>, in the plan <strong>or the plan sponsor</strong>;</li>
<li>is connected with the plan or sponsor as a <strong>promoter, underwriter, investment adviser, voting trustee, director, officer or employee</strong>; or</li>
<li>maintains the plan's financial records.</li>
</ul>
<p>Where the AICPA Code is stricter on a point, it still applies.</p>

<div class="callout callout-example"><p><strong>Worked scenario.</strong> A staff auditor on the 401(k) plan audit of Delta Manufacturing owns 20 shares of Delta stock in a personal brokerage account. The holding is trivial in amount, and Delta is the plan sponsor rather than the plan itself. Under the Department of Labor's wording, that doesn't help: any direct financial interest in the plan <em>or the plan sponsor</em> impairs independence, so the auditor must dispose of the shares or come off the engagement.</p></div>

<h2>Side by side</h2>
<table>
<thead><tr><th></th><th>AICPA Code</th><th>SEC and PCAOB</th><th>GAO Yellow Book</th><th>Department of Labor</th></tr></thead>
<tbody>
<tr><td>Applies to</td><td>AICPA members, all attest engagements</td><td>Audits of issuers and broker-dealers</td><td>Government audits and audits of federal awards</td><td>Audits of employee benefit plans filed with the Department</td></tr>
<tr><td>Approach</td><td>Conceptual framework plus specific rules</td><td>Rule-based prohibitions</td><td>Conceptual framework plus specific requirements</td><td>Rule-based list</td></tr>
<tr><td>Bookkeeping for an attest client</td><td>Allowed with safeguards and no management responsibilities</td><td>Prohibited</td><td>Allowed only with safeguards and a capable overseer; certain services prohibited</td><td>Maintaining the plan's records impairs independence</td></tr>
</tbody>
</table>

<p>Study the full topic on the <a href="/cpa/aud/professional-ethics-and-independence">AUD ethics and independence page</a> and see <a href="/blog/single-audit-yellow-book-explained">single audits and the Yellow Book</a>.</p>

${sources([
  ["US Government Accountability Office — Government Auditing Standards (Yellow Book)", "https://www.gao.gov/yellowbook"],
  ["Electronic Code of Federal Regulations — 29 CFR 2509.75-9 (independence of accountant)", "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XXV/subchapter-F/part-2509/section-2509.75-9"],
  ["Electronic Code of Federal Regulations — 17 CFR 210.2-01 (SEC qualifications of accountants)", "https://www.ecfr.gov/current/title-17/section-210.2-01"],
  ["Public Company Accounting Oversight Board — Ethics and independence rules", "https://pcaobus.org/oversight/standards/ethics-independence-rules"],
  ["AICPA & CIMA — Uniform CPA Examination Blueprints", BLUEPRINTS],
])}
`,
  },
  {
    slug: "coso-enterprise-risk-management-esg-cpa-bar",
    title: "COSO Enterprise Risk Management (2017) and ESG Risks for CPA BAR",
    category: "Concepts Explained",
    excerpt:
      "The five components and 20 principles of COSO's 2017 ERM framework, how it differs from the 2004 cube and from internal control, risk responses, and how ESG risks fit in, with exam-style scenarios.",
    crux: [
      "Current framework: COSO's 'Enterprise Risk Management — Integrating with Strategy and Performance' (2017) replaced the 2004 cube that many older notes still teach.",
      "Five components: Governance and culture; strategy and objective-setting; performance; review and revision; information, communication and reporting — with 20 principles.",
      "Risk responses: Accept, avoid, pursue, reduce or share.",
      "ESG: COSO's 2018 guidance runs environmental, social and governance risks through the same five components.",
      "Not internal control: The 2013 internal control framework (5 components, 17 principles) supports ERM but is narrower.",
    ],
    content: `
<p>Business Analysis and Reporting (BAR) Area I lists "risk management" as a topic, and the tasks name the Committee of Sponsoring Organizations of the Treadway Commission (COSO) enterprise risk management (ERM) framework and its use for environmental, social and governance (ESG) risks. Many candidates have studied COSO's <em>internal control</em> framework for Auditing and Attestation and assume ERM is the same thing. It isn't, and older study notes add to the confusion by teaching the superseded 2004 version.</p>

<h2>Which framework is current</h2>
<table>
<thead><tr><th></th><th>ERM 2004 (superseded)</th><th>ERM 2017 (current)</th></tr></thead>
<tbody>
<tr><td>Title</td><td>Enterprise Risk Management — Integrated Framework</td><td>Enterprise Risk Management — Integrating with Strategy and Performance</td></tr>
<tr><td>Structure</td><td>A cube: eight components, four objective categories, entity levels</td><td>Five components and 20 principles</td></tr>
<tr><td>Focus</td><td>Risk as something to control</td><td>Risk as part of setting and carrying out strategy, and of performance</td></tr>
</tbody>
</table>

<h2>The five components and 20 principles</h2>
<ol>
<li><strong>Governance and culture:</strong> exercises board risk oversight; establishes operating structures; defines desired culture; demonstrates commitment to core values; attracts, develops and retains capable individuals.</li>
<li><strong>Strategy and objective-setting:</strong> analyzes business context; defines risk appetite; evaluates alternative strategies; formulates business objectives.</li>
<li><strong>Performance:</strong> identifies risk; assesses severity of risk; prioritizes risks; implements risk responses; develops a portfolio view.</li>
<li><strong>Review and revision:</strong> assesses substantial change; reviews risk and performance; pursues improvement in ERM.</li>
<li><strong>Information, communication and reporting:</strong> leverages information and technology; communicates risk information; reports on risk, culture and performance.</li>
</ol>

<h2>Key terms</h2>
<ul>
<li><strong>Risk appetite:</strong> the types and amount of risk, broadly, that an entity is willing to accept in pursuit of value. Set by management with board oversight.</li>
<li><strong>Tolerance:</strong> the acceptable range of variation in performance around a target (for example, on-time delivery between 95% and 99%).</li>
<li><strong>Severity:</strong> assessed using impact and likelihood, and sometimes speed of onset and persistence.</li>
<li><strong>Portfolio view:</strong> looking at risks together, because some offset and some compound.</li>
</ul>

<h2>The five risk responses</h2>
<table>
<thead><tr><th>Response</th><th>Meaning</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Accept</td><td>Take no action; the risk is within appetite</td><td>Tolerate small foreign exchange swings on minor purchases</td></tr>
<tr><td>Avoid</td><td>Exit the activity that creates the risk</td><td>Withdraw from a market with unstable regulation</td></tr>
<tr><td>Pursue</td><td>Accept more risk to achieve better performance</td><td>Expand into a fast-growing market</td></tr>
<tr><td>Reduce</td><td>Lower likelihood or impact</td><td>Add a second supplier; improve controls</td></tr>
<tr><td>Share</td><td>Transfer part of the risk</td><td>Insurance, hedging, outsourcing, joint ventures</td></tr>
</tbody>
</table>

<h2>ESG risks</h2>
<p>In 2018 COSO and the World Business Council for Sustainable Development published guidance on applying ERM to ESG-related risks. Its message: don't run ESG in a separate silo. Put climate, water, labor practices, community and governance risks through the same five components. The board oversees them; strategy considers them; they are identified and assessed on the same severity scale as financial risks; responses are chosen the same way; and they are reported with other risks.</p>
<div class="callout callout-example"><p><strong>Scenario.</strong> A food company's key growing region faces repeated droughts. Under ERM it would: discuss crop supply at board level (governance), consider the risk when deciding whether to expand a product line (strategy), rate its severity alongside currency and credit risks (performance), respond by diversifying suppliers and buying weather-linked insurance (reduce and share), and report the exposure to the board each quarter (reporting).</p></div>

<h2>ERM versus internal control</h2>
<p>COSO's <em>Internal Control — Integrated Framework</em> (2013) has five components (control environment, risk assessment, control activities, information and communication, monitoring activities) and 17 principles. It is about reliable operations, reporting and compliance. ERM is wider: it covers strategy selection and value creation, and internal control is one part of it.</p>

<h2>Limitations</h2>
<p>ERM gives reasonable, not absolute, assurance. Judgment can be wrong, people make mistakes, controls can be overridden or circumvented by collusion, and costs must be weighed against benefits.</p>

<p>Study the topic on the <a href="/cpa/bar/economic-concepts-and-risk-management">BAR economics, strategy and enterprise risk management page</a> and see <a href="/blog/coso-internal-control-framework">the COSO internal control framework</a>.</p>

${sources([
  ["Committee of Sponsoring Organizations of the Treadway Commission (COSO) — Guidance on enterprise risk management", "https://www.coso.org/"],
  ["AICPA & CIMA — Uniform CPA Examination Blueprints", BLUEPRINTS],
])}
`,
  },
  {
    slug: "supply-demand-elasticity-business-cycle-cpa-bar",
    title: "Supply, Demand, Elasticity and the Business Cycle for CPA BAR and AUD",
    category: "Concepts Explained",
    excerpt:
      "The economics the CPA Exam actually tests: shifts in supply and demand, price elasticity and total revenue, market structures, leading and lagging indicators, inflation and real prices, with worked numbers.",
    crux: [
      "Movement vs shift: A change in a good's own price moves along the demand curve; income, tastes and related prices shift it.",
      "Elasticity and revenue: If demand is elastic, a price rise lowers revenue; if inelastic, it raises revenue.",
      "Midpoint method: Measure each percentage change against the average of the old and new values.",
      "Indicators: Building permits and stock prices lead; payrolls and industrial production coincide; unemployment duration and the prime rate lag.",
      "Inflation: Real price = nominal price ÷ (1 + inflation); unexpected inflation helps fixed-rate borrowers and hurts lenders.",
    ],
    content: `
<p>Economics left the CPA Exam's Business Environment and Concepts section when that section was retired in 2024, but it didn't disappear. The Business Analysis and Reporting (BAR) blueprint asks candidates to determine the effect of supply, demand and elasticity on a product, understand business cycles and indicators, and calculate the effect of inflation. The Auditing and Attestation (AUD) blueprint expects basic economics when the auditor assesses an entity's environment. Here is what you need, without the textbook.</p>

<h2>Demand and supply</h2>
<ul>
<li>Demand slopes down; supply slopes up. Equilibrium is where they cross.</li>
<li>A change in the good's <strong>own price</strong> is a movement along the curve.</li>
<li><strong>Demand shifts</strong> with income, tastes, the prices of substitutes and complements, expectations and the number of buyers.</li>
<li><strong>Supply shifts</strong> with input costs, technology, taxes or subsidies, the number of sellers and expectations.</li>
</ul>
<table>
<thead><tr><th>Event</th><th>Curve</th><th>Price</th><th>Quantity</th></tr></thead>
<tbody>
<tr><td>A popular substitute gets more expensive</td><td>Demand right</td><td>Up</td><td>Up</td></tr>
<tr><td>Incomes fall (normal good)</td><td>Demand left</td><td>Down</td><td>Down</td></tr>
<tr><td>A cheaper production technology</td><td>Supply right</td><td>Down</td><td>Up</td></tr>
<tr><td>Raw material costs jump</td><td>Supply left</td><td>Up</td><td>Down</td></tr>
</tbody>
</table>
<p>A legal <strong>price ceiling</strong> below equilibrium (rent control) creates a shortage. A <strong>price floor</strong> above equilibrium (a minimum wage) creates a surplus.</p>

<h2>Elasticity, with numbers</h2>
<p>Price elasticity of demand = % change in quantity ÷ % change in price. The exam uses the <strong>midpoint method</strong>, so the answer is the same whether the price rises or falls.</p>
<div class="callout callout-example"><p><strong>Worked example.</strong> A gym raises its monthly fee from $40 to $50 and members fall from 2,200 to 1,800.<br>Quantity change = 400 ÷ 2,000 = 20%. Price change = 10 ÷ 45 = 22.2%. Elasticity = 0.9, which is inelastic.<br>Revenue rises from $88,000 to $90,000, as the rule predicts.</p></div>
<table>
<thead><tr><th>Elasticity</th><th>Price up → revenue</th><th>Typical goods</th></tr></thead>
<tbody>
<tr><td>Elastic (&gt;1)</td><td>Down</td><td>Luxuries, goods with close substitutes, big-ticket items</td></tr>
<tr><td>Unit elastic (=1)</td><td>Unchanged</td><td>—</td></tr>
<tr><td>Inelastic (&lt;1)</td><td>Up</td><td>Necessities, medicines, fuel in the short run</td></tr>
</tbody>
</table>
<ul>
<li><strong>Cross elasticity</strong> is positive for substitutes (tea and coffee) and negative for complements (printers and ink).</li>
<li><strong>Income elasticity</strong> is positive for normal goods and negative for inferior goods.</li>
<li>Demand becomes more elastic over time, as buyers find substitutes.</li>
</ul>

<h2>Market structures in one table</h2>
<table>
<thead><tr><th>Structure</th><th>Sellers</th><th>Price setting</th></tr></thead>
<tbody>
<tr><td>Perfect competition</td><td>Many, identical products</td><td>Price taker</td></tr>
<tr><td>Monopolistic competition</td><td>Many, differentiated products</td><td>Some control through branding</td></tr>
<tr><td>Oligopoly</td><td>A few large firms</td><td>Interdependent; watch rivals' prices</td></tr>
<tr><td>Monopoly</td><td>One</td><td>Price maker</td></tr>
</tbody>
</table>
<p>In every structure, profit is maximized where marginal revenue equals marginal cost.</p>

<h2>The business cycle and indicators</h2>
<p>The cycle runs expansion → peak → contraction → trough. Indicators help place the economy on it:</p>
<ul>
<li><strong>Leading</strong> (turn before the economy): stock prices, building permits, new manufacturing orders, initial jobless claims, the gap between long- and short-term interest rates.</li>
<li><strong>Coincident</strong> (move with it): nonfarm payroll employment, industrial production, real personal income, manufacturing and trade sales.</li>
<li><strong>Lagging</strong> (turn after it): average duration of unemployment, the prime rate, consumer price inflation for services, commercial and industrial loans outstanding.</li>
</ul>
<p>The Federal Reserve's main tool is its target for the <strong>federal funds rate</strong>. Raising it cools demand and inflation; cutting it supports growth. Higher rates also push bond prices down.</p>

<h2>Inflation and real values</h2>
<ul>
<li>The consumer price index (CPI) tracks prices urban consumers pay; the producer price index (PPI) tracks prices domestic producers receive. Both come from the US Bureau of Labor Statistics.</li>
<li><strong>Real price</strong> = nominal price ÷ (1 + cumulative inflation). <strong>Real interest rate</strong> ≈ nominal rate − inflation.</li>
<li>Unexpected inflation helps fixed-rate borrowers and hurts lenders and holders of cash.</li>
</ul>
<div class="callout callout-example"><p><strong>Worked example.</strong> A company's bond pays 5% while inflation runs at 3.5%. Its real return is about 1.5%. If inflation unexpectedly rises to 6%, the real return becomes negative (about −1%).</p></div>

<h2>How an auditor uses this</h2>
<p>An auditor who learns that a client's main product faces a new cheaper substitute should expect falling demand and think about slow-moving inventory, receivables from struggling customers, and impairment. Rising interest rates point to covenant pressure and lower fair values of fixed-rate investments.</p>

<p>Study the topic on the <a href="/cpa/bar/economic-concepts-and-risk-management">BAR economics, strategy and enterprise risk management page</a>.</p>

${sources([
  ["US Bureau of Labor Statistics — Consumer Price Index", "https://www.bls.gov/cpi/"],
  ["US Bureau of Labor Statistics — Producer Price Indexes", "https://www.bls.gov/ppi/"],
  ["Board of Governors of the Federal Reserve System — Monetary policy", "https://www.federalreserve.gov/monetarypolicy.htm"],
  ["US Bureau of Economic Analysis — Gross domestic product", "https://www.bea.gov/data/gdp/gross-domestic-product"],
  ["AICPA & CIMA — Uniform CPA Examination Blueprints", BLUEPRINTS],
])}
`,
  },
  {
    slug: "process-costing-equivalent-units-weighted-average-fifo",
    title: "Process Costing and Equivalent Units: Weighted Average vs FIFO (With a Full Example)",
    category: "Concepts Explained",
    excerpt:
      "A step-by-step process costing example for CPA BAR: physical units, equivalent units, cost per equivalent unit and the cost of units transferred out, under both the weighted-average and FIFO methods.",
    crux: [
      "When it's used: Process costing suits continuous production of identical units, such as chemicals, cement or beverages.",
      "Equivalent units: Partly finished units are converted into whole units of work, separately for materials and conversion costs.",
      "Weighted average: Units completed + equivalent units in ending work in process; costs include beginning inventory.",
      "FIFO: Only the work done this period; current costs only.",
      "Spoilage: Normal spoilage stays in product cost; abnormal spoilage is a period loss.",
    ],
    content: `
<p>Process costing appears in the Business Analysis and Reporting (BAR) blueprint alongside job order and activity-based costing. The arithmetic is mechanical once you follow the same four steps every time. This article works one example both ways.</p>

<h2>The four steps</h2>
<ol>
<li>Account for physical units.</li>
<li>Compute equivalent units, separately for materials and for conversion costs (direct labor plus overhead).</li>
<li>Compute cost per equivalent unit.</li>
<li>Assign costs to units transferred out and to ending work in process.</li>
</ol>

<h2>The facts</h2>
<table>
<thead><tr><th>Item</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Beginning work in process</td><td>1,000 units, 60% converted; materials cost $5,000, conversion cost $3,000</td></tr>
<tr><td>Started this month</td><td>9,000 units</td></tr>
<tr><td>Completed and transferred out</td><td>8,000 units</td></tr>
<tr><td>Ending work in process</td><td>2,000 units, 30% converted</td></tr>
<tr><td>Costs added this month</td><td>Materials $45,000; conversion $42,064</td></tr>
</tbody>
</table>
<p>Materials are added at the start of the process, so every unit in process is 100% complete for materials.</p>
<p><strong>Step 1 check:</strong> 1,000 + 9,000 = 10,000 units to account for; 8,000 + 2,000 = 10,000 accounted for.</p>

<h2>Weighted-average method</h2>
<table>
<thead><tr><th></th><th>Materials</th><th>Conversion</th></tr></thead>
<tbody>
<tr><td>Completed and transferred out</td><td>8,000</td><td>8,000</td></tr>
<tr><td>Ending work in process</td><td>2,000 (100%)</td><td>600 (30%)</td></tr>
<tr><td><strong>Equivalent units</strong></td><td><strong>10,000</strong></td><td><strong>8,600</strong></td></tr>
<tr><td>Costs (beginning + added)</td><td>$50,000</td><td>$45,064</td></tr>
<tr><td><strong>Cost per equivalent unit</strong></td><td><strong>$5.00</strong></td><td><strong>$5.24</strong></td></tr>
</tbody>
</table>
<p>Transferred out: 8,000 × ($5.00 + $5.24) = $81,920. Ending work in process: 2,000 × $5.00 + 600 × $5.24 = $13,144. Total $95,064, which equals all costs ($8,000 beginning + $87,064 added).</p>

<h2>First-in, first-out (FIFO) method</h2>
<p>FIFO counts only work done this period. Beginning inventory already had all its materials and 60% of its conversion last month.</p>
<table>
<thead><tr><th></th><th>Materials</th><th>Conversion</th></tr></thead>
<tbody>
<tr><td>Finish beginning work in process</td><td>0</td><td>400 (40% of 1,000)</td></tr>
<tr><td>Started and completed (8,000 − 1,000)</td><td>7,000</td><td>7,000</td></tr>
<tr><td>Ending work in process</td><td>2,000</td><td>600</td></tr>
<tr><td><strong>Equivalent units</strong></td><td><strong>9,000</strong></td><td><strong>8,000</strong></td></tr>
<tr><td>Costs added this period only</td><td>$45,000</td><td>$42,064</td></tr>
<tr><td><strong>Cost per equivalent unit</strong></td><td><strong>$5.00</strong></td><td><strong>$5.258</strong></td></tr>
</tbody>
</table>
<p>Ending work in process: 2,000 × $5.00 + 600 × $5.258 = $13,154.80. Transferred out = total costs $95,064 − $13,154.80 = $81,909.20, which is the beginning cost of $8,000, plus 400 × $5.258 = $2,103.20 to finish those units, plus 7,000 × $10.258 = $71,806 for units started and completed.</p>

<h2>Spotting the difference quickly</h2>
<ul>
<li>FIFO equivalent units = weighted-average equivalent units − equivalent units already in beginning work in process. Here, conversion: 8,600 − 600 = 8,000; materials: 10,000 − 1,000 = 9,000.</li>
<li>With no beginning work in process, the two methods give identical answers.</li>
<li>FIFO is more useful for judging this period's efficiency, because it doesn't blend last period's costs in.</li>
</ul>

<h2>Spoilage</h2>
<p><strong>Normal spoilage</strong> is expected under efficient operations and is included in the cost of good units. <strong>Abnormal spoilage</strong> isn't expected, so it is written off as a loss in the period. Exam questions often give total spoiled units and a normal rate (for example, 2% of good output) and ask for the loss.</p>

<div class="callout callout-tip"><p><strong>Exam pattern.</strong> If materials are added at the <em>end</em> of the process, ending work in process has 0% of materials. Read where in the process each input is added before you compute anything.</p></div>

<p>Study the topic on the <a href="/cpa/bar/managerial-and-cost-accounting">BAR managerial and cost accounting page</a> and see <a href="/blog/cost-accounting-variance-analysis-cpa-bar">cost accounting and variance analysis</a>.</p>

${sources([["AICPA & CIMA — Uniform CPA Examination Blueprints", BLUEPRINTS]])}
`,
  },
  {
    slug: "source-of-income-rules-foreign-tax-credit-cpa-tcp",
    title: "Source of Income Rules and the Foreign Tax Credit Limitation for CPA TCP",
    category: "Tax",
    excerpt:
      "Where US tax law says income comes from, why it matters for the foreign tax credit and for nonresidents, how expenses are allocated, and the 2026 names for the GILTI and FDII regimes.",
    crux: [
      "What TCP tests: The blueprint says international questions focus on income sourcing and allocation, not specific foreign laws or treaties.",
      "Core sourcing rules: Services where performed; interest by the payer's residence; dividends by where the payer is organized; rents and royalties where the property is used.",
      "The credit limit: US tax × foreign-source taxable income ÷ worldwide taxable income, by category; excess carries back 1 year and forward 10.",
      "Allocation matters: Expenses apportioned to foreign-source income shrink the limitation.",
      "New names from 2026: GILTI is now 'net CFC tested income' (40% deduction) and FDII is 'foreign-derived deduction eligible income' (33.34% deduction).",
    ],
    content: `
<p>The Tax Compliance and Planning (TCP) blueprint is specific: international tax questions "focus on general concepts of income sourcing and allocation as opposed to specific foreign laws or treaties". That makes sourcing the core skill. Every number in the foreign tax credit depends on it, and so does the tax on a nonresident.</p>

<h2>Why the source of income matters</h2>
<ul>
<li>US citizens, residents and domestic corporations are taxed on <strong>worldwide income</strong>. To prevent double tax, they may claim a <strong>foreign tax credit</strong>, but only up to the US tax on their <em>foreign-source</em> income.</li>
<li>Nonresident aliens and foreign corporations are taxed only on <strong>US-source income</strong> and income effectively connected with a US trade or business.</li>
</ul>

<h2>The main sourcing rules</h2>
<table>
<thead><tr><th>Income</th><th>Source</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Personal services</td><td>Where performed</td><td>An engineer working three weeks in Pune has foreign-source wages for those days, even if paid by a US employer</td></tr>
<tr><td>Interest</td><td>Residence of the payer</td><td>Interest from a German borrower is foreign-source</td></tr>
<tr><td>Dividends</td><td>Where the paying corporation is organized</td><td>Dividends from a Delaware corporation are US-source</td></tr>
<tr><td>Rents and royalties</td><td>Where the property is located or used</td><td>Royalties for a patent used in India are foreign-source</td></tr>
<tr><td>Sale of real property</td><td>Where the property is located</td><td>Gain on a London flat is foreign-source</td></tr>
<tr><td>Sale of purchased inventory</td><td>Where title passes</td><td>Title passing in Singapore makes the gain foreign-source</td></tr>
<tr><td>Sale of produced inventory</td><td>Where produced</td><td>Goods made in Ohio and sold abroad give US-source income</td></tr>
<tr><td>Sale of other personal property (such as stock)</td><td>Residence of the seller</td><td>A US resident selling foreign shares has US-source gain</td></tr>
</tbody>
</table>

<h2>Allocation and apportionment of deductions</h2>
<p>Taxable income from each source is gross income minus the deductions that relate to it. Expenses directly tied to income (such as the cost of a foreign rental property) follow that income. Expenses that support everything, such as interest and research costs, are apportioned under the regulations. Apportioning more expense to foreign-source income lowers foreign-source taxable income and therefore the credit limitation.</p>

<h2>The foreign tax credit limitation</h2>
<p><strong>Limitation = US tax before credits × (foreign-source taxable income ÷ worldwide taxable income)</strong>, computed separately for each category (basket) of income, such as general and passive income.</p>
<div class="callout callout-example"><p><strong>Worked example.</strong> A US corporation has worldwide taxable income of $2,000,000, of which $500,000 is foreign-source general-category income. US tax before credits is $420,000 (21%). It paid $130,000 of foreign income tax on that income.<br>Limitation = $420,000 × $500,000 ÷ $2,000,000 = $105,000.<br>Credit this year: $105,000. Excess of $25,000 carries back 1 year and forward 10 years.<br>If the company had apportioned another $100,000 of interest expense to foreign-source income, the limitation would fall to $420,000 × $400,000 ÷ $2,000,000 = $84,000.</p></div>
<p>A taxpayer can deduct foreign taxes instead of crediting them, but must choose one method for all foreign taxes in a year. The credit is usually worth more.</p>

<h2>2026 names for the international regimes</h2>
<p>The 2025 budget reconciliation act (Public Law 119-21) amended these rules for tax years beginning after December 31, 2025. You won't be asked to compute them in TCP, but the old names are still in many books, so know the new ones:</p>
<table>
<thead><tr><th>Before 2026</th><th>From 2026</th><th>Section 250 deduction</th><th>Effective rate at 21% (our arithmetic)</th></tr></thead>
<tbody>
<tr><td>Global intangible low-taxed income (GILTI)</td><td><strong>Net controlled foreign corporation (CFC) tested income</strong>, with no deemed return on tangible assets</td><td>40%</td><td>About 12.6%</td></tr>
<tr><td>Foreign-derived intangible income (FDII)</td><td><strong>Foreign-derived deduction eligible income</strong></td><td>33.34%</td><td>About 14.0%</td></tr>
<tr><td>Base erosion and anti-abuse tax</td><td>Same name</td><td>Rate 10.5%</td><td>—</td></tr>
</tbody>
</table>
<p>The deemed-paid foreign tax credit on tested income also rose from 80% to 90% of the foreign taxes. Rates and percentages like these are not tested in TCP, which says candidates won't be tested on specific rate percentages; the concepts are.</p>

<div class="callout callout-tip"><p><strong>Exam pattern.</strong> A question describes a mix of income (wages earned abroad, interest from a foreign borrower, a gain on US stock) and asks which items increase the foreign tax credit limitation. Source each item first; only foreign-source items count.</p></div>

<p>Study the topic on the <a href="/cpa/tcp/multi-jurisdictional-and-international-basics">TCP multi-jurisdictional and international page</a>.</p>

${sources([
  ["Legal Information Institute (Cornell) — 26 U.S. Code § 861, income from sources within the United States", "https://www.law.cornell.edu/uscode/text/26/861"],
  ["Legal Information Institute (Cornell) — 26 U.S. Code § 904, limitation on credit", "https://www.law.cornell.edu/uscode/text/26/904"],
  ["Legal Information Institute (Cornell) — 26 U.S. Code § 250, foreign-derived deduction eligible income and net CFC tested income", "https://www.law.cornell.edu/uscode/text/26/250"],
  ["Legal Information Institute (Cornell) — 26 U.S. Code § 951A, net CFC tested income", "https://www.law.cornell.edu/uscode/text/26/951A"],
  ["Legal Information Institute (Cornell) — 26 U.S. Code § 59A, base erosion and anti-abuse tax", "https://www.law.cornell.edu/uscode/text/26/59A"],
  ["Internal Revenue Service — Foreign tax credit", "https://www.irs.gov/individuals/international-taxpayers/foreign-tax-credit"],
  ["AICPA & CIMA — Uniform CPA Examination Blueprints", BLUEPRINTS],
])}
`,
  },
  {
    slug: "cis-critical-security-controls-v8-1-cpa-isc",
    title: "CIS Critical Security Controls v8.1 for CPA ISC: The 18 Controls and Implementation Groups",
    category: "Information Systems",
    excerpt:
      "The ISC blueprint names CIS Controls version 8.1. Here are the 18 controls, the three Implementation Groups, what changed in 8.1, and how CIS compares with NIST CSF 2.0, COBIT 2019 and ISO 27001.",
    crux: [
      "What it is: A prioritized set of cybersecurity safeguards from the Center for Internet Security, a nonprofit; version 8.1 is the one the ISC blueprint names.",
      "Structure: 18 controls, each broken into specific safeguards.",
      "Implementation Groups: IG1 is essential cyber hygiene for every organization; IG2 and IG3 add safeguards as complexity and risk grow.",
      "What 8.1 changed: It added a 'Govern' security function to line up with NIST CSF 2.0.",
      "Not a law: Like NIST CSF and COBIT, CIS Controls are voluntary frameworks, not regulations.",
    ],
    content: `
<p>The Information Systems and Controls (ISC) blueprint lists the Center for Internet Security (CIS) Critical Security Controls, version 8.1, among its references, next to the National Institute of Standards and Technology (NIST) Cybersecurity Framework (CSF) and Control Objectives for Information and Related Technologies (COBIT) 2019. Questions usually test what each framework is for and which control addresses a described weakness.</p>

<h2>What the CIS Controls are</h2>
<p>CIS is a nonprofit. Its controls are a prioritized, practical list of things an organization should do to defend against the most common attacks. Each control is broken into <strong>safeguards</strong>: specific actions such as "maintain a detailed enterprise asset inventory" or "use multi-factor authentication for externally exposed applications".</p>

<h2>The 18 controls</h2>
<ol>
<li>Inventory and control of enterprise assets</li>
<li>Inventory and control of software assets</li>
<li>Data protection</li>
<li>Secure configuration of enterprise assets and software</li>
<li>Account management</li>
<li>Access control management</li>
<li>Continuous vulnerability management</li>
<li>Audit log management</li>
<li>Email and web browser protections</li>
<li>Malware defenses</li>
<li>Data recovery</li>
<li>Network infrastructure management</li>
<li>Network monitoring and defense</li>
<li>Security awareness and skills training</li>
<li>Service provider management</li>
<li>Application software security</li>
<li>Incident response management</li>
<li>Penetration testing</li>
</ol>
<p>The order is deliberate: you can't protect assets you don't know you have, so inventories come first.</p>

<h2>Implementation Groups</h2>
<table>
<thead><tr><th>Group</th><th>For</th><th>Focus</th></tr></thead>
<tbody>
<tr><td>Implementation Group 1 (IG1)</td><td>Every organization, including small ones with limited IT staff</td><td>Essential cyber hygiene: a minimum set of safeguards against common, non-targeted attacks</td></tr>
<tr><td>Implementation Group 2 (IG2)</td><td>Organizations with IT staff, multiple departments and some sensitive data</td><td>IG1 plus safeguards for greater complexity</td></tr>
<tr><td>Implementation Group 3 (IG3)</td><td>Organizations with security specialists and highly sensitive data or regulatory exposure</td><td>IG1 and IG2 plus safeguards against sophisticated attacks</td></tr>
</tbody>
</table>
<p>The groups are cumulative: an IG3 organization applies every safeguard.</p>

<h2>What changed in version 8.1</h2>
<p>Version 8.1 is an iterative update to version 8. Its main change is a new <strong>Govern</strong> security function, matching the Govern function that NIST added in CSF 2.0, and a realignment of the controls' mapping to the CSF 2.0 functions. It also refined definitions and safeguard descriptions.</p>

<h2>How CIS compares with other frameworks</h2>
<table>
<thead><tr><th>Framework</th><th>Who issues it</th><th>What it is</th></tr></thead>
<tbody>
<tr><td>CIS Controls v8.1</td><td>Center for Internet Security (nonprofit)</td><td>A prioritized list of specific security safeguards</td></tr>
<tr><td>NIST CSF 2.0</td><td>US National Institute of Standards and Technology</td><td>An outcome-based framework with six functions (Govern, Identify, Protect, Detect, Respond, Recover), tiers (Partial, Risk Informed, Repeatable, Adaptive) and profiles</td></tr>
<tr><td>NIST Special Publication 800-53</td><td>NIST</td><td>A detailed catalog of security and privacy controls, required for US federal systems</td></tr>
<tr><td>COBIT 2019</td><td>ISACA</td><td>A framework for governance and management of enterprise information and technology</td></tr>
<tr><td>ISO/IEC 27001</td><td>International Organization for Standardization and International Electrotechnical Commission</td><td>Requirements for an information security management system; organizations can be certified</td></tr>
</tbody>
</table>

<div class="callout callout-example"><p><strong>Scenario.</strong> An auditor finds that a company can't produce a list of the laptops and servers on its network, and several unmanaged devices connect every day. The first CIS control the company is failing is <strong>Control 1, inventory and control of enterprise assets</strong>, an IG1 safeguard area. Fixing vulnerability scanning (Control 7) first would miss the devices nobody knows about.</p></div>

<div class="callout callout-tip"><p><strong>Exam pattern.</strong> If a question asks which framework gives a small organization a prioritized starting set of technical safeguards, the answer is CIS Implementation Group 1. If it asks about governance objectives for enterprise IT, think COBIT. If it asks about functions and maturity tiers, think NIST CSF.</p></div>

<p>Study the topic on the <a href="/cpa/isc/security-fundamentals">ISC information security page</a> and see <a href="/blog/cybersecurity-risks-controls-cpa-isc">cybersecurity risks and controls</a>.</p>

${sources([
  ["Center for Internet Security — CIS Critical Security Controls", "https://www.cisecurity.org/controls"],
  ["Center for Internet Security — CIS Controls version 8.1", "https://www.cisecurity.org/controls/v8-1"],
  ["National Institute of Standards and Technology — Cybersecurity Framework", "https://www.nist.gov/cyberframework"],
  ["AICPA & CIMA — Uniform CPA Examination Blueprints", BLUEPRINTS],
])}
`,
  },
];
