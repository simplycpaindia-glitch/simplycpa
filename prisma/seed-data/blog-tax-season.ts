import type { BlogSeed } from "./blog";
import { sources } from "./blog-keywords";

/**
 * Tax-season pack (deploy 6 of the December 2026 plan), written for the 2027 filing season
 * (tax year 2026 returns). Every figure is from IRS pages read on 30 November 2026. When the
 * IRS publishes tax year 2027 figures, update these posts rather than adding new ones.
 */

const IRS_WFTC = "https://www.irs.gov/newsroom/working-families-tax-cuts-individuals-and-workers";
const IRS_RP_25_32 = "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf";
const IRS_PUB505 = "https://www.irs.gov/publications/p505";
const IRS_PAY_ON_TIME = "https://www.irs.gov/payments/pay-taxes-on-time";
const IRS_W4 = "https://www.irs.gov/pub/irs-pdf/fw4.pdf";
const IRS_W4_ESTIMATOR = "https://www.irs.gov/newsroom/updated-tax-withholding-estimator-lets-millions-of-taxpayers-take-one-big-beautiful-bill-changes-into-account-when-calculating-their-withholding";
const IRS_PUB15T = "https://www.irs.gov/publications/p15t";
const IRS_1099_REQUIRED = "https://www.irs.gov/businesses/small-businesses-self-employed/am-i-required-to-file-a-form-1099-or-other-information-return";
const IRS_1099K_FAQ = "https://www.irs.gov/newsroom/form-1099-k-faqs-third-party-filers-of-form-1099-k";
const IRS_CONTRACTOR = "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee";

export const taxSeasonPosts: BlogSeed[] = [
  {
    slug: "tax-brackets-2026",
    title: "2026 Federal Tax Brackets and Standard Deduction (for Returns Filed in 2027)",
    category: "Tax",
    excerpt:
      "The seven 2026 federal income tax brackets for single and joint filers, the 2026 standard deduction, and a worked example of how marginal rates work, from the IRS's own figures.",
    crux: [
      "Seven rates: 10%, 12%, 22%, 24%, 32%, 35% and 37%, made permanent by the 2025 tax law.",
      "Top bracket: 37% applies to taxable income over $640,600 (single) or $768,700 (married filing jointly).",
      "Standard deduction: $16,100 single or married filing separately, $32,200 married filing jointly, $24,150 head of household.",
      "Marginal vs effective: Each rate applies only to the income inside its band, so your average rate is always lower than your top rate.",
      "When it applies: Income earned in 2026, reported on returns filed in early 2027.",
    ],
    content: `
<p>These are the federal income tax brackets and standard deduction for <strong>tax year 2026</strong>: income earned during 2026 and reported on returns filed in early 2027. The 2025 tax law, called the One Big Beautiful Bill Act and now described by the Internal Revenue Service (IRS) as the Working Families Tax Cuts, made the seven-rate structure permanent.</p>

<h2>2026 tax brackets</h2>
<table>
<thead><tr><th>Rate</th><th>Single: taxable income over</th><th>Married filing jointly: taxable income over</th></tr></thead>
<tbody>
<tr><td>10%</td><td>$0</td><td>$0</td></tr>
<tr><td>12%</td><td>$12,400</td><td>$24,800</td></tr>
<tr><td>22%</td><td>$50,400</td><td>$100,800</td></tr>
<tr><td>24%</td><td>$105,700</td><td>$211,400</td></tr>
<tr><td>32%</td><td>$201,775</td><td>$403,550</td></tr>
<tr><td>35%</td><td>$256,225</td><td>$512,450</td></tr>
<tr><td>37%</td><td>$640,600</td><td>$768,700</td></tr>
</tbody>
</table>
<p>Head of household and married filing separately have their own thresholds, published in the IRS revenue procedure linked below.</p>

<h2>2026 standard deduction</h2>
<table>
<thead><tr><th>Filing status</th><th>Standard deduction</th></tr></thead>
<tbody>
<tr><td>Single or married filing separately</td><td>$16,100</td></tr>
<tr><td>Married filing jointly or qualifying surviving spouse</td><td>$32,200</td></tr>
<tr><td>Head of household</td><td>$24,150</td></tr>
</tbody>
</table>
<p>People aged 65 or over or blind get an additional standard deduction, and for 2025 to 2028 taxpayers aged 65 and over can also claim the separate $6,000 senior deduction. See <a href="/blog/one-big-beautiful-bill-tax-changes-explained">the 2025 tax law explained</a>.</p>

<h2>How marginal rates work: an example</h2>
<p>A single filer earns $76,100 of wages and takes the standard deduction, so taxable income is $76,100 − $16,100 = $60,000.</p>
<table>
<thead><tr><th>Band</th><th>Income in band</th><th>Rate</th><th>Tax</th></tr></thead>
<tbody>
<tr><td>$0 – $12,400</td><td>$12,400</td><td>10%</td><td>$1,240</td></tr>
<tr><td>$12,400 – $50,400</td><td>$38,000</td><td>12%</td><td>$4,560</td></tr>
<tr><td>$50,400 – $60,000</td><td>$9,600</td><td>22%</td><td>$2,112</td></tr>
<tr><td><strong>Total</strong></td><td><strong>$60,000</strong></td><td></td><td><strong>$7,912</strong></td></tr>
</tbody>
</table>
<p>The top (marginal) rate is 22%, but the average rate on taxable income is $7,912 ÷ $60,000 = 13.2%. A raise that moves you into a higher bracket only taxes the extra dollars at the higher rate. Credits then reduce the tax itself; see <a href="/blog/tax-credits-vs-tax-deductions">credits vs deductions</a>.</p>

<h2>From income to tax, step by step</h2>
<ol>
<li>Total income, minus adjustments, gives adjusted gross income (AGI).</li>
<li>AGI minus the standard or itemized deduction (and deductions such as qualified business income, tips or overtime) gives taxable income.</li>
<li>Apply the brackets above; capital gains and qualified dividends use separate rates.</li>
<li>Subtract credits, add other taxes such as self-employment tax.</li>
</ol>
<p>The full walk-through is in <a href="/blog/agi-taxable-income-tax-liability-explained">AGI, taxable income and tax liability</a>. Filing dates for these returns are in <a href="/blog/tax-deadlines-2027">tax deadlines for the 2027 filing season</a>.</p>

${sources([
  ["IRS: Working Families Tax Cuts, provisions for individuals and workers (2026 rates)", IRS_WFTC],
  ["IRS: Revenue Procedure 2025-32 (2026 inflation adjustments)", IRS_RP_25_32],
])}
`,
  },
  {
    slug: "tax-deadlines-2027",
    title: "Tax Deadlines for the 2027 Filing Season (2026 Returns)",
    category: "Tax",
    excerpt:
      "The key federal dates for 2026 tax returns: W-2 and 1099 deadlines, the last 2026 estimated payment, the April 15, 2027 filing deadline and the October extension, from IRS sources.",
    crux: [
      "Filing deadline: Thursday 15 April 2027 for 2026 individual returns.",
      "Extension: Moves filing to 15 October 2027, but any tax owed is still due on 15 April.",
      "Last 2026 estimated payment: 15 January 2027, or skip it by filing and paying in full by 1 February 2027.",
      "W-2s and 1099-NECs: Due 1 February 2027, because 31 January 2027 is a Sunday.",
      "Opening day: The IRS announces when it starts accepting returns, usually in January.",
    ],
    content: `
<p>These are the main federal dates for the 2027 filing season, when individuals file returns for income earned in 2026. States set their own deadlines, which often but not always match the federal ones.</p>

<h2>Key dates</h2>
<table>
<thead><tr><th>Date</th><th>What's due</th></tr></thead>
<tbody>
<tr><td>Friday 15 January 2027</td><td>Fourth (final) estimated tax payment for 2026</td></tr>
<tr><td>Monday 1 February 2027</td><td>Employers give employees Form W-2; payers file Form 1099-NEC with the IRS. (The usual 31 January date falls on a Sunday.)</td></tr>
<tr><td>Monday 1 February 2027</td><td>File your 2026 return and pay in full by this date and you can skip the 15 January estimated payment</td></tr>
<tr><td>Thursday 15 April 2027</td><td>2026 individual returns due, and any tax owed. Last day to request an extension</td></tr>
<tr><td>Friday 15 October 2027</td><td>Extended 2026 returns due</td></tr>
</tbody>
</table>
<p>The IRS announces the date it starts accepting 2026 returns, usually in January. Taxpayers in federally declared disaster areas may get later dates; the IRS publishes those separately.</p>

<h2>An extension is for filing, not paying</h2>
<p>An extension gives you until October to file, but tax owed is still due on 15 April. Interest and late-payment penalties run on anything unpaid after that, so estimate and pay what you owe with the extension request.</p>

<h2>Estimated tax payments</h2>
<p>If you have income without withholding (self-employment, investments, rental income), you generally pay estimated tax in four instalments. The final 2026 instalment is due on 15 January 2027. Farmers and fishermen have different rules. Publication 505 and Form 1040-ES give the dates and the safe-harbour rules for avoiding an underpayment penalty.</p>

<h2>Getting ready</h2>
<ul>
<li>Check your 2026 bracket and standard deduction: <a href="/blog/tax-brackets-2026">2026 tax brackets</a>.</li>
<li>Look out for new 2026 deductions for tips, overtime, seniors and car loan interest: <a href="/blog/one-big-beautiful-bill-tax-changes-explained">the 2025 tax law explained</a>.</li>
<li>If you were paid as a contractor, expect a 1099 rather than a W-2: <a href="/blog/form-1099-vs-w-2">1099 vs W-2</a>.</li>
<li>Adjust withholding for 2027 early in the year: <a href="/blog/form-w-4-explained">Form W-4 explained</a>.</li>
</ul>

${sources([
  ["IRS: Pay taxes on time", IRS_PAY_ON_TIME],
  ["IRS: Publication 505, Tax Withholding and Estimated Tax", IRS_PUB505],
  ["IRS: Am I required to file a Form 1099 or other information return?", IRS_1099_REQUIRED],
])}
`,
  },
  {
    slug: "form-w-4-explained",
    title: "Form W-4 Explained: How to Fill It Out (2026 Version)",
    category: "Tax",
    excerpt:
      "What each step of Form W-4 does, when to file a new one, and what changed for 2026: room for the new tips and overtime deductions and a new checkbox for claiming exemption from withholding.",
    crux: [
      "Purpose: Form W-4 tells your employer how much federal income tax to withhold from your pay.",
      "Five steps: Personal details and filing status; multiple jobs; dependents and credits; other adjustments; signature. Only steps 1 and 5 are required.",
      "2026 changes: Step 4(b) now lets you account for the new deductions for qualified tips and overtime, and there's a new checkbox to claim exemption from withholding.",
      "When to update: After a new job, marriage, a child, a big change in income, or to reflect new deductions.",
      "Tool: The IRS Tax Withholding Estimator reflects the 2025 law changes.",
    ],
    content: `
<p>Form W-4, the Employee's Withholding Certificate, decides how much federal income tax comes out of each paycheck. Get it wrong and you either owe money in April or lend the government money interest-free all year. The form was redesigned in 2020 (there are no more "allowances"), and the 2026 version adds room for the new deductions from the 2025 tax law.</p>

<h2>The five steps</h2>
<table>
<thead><tr><th>Step</th><th>What it does</th><th>Who needs it</th></tr></thead>
<tbody>
<tr><td>1. Personal information</td><td>Name, address, Social Security number and filing status</td><td>Everyone</td></tr>
<tr><td>2. Multiple jobs or spouse works</td><td>Increases withholding when the household has more than one income, so the combined income is taxed at the right bracket</td><td>Anyone with two jobs, or a working spouse on a joint return</td></tr>
<tr><td>3. Claim dependents and other credits</td><td>Reduces withholding for the child tax credit and other credits</td><td>Parents and others expecting credits</td></tr>
<tr><td>4. Other adjustments</td><td>(a) other income not subject to withholding; (b) deductions beyond the standard deduction; (c) extra tax to withhold each pay period</td><td>Optional</td></tr>
<tr><td>5. Sign</td><td>Certifies the form</td><td>Everyone</td></tr>
</tbody>
</table>
<p>If you complete only steps 1 and 5, your employer withholds as if you were single (or married, if you choose that status) with one job and the standard deduction.</p>

<h2>What changed for 2026</h2>
<ul>
<li><strong>Tips and overtime in Step 4(b).</strong> The deductions worksheet lets you include an estimate of qualified tips and qualified overtime pay, so less is withheld. Qualified overtime is only the premium part required by the Fair Labor Standards Act (FLSA), such as the "half" in time-and-a-half. The deductions are capped ($25,000 for tips; $12,500 for overtime, or $25,000 on a joint return) and phase down above $150,000 of modified adjusted gross income ($300,000 joint).</li>
<li><strong>Exemption checkbox.</strong> A new checkbox below Step 4(c) is where an employee who qualifies claims exemption from federal income tax withholding.</li>
<li>Tips and overtime are still subject to Social Security and Medicare taxes; the new deductions only affect income tax.</li>
</ul>

<h2>When to file a new W-4</h2>
<ul>
<li>Starting a new job (required).</li>
<li>Marriage, divorce, or a new child.</li>
<li>Taking a second job, or a spouse starting work.</li>
<li>Large changes in income, or if you owed a lot or got a very large refund last year.</li>
<li>To reflect new deductions such as tips or overtime. A change made partway through the year should be revisited with a fresh form in January.</li>
</ul>

<h2>The quickest accurate method</h2>
<p>The IRS's Tax Withholding Estimator asks about your income, credits and deductions and tells you what to enter on each step. It has been updated for the 2025 law changes. Have a recent pay slip and last year's return to hand.</p>
<p>How employers turn the form into withholding is set out in IRS Publication 15-T. For the employer's side of payroll, see <a href="/blog/payroll-journal-entries">payroll journal entries</a>. Related: <a href="/blog/tax-brackets-2026">2026 tax brackets</a> and <a href="/blog/filing-status-standard-deduction-cpa-reg">filing status and the standard deduction</a>.</p>

${sources([
  ["IRS: 2026 Form W-4", IRS_W4],
  ["IRS: Updated Tax Withholding Estimator reflects the One, Big, Beautiful Bill changes", IRS_W4_ESTIMATOR],
  ["IRS: Publication 15-T, Federal Income Tax Withholding Methods", IRS_PUB15T],
])}
`,
  },
  {
    slug: "form-1099-vs-w-2",
    title: "1099 vs W-2: Contractor vs Employee, Taxes and the New 2026 Thresholds",
    category: "Tax",
    excerpt:
      "The difference between being paid on a W-2 and a 1099, how the IRS decides who is an employee, what self-employment tax means, and the new $2,000 Form 1099-NEC threshold for payments from 2026.",
    crux: [
      "W-2: For employees. The employer withholds income tax and the employee's Social Security and Medicare, and pays its own share.",
      "1099-NEC: For independent contractors. Nothing is withheld; the contractor pays income tax and self-employment tax, usually through estimated payments.",
      "Who is an employee: The IRS looks at behavioural control, financial control and the relationship, not the label in the contract.",
      "New threshold: For payments made after 31 December 2025, a Form 1099-NEC or 1099-MISC is required once payments to a recipient reach $2,000 (it was $600).",
      "Payment apps: Form 1099-K is required only above $20,000 and more than 200 transactions, after the 2025 law restored that rule.",
    ],
    content: `
<p>"Are you W-2 or 1099?" is a question about how you are paid and, more importantly, who handles the tax. The two forms reflect two different legal relationships: employee and independent contractor.</p>

<h2>Side by side</h2>
<table>
<thead><tr><th></th><th>W-2 employee</th><th>1099 independent contractor</th></tr></thead>
<tbody>
<tr><td>Income tax</td><td>Withheld by the employer</td><td>Paid by the contractor, usually through estimated payments</td></tr>
<tr><td>Social Security and Medicare</td><td>Split: the employee pays half through withholding, the employer pays half</td><td>The contractor pays both halves as self-employment tax</td></tr>
<tr><td>Unemployment taxes</td><td>Paid by the employer</td><td>None</td></tr>
<tr><td>Business expenses</td><td>Generally not deductible by the employee</td><td>Deductible against business income on Schedule C</td></tr>
<tr><td>Benefits</td><td>Often: health insurance, retirement plan, paid leave</td><td>None from the client</td></tr>
<tr><td>Form received</td><td>Form W-2, by 1 February 2027 for 2026 pay</td><td>Form 1099-NEC, by 1 February 2027 for 2026 payments of $2,000 or more</td></tr>
</tbody>
</table>

<h2>Self-employment tax</h2>
<p>Employees and employers each pay Social Security tax (6.2% up to the annual wage base) and Medicare tax (1.45%). A self-employed person pays both shares: 15.3% on net self-employment earnings up to the wage base, and 2.9% Medicare above it. Half of the self-employment tax is deductible in arriving at adjusted gross income. Contractors also don't have income tax withheld, so most need to make quarterly estimated payments; see <a href="/blog/tax-deadlines-2027">tax deadlines</a>.</p>

<h2>Who is an employee? The IRS test</h2>
<p>The contract's label doesn't decide it. The IRS looks at the whole relationship under three headings:</p>
<ol>
<li><strong>Behavioural control:</strong> does the business control or have the right to control what the worker does and how?</li>
<li><strong>Financial control:</strong> does the business control the business side of the job: how the worker is paid, whether expenses are reimbursed, who provides tools?</li>
<li><strong>Relationship:</strong> are there written contracts, benefits, an expectation that the work will continue, and is the work a key part of the business?</li>
</ol>
<p>Misclassifying an employee as a contractor can leave the business liable for the unpaid employment taxes, plus penalties.</p>

<h2>The 2026 reporting thresholds</h2>
<ul>
<li><strong>Form 1099-NEC and 1099-MISC:</strong> for payments made after 31 December 2025, the threshold is <strong>$2,000</strong> to a recipient in the year, up from $600, and it will be adjusted for inflation after 2026. The same threshold now applies for backup withholding.</li>
<li><strong>Form 1099-K (payment apps and marketplaces):</strong> third-party settlement organisations file only when payments to a payee exceed <strong>$20,000</strong> and the number of transactions exceeds <strong>200</strong>. Payment card transactions have no threshold.</li>
<li>Below these thresholds, the income is still taxable. The form is only a report.</li>
</ul>

<h2>For accounting students</h2>
<p>Worker classification, self-employment tax and information returns are tested in the CPA Exam's REG section: see the <a href="/cpa/reg">REG topics</a>. The employer's entries for W-2 staff are in <a href="/blog/payroll-journal-entries">payroll journal entries</a>.</p>

${sources([
  ["IRS: Am I required to file a Form 1099 or other information return?", IRS_1099_REQUIRED],
  ["IRS: Form 1099-K FAQs for third-party filers", IRS_1099K_FAQ],
  ["IRS: Independent contractor (self-employed) or employee?", IRS_CONTRACTOR],
])}
`,
  },
];
