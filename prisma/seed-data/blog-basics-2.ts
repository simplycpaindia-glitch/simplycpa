import type { BlogSeed } from "./blog";
import { sources } from "./blog-keywords";

/**
 * Accounting Basics, part 2 (deploy 3 of the December 2026 plan): the rest of the beginner
 * cluster around /blog/accounting-for-beginners-complete-guide. Official sources only.
 */

const IRS_PUB15 = "https://www.irs.gov/publications/p15";
const SSA_WAGE_BASE = "https://www.ssa.gov/oact/cola/cbb.html";
const FASB_CONCEPTS = "https://www.fasb.org/standards/concepts-statements";

const HUB = `<p class="text-sm"><em>Part of our free <a href="/blog/accounting-for-beginners-complete-guide">accounting for beginners</a> series.</em></p>`;

export const basicsPosts2: BlogSeed[] = [
  {
    slug: "accounting-cycle-steps",
    title: "The Accounting Cycle: 8 Steps From Transaction to Financial Statements",
    category: "Accounting Basics",
    excerpt:
      "The eight steps every business repeats each period, from analysing a transaction to closing the books, with what happens at each step and where beginners go wrong.",
    crux: [
      "What it is: The sequence of steps that turns individual transactions into financial statements, repeated every period.",
      "During the period: Analyse transactions, journalize them and post them to the ledger.",
      "At period end: Prepare a trial balance, record adjusting entries, prepare an adjusted trial balance and the financial statements.",
      "To finish: Close the temporary accounts and, optionally, prepare a post-closing trial balance.",
      "Software: Accounting systems automate posting and closing, but the logic is the same.",
    ],
    content: `
${HUB}
<p>Every set of financial statements, from a corner shop's to a multinational's, comes out of the same repeating loop. Knowing the loop tells you where any number came from and where an error could have crept in.</p>

<h2>The eight steps</h2>
<table>
<thead><tr><th>#</th><th>Step</th><th>What happens</th><th>Lesson</th></tr></thead>
<tbody>
<tr><td>1</td><td>Analyse transactions</td><td>Decide which accounts a source document (invoice, receipt, bank statement) affects, and by how much</td><td><a href="/blog/accounting-equation-explained">Accounting equation</a></td></tr>
<tr><td>2</td><td>Journalize</td><td>Record each transaction as a journal entry with equal debits and credits</td><td><a href="/blog/journal-entries-examples">Journal entries</a></td></tr>
<tr><td>3</td><td>Post to the ledger</td><td>Copy each journal line to its account so every account has a running balance</td><td><a href="/blog/t-accounts-explained">T-accounts</a></td></tr>
<tr><td>4</td><td>Unadjusted trial balance</td><td>List every balance and check debits equal credits</td><td><a href="/blog/trial-balance-explained">Trial balance</a></td></tr>
<tr><td>5</td><td>Adjusting entries</td><td>Record accruals, deferrals, depreciation and estimates</td><td><a href="/blog/adjusting-entries-explained">Adjusting entries</a></td></tr>
<tr><td>6</td><td>Adjusted trial balance</td><td>List balances again after adjustments</td><td><a href="/blog/trial-balance-explained">Trial balance</a></td></tr>
<tr><td>7</td><td>Financial statements</td><td>Income statement, statement of changes in equity, balance sheet, statement of cash flows</td><td><a href="/blog/how-financial-statements-connect">How the statements connect</a></td></tr>
<tr><td>8</td><td>Close the books</td><td>Reset revenue, expense and dividend accounts to zero; move the profit to retained earnings</td><td><a href="/blog/closing-entries-explained">Closing entries</a></td></tr>
</tbody>
</table>
<p>Many textbooks add a ninth step, the post-closing trial balance, and some add optional reversing entries at the start of the next period. Neither changes the results.</p>

<h2>Which steps happen when</h2>
<ul>
<li><strong>Every day:</strong> steps 1 to 3. Most businesses record sales, purchases and payments as they happen.</li>
<li><strong>Month-end:</strong> steps 4 to 7 for management accounts. Many companies "close" monthly without resetting revenue and expenses to zero; software keeps period totals instead.</li>
<li><strong>Year-end:</strong> all eight, plus the audit if one is required.</li>
</ul>

<h2>Where errors usually start</h2>
<ul>
<li><strong>Step 1:</strong> recording a capital purchase as an expense, or a customer's advance as revenue.</li>
<li><strong>Step 3:</strong> posting to the wrong account. The trial balance still balances, so it isn't caught at step 4.</li>
<li><strong>Step 5:</strong> missing an accrual, which misstates profit for two periods: the one it belongs to and the one it lands in.</li>
</ul>

<h2>The cycle in accounting software</h2>
<p>Software merges steps 2 and 3 (an entry is posted the moment it is saved), produces trial balances and statements on demand, and closes the year with one command. What it can't do is step 1 and step 5: deciding what a transaction is and what needs adjusting. Those are the judgement steps, and they are what accounting exams test.</p>

${sources([["FASB: Concepts Statements (the conceptual framework)", FASB_CONCEPTS]])}
`,
  },
  {
    slug: "t-accounts-explained",
    title: "T-Accounts Explained: How to Post Entries and Find Balances (With Examples)",
    category: "Accounting Basics",
    excerpt:
      "What a T-account is, how to post journal entries to one, how to work out the balance, and how T-accounts help solve exam questions where one figure is missing.",
    crux: [
      "What it is: A simple drawing of a ledger account: debits on the left, credits on the right.",
      "Posting: Each line of a journal entry goes to the matching side of its account's T.",
      "Balance: Add each side; the difference is the balance, shown on the larger side.",
      "Exam use: When one figure is missing (purchases, collections, write-offs), a T-account with the opening and closing balances solves it.",
      "Normal balance: Assets and expenses usually have debit balances; liabilities, equity and revenue credit balances.",
    ],
    content: `
${HUB}
<p>A T-account is a ledger account drawn as a capital T: the account name on top, debits on the left, credits on the right. Accountants still sketch them on paper to think through tricky transactions, and they are the fastest way to answer many exam questions.</p>

<h2>Posting to a T-account</h2>
<p>Three entries from <a href="/blog/journal-entries-examples">our journal entry examples</a>: owners invest $50,000; the business pays $12,000 of rent in advance; it collects $5,500 from customers. The Cash T-account looks like this:</p>
<table>
<thead><tr><th colspan="2">Cash</th></tr><tr><th>Debit</th><th>Credit</th></tr></thead>
<tbody>
<tr><td>50,000 (owners invest)</td><td>12,000 (prepaid rent)</td></tr>
<tr><td>5,500 (collections)</td><td></td></tr>
<tr><td><strong>Balance 43,500</strong></td><td></td></tr>
</tbody>
</table>
<p>Total debits $55,500 minus total credits $12,000 leaves a debit balance of $43,500. Cash is an asset, so a debit balance is its <strong>normal balance</strong>.</p>

<h2>Finding the balance</h2>
<ol>
<li>Add the debit side.</li>
<li>Add the credit side.</li>
<li>Subtract the smaller total from the larger.</li>
<li>Write the result on the larger side.</li>
</ol>
<p>A balance on the "wrong" side is a warning sign: a credit balance in Cash means an overdraft, and a debit balance in Accounts Payable usually means a supplier was paid twice.</p>

<h2>The exam trick: solving for a missing figure</h2>
<p>Many questions give you opening and closing balances and all the movements but one. Draw the T and the missing figure falls out.</p>
<p><strong>Example.</strong> Accounts receivable was $40,000 at the start of the year and $46,000 at the end. Credit sales were $300,000 and $2,000 was written off. How much cash was collected from customers?</p>
<table>
<thead><tr><th colspan="2">Accounts receivable</th></tr><tr><th>Debit</th><th>Credit</th></tr></thead>
<tbody>
<tr><td>Opening 40,000</td><td>Write-offs 2,000</td></tr>
<tr><td>Credit sales 300,000</td><td>Collections <strong>?</strong></td></tr>
<tr><td>Closing 46,000</td><td></td></tr>
</tbody>
</table>
<p>Opening + sales − write-offs − collections = closing, so collections = 40,000 + 300,000 − 2,000 − 46,000 = <strong>$292,000</strong>. The same method finds purchases from an accounts payable T-account, or depreciation from accumulated depreciation.</p>

<h2>Normal balances at a glance</h2>
<table>
<thead><tr><th>Debit balance</th><th>Credit balance</th></tr></thead>
<tbody>
<tr><td>Assets, expenses, dividends, contra-revenue (sales returns)</td><td>Liabilities, equity, revenue, contra-assets (accumulated depreciation, allowance for doubtful accounts)</td></tr>
</tbody>
</table>
<p>The rules behind this table are in <a href="/blog/debits-and-credits-explained">debits and credits explained</a>. Next: <a href="/blog/chart-of-accounts-explained">the chart of accounts</a>.</p>
`,
  },
  {
    slug: "chart-of-accounts-explained",
    title: "Chart of Accounts Explained: Structure, Numbering and a Sample List",
    category: "Accounting Basics",
    excerpt:
      "What a chart of accounts is, the usual numbering system, a sample chart for a small service business, and how to keep one tidy as a business grows.",
    crux: [
      "What it is: The list of every account a business uses to record transactions, each with a number and a name.",
      "Order: Assets, liabilities, equity, revenue, then expenses: the order the financial statements use.",
      "Numbering: Commonly 1000s for assets, 2000s liabilities, 3000s equity, 4000s revenue, 5000s and up for expenses.",
      "Design: Detailed enough for decisions and tax, but not so detailed that coding becomes guesswork.",
      "Software: Accounting packages come with a default chart; most businesses trim and extend it.",
    ],
    content: `
${HUB}
<p>Every journal entry uses account names: Cash, Rent Expense, Accounts Payable. The chart of accounts is the master list of those names, each with a number, so everyone in the business records the same thing the same way.</p>

<h2>The usual numbering system</h2>
<table>
<thead><tr><th>Range</th><th>Type</th><th>Normal balance</th><th>Statement</th></tr></thead>
<tbody>
<tr><td>1000–1999</td><td>Assets</td><td>Debit</td><td>Balance sheet</td></tr>
<tr><td>2000–2999</td><td>Liabilities</td><td>Credit</td><td>Balance sheet</td></tr>
<tr><td>3000–3999</td><td>Equity</td><td>Credit</td><td>Balance sheet</td></tr>
<tr><td>4000–4999</td><td>Revenue</td><td>Credit</td><td>Income statement</td></tr>
<tr><td>5000–5999</td><td>Cost of sales</td><td>Debit</td><td>Income statement</td></tr>
<tr><td>6000–7999</td><td>Operating expenses</td><td>Debit</td><td>Income statement</td></tr>
<tr><td>8000–9999</td><td>Other income and expenses, taxes</td><td>Either</td><td>Income statement</td></tr>
</tbody>
</table>
<p>Within each range, accounts follow statement order: current assets before long-term assets, for example. Gaps between numbers leave room for new accounts.</p>

<h2>Sample chart for a small service business</h2>
<table>
<thead><tr><th>No.</th><th>Account</th><th>No.</th><th>Account</th></tr></thead>
<tbody>
<tr><td>1000</td><td>Cash</td><td>3000</td><td>Owner's capital / common stock</td></tr>
<tr><td>1100</td><td>Accounts receivable</td><td>3100</td><td>Retained earnings</td></tr>
<tr><td>1150</td><td>Allowance for doubtful accounts</td><td>3200</td><td>Dividends / drawings</td></tr>
<tr><td>1200</td><td>Prepaid expenses</td><td>4000</td><td>Service revenue</td></tr>
<tr><td>1500</td><td>Equipment</td><td>6000</td><td>Wages expense</td></tr>
<tr><td>1510</td><td>Accumulated depreciation</td><td>6100</td><td>Payroll tax expense</td></tr>
<tr><td>2000</td><td>Accounts payable</td><td>6200</td><td>Rent expense</td></tr>
<tr><td>2100</td><td>Wages payable</td><td>6300</td><td>Utilities expense</td></tr>
<tr><td>2200</td><td>Payroll taxes payable</td><td>6400</td><td>Depreciation expense</td></tr>
<tr><td>2300</td><td>Unearned revenue</td><td>8000</td><td>Interest expense</td></tr>
<tr><td>2500</td><td>Notes payable</td><td>9000</td><td>Income tax expense</td></tr>
</tbody>
</table>

<h2>Designing a good chart</h2>
<ul>
<li><strong>Match your reporting needs.</strong> If you need profit by location or product, use separate revenue accounts or, better, tracking codes (classes, departments) instead of hundreds of accounts.</li>
<li><strong>Match your tax return.</strong> Accounts that map neatly to tax return lines save hours at year-end.</li>
<li><strong>Avoid "Miscellaneous".</strong> If it grows, nobody can explain the number.</li>
<li><strong>Retire, don't delete.</strong> Deactivate unused accounts so history stays intact.</li>
</ul>
<p>Next: <a href="/blog/accounts-receivable-vs-accounts-payable">accounts receivable vs accounts payable</a>.</p>
`,
  },
  {
    slug: "accounts-receivable-vs-accounts-payable",
    title: "Accounts Receivable vs Accounts Payable: Differences, Journal Entries and Ratios",
    category: "Accounting Basics",
    excerpt:
      "Receivables are what customers owe you; payables are what you owe suppliers. The journal entries for each, bad debts, early-payment discounts, and the ratios that measure them.",
    crux: [
      "Accounts receivable: Money customers owe the business for goods or services sold on credit. A current asset.",
      "Accounts payable: Money the business owes suppliers for goods or services bought on credit. A current liability.",
      "Bad debts: Under US GAAP, receivables are reported net of an allowance for amounts not expected to be collected.",
      "Discounts: Terms such as 2/10, net 30 offer 2% off for paying within 10 days.",
      "Ratios: Days sales outstanding measures how fast customers pay; days payable outstanding how fast you pay.",
    ],
    content: `
${HUB}
<p>Almost every business sells on credit and buys on credit. Receivables and payables are the two sides of that: one is an asset waiting to become cash, the other a bill waiting to be paid.</p>

<h2>Side by side</h2>
<table>
<thead><tr><th></th><th>Accounts receivable (AR)</th><th>Accounts payable (AP)</th></tr></thead>
<tbody>
<tr><td>What it is</td><td>Owed <em>to</em> you by customers</td><td>Owed <em>by</em> you to suppliers</td></tr>
<tr><td>Balance sheet</td><td>Current asset</td><td>Current liability</td></tr>
<tr><td>Created by</td><td>A credit sale</td><td>A credit purchase</td></tr>
<tr><td>Cleared by</td><td>Collecting cash</td><td>Paying cash</td></tr>
<tr><td>Main risk</td><td>Customers don't pay</td><td>Paying late, losing discounts or supply</td></tr>
</tbody>
</table>

<h2>Journal entries</h2>
<table>
<thead><tr><th>Event</th><th>Debit</th><th>Credit</th></tr></thead>
<tbody>
<tr><td>Sell services on credit, $8,000</td><td>Accounts receivable 8,000</td><td>Service revenue 8,000</td></tr>
<tr><td>Customer pays</td><td>Cash 8,000</td><td>Accounts receivable 8,000</td></tr>
<tr><td>Buy supplies on credit, $3,000, terms 2/10, net 30</td><td>Supplies 3,000</td><td>Accounts payable 3,000</td></tr>
<tr><td>Pay within 10 days, taking the 2% discount</td><td>Accounts payable 3,000</td><td>Cash 2,940; Supplies 60</td></tr>
</tbody>
</table>
<p>This records purchases at the full price (the gross method) and reduces the cost when a discount is taken. Companies can instead record purchases net of the discount and book any discount missed as an expense.</p>

<h2>Bad debts: the allowance method</h2>
<p>US generally accepted accounting principles (GAAP) require receivables to be shown at the amount expected to be collected. At period end the business estimates uncollectible amounts:</p>
<ul>
<li>Estimate: Dr Bad debt expense / Cr Allowance for doubtful accounts.</li>
<li>Write off a specific customer: Dr Allowance / Cr Accounts receivable. No expense at this point; it was recorded with the estimate.</li>
<li>Customer later pays after all: reverse the write-off, then record the collection.</li>
</ul>
<p>For financial assets such as trade receivables, the current expected credit loss (CECL) model under ASC 326 requires the estimate to reflect expected losses over the receivable's life, not only losses already incurred. See the <a href="/cpa/far/cash-receivables-and-bad-debts">FAR receivables topic</a>.</p>

<h2>Ratios</h2>
<ul>
<li><strong>Receivables turnover</strong> = credit sales ÷ average receivables. <strong>Days sales outstanding (DSO)</strong> = 365 ÷ turnover: the average days customers take to pay.</li>
<li><strong>Payables turnover</strong> = purchases (or cost of goods sold) ÷ average payables. <strong>Days payable outstanding (DPO)</strong> = 365 ÷ turnover.</li>
</ul>
<p>Collecting faster and paying (on time but) later improves cash flow. Try the <a href="/tools/financial-ratio-calculator">financial ratio calculator</a>.</p>
<p>Next: <a href="/blog/inventory-journal-entries-perpetual-periodic">inventory journal entries</a>.</p>
`,
  },
  {
    slug: "inventory-journal-entries-perpetual-periodic",
    title: "Inventory Journal Entries: Perpetual vs Periodic System (Worked Example)",
    category: "Accounting Basics",
    excerpt:
      "How purchases, sales and cost of goods sold are recorded under the perpetual and periodic inventory systems, worked through one example so you can compare them line by line.",
    crux: [
      "Perpetual: Inventory and cost of goods sold are updated with every purchase and sale.",
      "Periodic: Purchases go to a Purchases account; cost of goods sold is worked out at period end from a physical count.",
      "Periodic formula: Cost of goods sold = beginning inventory + purchases − ending inventory.",
      "Same answer: With the same cost-flow assumption, both systems usually give the same results; they differ in when the numbers are known.",
      "Costs included: Freight-in and other costs to get goods ready for sale are part of inventory cost.",
    ],
    content: `
${HUB}
<p>Inventory is where beginners most often get stuck, because there are two ways to keep the books and they look different on paper. One example, done both ways, makes the difference clear.</p>

<h2>The facts</h2>
<ul>
<li>Beginning inventory: 100 units at $10 = $1,000.</li>
<li>Purchase on credit: 200 units at $12 = $2,400.</li>
<li>Sale on credit: 250 units at $20 = $5,000.</li>
<li>Cost flow: first-in, first-out (FIFO). Cost of the 250 units sold = 100 × $10 + 150 × $12 = $2,800. Ending inventory = 50 × $12 = $600.</li>
</ul>

<h2>Journal entries compared</h2>
<table>
<thead><tr><th>Event</th><th>Perpetual</th><th>Periodic</th></tr></thead>
<tbody>
<tr><td>Purchase</td><td>Dr Inventory 2,400 / Cr Accounts payable 2,400</td><td>Dr Purchases 2,400 / Cr Accounts payable 2,400</td></tr>
<tr><td>Sale (revenue)</td><td>Dr Accounts receivable 5,000 / Cr Sales 5,000</td><td>Dr Accounts receivable 5,000 / Cr Sales 5,000</td></tr>
<tr><td>Sale (cost)</td><td>Dr Cost of goods sold 2,800 / Cr Inventory 2,800</td><td>No entry</td></tr>
<tr><td>Period end</td><td>No entry needed (count to check for shrinkage)</td><td>Dr Inventory (ending) 600; Dr Cost of goods sold 2,800 / Cr Inventory (beginning) 1,000; Cr Purchases 2,400</td></tr>
</tbody>
</table>
<p>Both systems end with cost of goods sold of $2,800 and inventory of $600. Under the periodic system, cost of goods sold = $1,000 + $2,400 − $600 = $2,800.</p>

<h2>Which businesses use which</h2>
<ul>
<li><strong>Perpetual:</strong> almost any business with point-of-sale or accounting software. Managers can see stock and margins at any moment.</li>
<li><strong>Periodic:</strong> very small businesses without integrated systems. Shrinkage (theft, damage) is hidden inside cost of goods sold because nothing tells you what <em>should</em> be on the shelf.</li>
</ul>

<h2>What goes into inventory cost</h2>
<p>The purchase price plus costs to bring goods to a saleable condition and location: freight-in, import duties, and (for manufacturers) direct materials, direct labour and allocated overhead. Freight-out to customers is a selling expense, not inventory.</p>

<h2>Cost-flow assumptions</h2>
<p>FIFO, last-in first-out (LIFO) and weighted average give different numbers when prices change. LIFO is allowed under US GAAP but not IFRS. See <a href="/blog/fifo-vs-lifo-vs-weighted-average">FIFO vs LIFO vs weighted average</a> and the <a href="/cpa/far/inventory">FAR inventory topic</a>.</p>
<p>Next: <a href="/blog/payroll-journal-entries">payroll journal entries</a>.</p>
`,
  },
  {
    slug: "payroll-journal-entries",
    title: "Payroll Journal Entries Explained: Wages, Withholdings and Employer Taxes",
    category: "Accounting Basics",
    excerpt:
      "How to record a US payroll: gross wages, income tax and FICA withheld, net pay, the employer's share of payroll taxes, and paying the government, with a worked example.",
    crux: [
      "Two entries: One for the employees' pay (gross wages, withholdings, net pay) and one for the employer's payroll taxes.",
      "Withholdings are liabilities: Income tax and the employee's FICA (Social Security and Medicare) are held for the government until paid over.",
      "Employer taxes are expenses: The employer matches Social Security and Medicare and pays federal and state unemployment taxes.",
      "Rates change: Social Security tax stops at an annual wage base set each year; check IRS Publication 15 for current rates.",
      "Accruals: Wages earned but not yet paid at period end need an adjusting entry.",
    ],
    content: `
${HUB}
<p>Payroll looks complicated because one pay run touches several accounts. Split it into two entries (what the employees earned, and what the employer owes on top) and it becomes routine.</p>

<h2>The pieces of a US payroll</h2>
<table>
<thead><tr><th>Item</th><th>Who bears it</th><th>Account</th></tr></thead>
<tbody>
<tr><td>Gross wages</td><td>Employer</td><td>Wages expense</td></tr>
<tr><td>Federal (and state) income tax withheld</td><td>Employee</td><td>Income tax withholding payable</td></tr>
<tr><td>Social Security tax, 6.2% of wages up to the annual wage base</td><td>Employee and employer, each</td><td>FICA payable / Payroll tax expense</td></tr>
<tr><td>Medicare tax, 1.45% of all wages (plus 0.9% additional tax withheld from high earners)</td><td>Employee and employer, each (additional tax employee only)</td><td>FICA payable / Payroll tax expense</td></tr>
<tr><td>Federal unemployment tax (FUTA)</td><td>Employer only</td><td>FUTA payable / Payroll tax expense</td></tr>
<tr><td>State unemployment tax (SUTA)</td><td>Employer (employees too in a few states)</td><td>SUTA payable / Payroll tax expense</td></tr>
<tr><td>Benefits deductions (health premiums, 401(k))</td><td>Employee share withheld</td><td>Separate payables</td></tr>
</tbody>
</table>
<p>FICA stands for the Federal Insurance Contributions Act, which imposes Social Security and Medicare taxes. Rates and the Social Security wage base come from the IRS and the Social Security Administration; check the current figures in the sources below before using them.</p>

<h2>Worked example</h2>
<p>Gross wages $10,000; federal income tax withheld $1,200; Social Security 6.2% = $620; Medicare 1.45% = $145. Net pay = $10,000 − $1,200 − $620 − $145 = $8,035.</p>
<p><strong>Entry 1: employees' pay</strong></p>
<table>
<thead><tr><th>Account</th><th>Debit</th><th>Credit</th></tr></thead>
<tbody>
<tr><td>Wages expense</td><td>10,000</td><td></td></tr>
<tr><td>&nbsp;&nbsp;Federal income tax withholding payable</td><td></td><td>1,200</td></tr>
<tr><td>&nbsp;&nbsp;Social Security tax payable</td><td></td><td>620</td></tr>
<tr><td>&nbsp;&nbsp;Medicare tax payable</td><td></td><td>145</td></tr>
<tr><td>&nbsp;&nbsp;Cash (net pay)</td><td></td><td>8,035</td></tr>
</tbody>
</table>
<p><strong>Entry 2: employer's payroll taxes.</strong> The employer matches Social Security ($620) and Medicare ($145). Assume all these wages are still under the FUTA wage limit, a net FUTA rate of 0.6% ($60) and an illustrative state rate of 2.7% ($270).</p>
<table>
<thead><tr><th>Account</th><th>Debit</th><th>Credit</th></tr></thead>
<tbody>
<tr><td>Payroll tax expense</td><td>1,095</td><td></td></tr>
<tr><td>&nbsp;&nbsp;Social Security tax payable</td><td></td><td>620</td></tr>
<tr><td>&nbsp;&nbsp;Medicare tax payable</td><td></td><td>145</td></tr>
<tr><td>&nbsp;&nbsp;FUTA payable</td><td></td><td>60</td></tr>
<tr><td>&nbsp;&nbsp;SUTA payable</td><td></td><td>270</td></tr>
</tbody>
</table>
<p>The true cost of this payroll to the employer is $11,095, not $10,000.</p>

<h2>Paying the government</h2>
<p>When deposited: Dr Federal income tax withholding payable 1,200; Dr Social Security tax payable 1,240; Dr Medicare tax payable 290 / Cr Cash 2,730. FUTA and SUTA are paid on their own schedules. The IRS sets deposit schedules (monthly or semi-weekly) based on the size of past liabilities.</p>

<h2>Common mistakes</h2>
<ul>
<li>Recording net pay as the wage expense. The expense is the gross amount.</li>
<li>Forgetting the employer's match, which understates expenses and liabilities.</li>
<li>Missing the year-end accrual for days worked but not yet paid: Dr Wages expense / Cr Wages payable.</li>
</ul>
<p>Payroll taxes are tested in the CPA Exam's REG section; see the <a href="/cpa/reg">REG topics</a>. Next: <a href="/blog/accruals-vs-deferrals">accruals vs deferrals</a>.</p>

${sources([
  ["IRS Publication 15 (Circular E), Employer's Tax Guide", IRS_PUB15],
  ["Social Security Administration: Contribution and benefit base", SSA_WAGE_BASE],
])}
`,
  },
  {
    slug: "accruals-vs-deferrals",
    title: "Accruals vs Deferrals: The Four Types With Journal Entries",
    category: "Accounting Basics",
    excerpt:
      "Accruals record revenue and expenses before cash moves; deferrals record cash before the revenue or expense. The four combinations, their journal entries and how to tell them apart.",
    crux: [
      "Accrual: The revenue or expense happens first; cash follows later (accrued revenue, accrued expense).",
      "Deferral: Cash moves first; the revenue or expense is recognised later (unearned revenue, prepaid expense).",
      "Balance sheet: Accruals create receivables and payables; deferrals create prepaid assets and unearned revenue liabilities.",
      "Test: Ask which came first, the cash or the economic event.",
      "Why it matters: Missing one misstates profit in two periods.",
    ],
    content: `
${HUB}
<p>Accruals and deferrals are the two kinds of timing difference between cash and profit. Both exist because accrual accounting records revenue when earned and expenses when incurred, not when cash moves. See <a href="/blog/accrual-vs-cash-basis-accounting">accrual vs cash basis</a> for the background.</p>

<h2>The one question that sorts them</h2>
<p><strong>Which came first: the cash, or the economic event?</strong></p>
<ul>
<li>Event first, cash later: an <strong>accrual</strong>.</li>
<li>Cash first, event later: a <strong>deferral</strong>.</li>
</ul>

<h2>The four types</h2>
<table>
<thead><tr><th></th><th>Revenue</th><th>Expense</th></tr></thead>
<tbody>
<tr><td><strong>Accrual</strong> (event first)</td><td>Accrued revenue: work done, not billed. Dr Accounts receivable / Cr Revenue. Asset.</td><td>Accrued expense: cost incurred, not paid. Dr Expense / Cr Accrued liabilities. Liability.</td></tr>
<tr><td><strong>Deferral</strong> (cash first)</td><td>Unearned (deferred) revenue: paid in advance. Dr Cash / Cr Unearned revenue. Liability.</td><td>Prepaid expense: paid in advance. Dr Prepaid expense / Cr Cash. Asset.</td></tr>
</tbody>
</table>

<h2>Examples of each</h2>
<ul>
<li><strong>Accrued revenue:</strong> interest earned on a note receivable but not yet received; consulting finished on 30 December, billed in January.</li>
<li><strong>Accrued expense:</strong> December utilities billed in January; wages for the last days of the year; interest on a loan payable.</li>
<li><strong>Unearned revenue:</strong> annual software subscriptions paid upfront; gift cards; customer deposits.</li>
<li><strong>Prepaid expense:</strong> insurance premiums; rent paid in advance; annual software licences you buy.</li>
</ul>

<h2>How deferrals unwind</h2>
<p>A deferral is recorded on the balance sheet first and moved to the income statement over time:</p>
<ul>
<li>$12,000 of insurance paid on 1 July for a year: each month, Dr Insurance expense 1,000 / Cr Prepaid insurance 1,000. At 31 December, $6,000 is still prepaid.</li>
<li>$24,000 annual subscription received on 1 October: each month, Dr Unearned revenue 2,000 / Cr Revenue 2,000. At 31 December, $18,000 is still a liability.</li>
</ul>

<h2>What happens if you miss one</h2>
<p>Forgetting to accrue $3,000 of December wages overstates December profit by $3,000 and understates January profit by $3,000 when they're paid. Total profit over the two months is right; each month is wrong. Auditors look for these cut-off errors in the first weeks after year-end. Practise the entries in <a href="/blog/adjusting-entries-explained">adjusting entries explained</a>.</p>
<p>Unearned revenue is also where <a href="/blog/revenue-recognition-five-step-model">revenue recognition (ASC 606)</a> begins: the liability is called a contract liability.</p>
`,
  },
  {
    slug: "how-financial-statements-connect",
    title: "How the Four Financial Statements Connect (With One Worked Example)",
    category: "Accounting Basics",
    excerpt:
      "Net income flows to retained earnings, retained earnings to the balance sheet, and the cash flow statement explains the change in cash. One example traced through all four statements.",
    crux: [
      "Income statement → equity: Net income increases retained earnings; dividends reduce it.",
      "Equity → balance sheet: Closing retained earnings appears in the equity section of the balance sheet.",
      "Balance sheet ↔ cash flows: The statement of cash flows explains why cash on the balance sheet changed.",
      "Indirect method: Operating cash flow starts with net income and adjusts for non-cash items and working-capital changes.",
      "Check: If the closing cash on the cash flow statement doesn't equal balance sheet cash, something is wrong.",
    ],
    content: `
${HUB}
<p>The four financial statements are not separate reports. They are four views of the same set of accounts, and each one hands a number to the next. Following one example through all four is the quickest way to see the links.</p>

<h2>The facts (year 1)</h2>
<ul>
<li>Revenue $50,000, of which $8,000 is still owed by customers at year-end.</li>
<li>Expenses $38,000, including $2,000 of depreciation and $3,000 still owed to suppliers.</li>
<li>Bought equipment for $15,000 cash. Borrowed $12,000. Paid dividends of $4,000.</li>
<li>Opening cash $5,000; opening retained earnings $10,000.</li>
</ul>

<h2>1. Income statement</h2>
<p>Revenue $50,000 − expenses $38,000 = <strong>net income $12,000</strong>.</p>

<h2>2. Statement of changes in equity (retained earnings)</h2>
<p>Opening $10,000 + net income $12,000 − dividends $4,000 = <strong>closing retained earnings $18,000</strong>.</p>

<h2>3. Statement of cash flows (indirect method)</h2>
<table>
<thead><tr><th>Line</th><th>$</th></tr></thead>
<tbody>
<tr><td>Net income</td><td>12,000</td></tr>
<tr><td>+ Depreciation (non-cash expense)</td><td>2,000</td></tr>
<tr><td>− Increase in accounts receivable</td><td>(8,000)</td></tr>
<tr><td>+ Increase in accounts payable</td><td>3,000</td></tr>
<tr><td><strong>Cash from operating activities</strong></td><td><strong>9,000</strong></td></tr>
<tr><td>Purchase of equipment</td><td>(15,000)</td></tr>
<tr><td><strong>Cash from investing activities</strong></td><td><strong>(15,000)</strong></td></tr>
<tr><td>Loan received</td><td>12,000</td></tr>
<tr><td>Dividends paid</td><td>(4,000)</td></tr>
<tr><td><strong>Cash from financing activities</strong></td><td><strong>8,000</strong></td></tr>
<tr><td><strong>Net increase in cash</strong></td><td><strong>2,000</strong></td></tr>
<tr><td>Opening cash</td><td>5,000</td></tr>
<tr><td><strong>Closing cash</strong></td><td><strong>7,000</strong></td></tr>
</tbody>
</table>

<h2>4. Balance sheet</h2>
<p>Cash of $7,000 (from the cash flow statement), receivables of $8,000, equipment of $15,000 less $2,000 accumulated depreciation, payables of $3,000, the $12,000 loan, and retained earnings of $18,000 (from the equity statement), alongside whatever contributed capital and other balances the business started with.</p>

<h2>The links, summarised</h2>
<ol>
<li>Net income (income statement) → retained earnings (equity statement).</li>
<li>Closing retained earnings → equity on the balance sheet.</li>
<li>Changes in balance sheet accounts (receivables, payables, equipment, loans) → the lines of the cash flow statement.</li>
<li>Closing cash on the cash flow statement = cash on the balance sheet.</li>
</ol>
<p>Profit of $12,000 produced only $9,000 of operating cash because customers hadn't paid $8,000 yet. That gap is why lenders read the cash flow statement as closely as the income statement. More detail: <a href="/blog/statement-of-cash-flows-direct-vs-indirect-method">direct vs indirect cash flow methods</a> and <a href="/cpa/far/statement-of-cash-flows">the FAR cash flow topic</a>.</p>

${sources([["FASB: Concepts Statements (elements and presentation of financial statements)", FASB_CONCEPTS]])}
`,
  },
];
