import type { BlogSeed } from "./blog";
import { sources } from "./blog-keywords";

/**
 * December 2026 growth batch: content for readers beyond Indian CPA candidates. Accounting
 * fundamentals (a beginner cluster with one pillar page), US licensing and careers, and the
 * 2025 federal tax law. Sources are official only (IRS, BLS, NASBA, AICPA, FASB), per the
 * site's sourcing rules. Each basics post links to the pillar, the next post in the cycle and
 * the matching calculator or CPA topic.
 */

const IRS_OBBB = "https://www.irs.gov/newsroom/one-big-beautiful-bill-provisions-individuals-and-workers";
const IRS_TIPS_OT = "https://www.irs.gov/newsroom/one-big-beautiful-bill-act-tax-deductions-for-working-americans-and-seniors";
const IRS_2026 = "https://www.irs.gov/newsroom/inflation-adjusted-tax-items-by-tax-year";
const IRS_1A = "https://www.irs.gov/newsroom/schedule-1-a-additional-deductions-what-to-know-about-the-new-form";
const BLS_ACCOUNTANTS = "https://www.bls.gov/ooh/business-and-financial/accountants-and-auditors.htm";
const NASBA_PATHWAYS = "https://nasba.org/pathways/";
const NASBA_UAA = "https://nasba.org/blog/2025/07/22/nasba-and-aicpa-publish-ninth-edition-of-the-uniform-accountancy-act-uaa/";
const AICPA_EXAM = "https://www.aicpa-cima.com/resources/landing/cpa-exam";
const FASB_CONCEPTS = "https://www.fasb.org/standards/concepts-statements";

const BASICS_HUB = `<p class="text-sm"><em>Part of our free <a href="/blog/accounting-for-beginners-complete-guide">accounting for beginners</a> series.</em></p>`;

export const growthPostsDec: BlogSeed[] = [
  {
    slug: "accounting-for-beginners-complete-guide",
    title: "Accounting for Beginners: A Complete Free Guide (With Examples)",
    category: "Accounting Basics",
    excerpt:
      "Learn accounting from zero: the accounting equation, debits and credits, journal entries, the trial balance, adjusting and closing entries and the financial statements, in the order they happen.",
    crux: [
      "What accounting does: It records every transaction, groups them into accounts and reports the result in financial statements.",
      "The foundation: Assets = Liabilities + Equity. Every transaction keeps this equation in balance.",
      "The mechanics: Double-entry bookkeeping records each transaction as at least one debit and one credit of equal total.",
      "The cycle: Transactions → journal → ledger → trial balance → adjusting entries → financial statements → closing entries.",
      "Where it leads: The same ideas, applied to harder transactions, are what the CPA Exam's FAR section tests.",
    ],
    content: `
<p>Accounting has a reputation for being difficult, but the core of it is a small set of rules applied very consistently. Learn those rules in the right order and everything else (including the harder material on the CPA Exam) builds on them. This guide is the map; each step links to a full lesson with worked examples.</p>

<h2>What accounting is for</h2>
<p>A business needs to know what it owns, what it owes, whether it made money and where its cash went. Accounting answers those four questions through four financial statements:</p>
<ul>
<li><strong>Balance sheet:</strong> what the business owns (assets) and owes (liabilities) at a date, and what is left for the owners (equity).</li>
<li><strong>Income statement:</strong> revenue earned minus expenses incurred over a period: the profit or loss.</li>
<li><strong>Statement of changes in equity:</strong> how equity moved: profit, owner contributions, dividends or withdrawals.</li>
<li><strong>Statement of cash flows:</strong> cash in and out, split into operating, investing and financing activities.</li>
</ul>

<h2>The learning path, step by step</h2>
<p>The whole loop is summarised in <a href="/blog/accounting-cycle-steps">the accounting cycle in 8 steps</a>.</p>
<ol>
<li><strong><a href="/blog/accounting-equation-explained">The accounting equation</a>.</strong> Assets = Liabilities + Equity. Every transaction you will ever record keeps it in balance.</li>
<li><strong><a href="/blog/debits-and-credits-explained">Debits and credits</a>.</strong> The left and right sides of every account, and which accounts increase on which side.</li>
<li><strong><a href="/blog/journal-entries-examples">Journal entries</a>.</strong> How a transaction is written down: date, accounts, debit amount, credit amount. Twenty worked examples.</li>
<li><strong>Posting to the ledger.</strong> Each journal line is copied to its account so every account has a running balance. See <a href="/blog/t-accounts-explained">T-accounts</a> and <a href="/blog/chart-of-accounts-explained">the chart of accounts</a>.</li>
<li><strong><a href="/blog/trial-balance-explained">The trial balance</a>.</strong> A list of every account balance. If total debits don't equal total credits, something was recorded wrongly.</li>
<li><strong><a href="/blog/adjusting-entries-explained">Adjusting entries</a>.</strong> End-of-period entries for accruals, deferrals, depreciation and estimates, so revenue and expenses land in the right period.</li>
<li><strong>Financial statements.</strong> Prepared from the adjusted trial balance. See <a href="/blog/how-financial-statements-connect">how the four statements connect</a>.</li>
<li><strong><a href="/blog/closing-entries-explained">Closing entries</a>.</strong> Revenue, expense and dividend accounts are reset to zero for the next period, and the profit moves into retained earnings.</li>
</ol>
<p>Alongside the cycle, one control every business runs monthly is the <a href="/blog/bank-reconciliation-explained">bank reconciliation</a>, which matches the cash account to the bank statement.</p>

<h2>Everyday transactions, one lesson each</h2>
<ul>
<li><a href="/blog/accounts-receivable-vs-accounts-payable">Accounts receivable vs accounts payable</a>: credit sales, credit purchases, bad debts and early-payment discounts.</li>
<li><a href="/blog/inventory-journal-entries-perpetual-periodic">Inventory journal entries</a>: perpetual and periodic systems side by side.</li>
<li><a href="/blog/payroll-journal-entries">Payroll journal entries</a>: wages, withholdings and employer taxes.</li>
<li><a href="/blog/accruals-vs-deferrals">Accruals vs deferrals</a>: the four timing differences and how to tell them apart.</li>
</ul>

<h2>Two ideas that explain most of accounting</h2>
<p><strong>Accrual basis.</strong> Revenue is recorded when it is earned and expenses when they are incurred, not when cash moves. A sale on credit in December is December revenue even if the customer pays in January. See <a href="/blog/accrual-vs-cash-basis-accounting">accrual vs cash basis</a>.</p>
<p><strong>Matching.</strong> Expenses are recorded in the same period as the revenue they helped earn. This is why we depreciate a machine over its useful life rather than expensing it on the day it is bought. Try the <a href="/tools/depreciation-calculator">depreciation calculator</a> to see the effect.</p>

<h2>Where to go after the basics</h2>
<ul>
<li>Intermediate topics: <a href="/cpa/far/inventory">inventory</a>, <a href="/cpa/far/revenue-recognition">revenue recognition</a>, <a href="/cpa/far/leases">leases</a> and <a href="/cpa/far/long-term-debt">bonds</a>.</li>
<li>Look up any unfamiliar word in the <a href="/glossary">accounting glossary</a> (more than 970 terms).</li>
<li>Thinking about a qualification? <a href="/blog/what-is-a-cpa-full-form-meaning">What a CPA is</a> and <a href="/blog/how-long-does-it-take-to-become-a-cpa">how long it takes</a>.</li>
</ul>

${sources([["FASB: Concepts Statements (the conceptual framework)", FASB_CONCEPTS]])}
`,
  },
  {
    slug: "accounting-equation-explained",
    title: "The Accounting Equation Explained: Assets = Liabilities + Equity (With Examples)",
    category: "Accounting Basics",
    excerpt:
      "What the accounting equation means, why it always balances, and how ten common transactions affect assets, liabilities and equity, worked through one by one.",
    crux: [
      "The equation: Assets = Liabilities + Equity.",
      "Assets: Resources the business controls that will bring future benefit, such as cash, receivables, inventory and equipment.",
      "Liabilities: What it owes to outsiders: suppliers, lenders, employees, tax authorities.",
      "Equity: The owners' claim: what they put in plus profits kept, minus withdrawals or dividends.",
      "Why it balances: Every transaction has two sides, so a change on one side is always matched by a change on the other, or by an equal and opposite change on the same side.",
    ],
    content: `
${BASICS_HUB}
<p>Every business, from a lemonade stand to a listed company, can be described by one line: <strong>Assets = Liabilities + Equity</strong>. Everything the business has was paid for either by borrowing (liabilities) or by the owners (equity). That is all the equation says.</p>

<h2>The three parts</h2>
<table>
<thead><tr><th>Part</th><th>Meaning</th><th>Examples</th></tr></thead>
<tbody>
<tr><td>Assets</td><td>Resources controlled by the business that are expected to bring future economic benefit</td><td>Cash, accounts receivable, inventory, prepaid rent, equipment, buildings, patents</td></tr>
<tr><td>Liabilities</td><td>Present obligations to transfer resources to others</td><td>Accounts payable, wages payable, loans, bonds, unearned revenue, taxes payable</td></tr>
<tr><td>Equity</td><td>The residual: assets minus liabilities</td><td>Owner's capital or common stock, retained earnings</td></tr>
</tbody>
</table>
<p>Rearranged, <strong>Equity = Assets − Liabilities</strong>. That is why equity is called net assets or the residual interest.</p>

<h2>The expanded equation</h2>
<p>Equity grows when the business earns profit and shrinks when it pays dividends, so the equation is often written out as:</p>
<p><strong>Assets = Liabilities + Contributed capital + Revenue − Expenses − Dividends</strong></p>
<p>This version shows why revenue increases equity and expenses decrease it, which is the key to understanding <a href="/blog/debits-and-credits-explained">debits and credits</a>.</p>

<h2>Ten transactions, worked through</h2>
<p>Maya starts a bookkeeping business. Watch the equation stay in balance after every transaction.</p>
<table>
<thead><tr><th>#</th><th>Transaction</th><th>Assets</th><th>Liabilities</th><th>Equity</th></tr></thead>
<tbody>
<tr><td>1</td><td>Maya invests $20,000 cash</td><td>+20,000 cash</td><td></td><td>+20,000 capital</td></tr>
<tr><td>2</td><td>Borrows $10,000 from a bank</td><td>+10,000 cash</td><td>+10,000 loan</td><td></td></tr>
<tr><td>3</td><td>Buys a computer for $3,000 cash</td><td>+3,000 equipment, −3,000 cash</td><td></td><td></td></tr>
<tr><td>4</td><td>Buys $500 of supplies on credit</td><td>+500 supplies</td><td>+500 accounts payable</td><td></td></tr>
<tr><td>5</td><td>Earns $4,000 fees, paid in cash</td><td>+4,000 cash</td><td></td><td>+4,000 revenue</td></tr>
<tr><td>6</td><td>Earns $2,500 fees on credit</td><td>+2,500 accounts receivable</td><td></td><td>+2,500 revenue</td></tr>
<tr><td>7</td><td>Pays $1,200 rent</td><td>−1,200 cash</td><td></td><td>−1,200 expense</td></tr>
<tr><td>8</td><td>Pays the supplier $500</td><td>−500 cash</td><td>−500 accounts payable</td><td></td></tr>
<tr><td>9</td><td>Customer pays $2,500 owed</td><td>+2,500 cash, −2,500 receivable</td><td></td><td></td></tr>
<tr><td>10</td><td>Maya withdraws $1,000</td><td>−1,000 cash</td><td></td><td>−1,000 drawings</td></tr>
</tbody>
</table>
<p>After all ten: assets total $34,300 (cash $30,800, equipment $3,000, supplies $500), liabilities are $10,000 and equity is $24,300 ($20,000 + $6,500 revenue − $1,200 rent − $1,000 drawings). $34,300 = $10,000 + $24,300.</p>

<h2>Patterns to notice</h2>
<ul>
<li>Some transactions change both sides (1, 2, 5, 7, 8). Others swap one asset for another and leave the totals unchanged (3, 9).</li>
<li>Earning revenue on credit (6) increases equity even though no cash arrived. That is accrual accounting.</li>
<li>Paying a bill you already recorded (8) is not an expense: the expense or asset was recorded when the bill arrived.</li>
<li>A withdrawal or dividend (10) reduces equity but is not an expense.</li>
</ul>

<h2>Practice questions</h2>
<ol>
<li>A company buys inventory for $5,000, paying $2,000 cash and owing the rest. Effect on the equation? <em>Assets +3,000 net (inventory +5,000, cash −2,000); liabilities +3,000.</em></li>
<li>Total assets are $80,000 and equity is $30,000. What are liabilities? <em>$50,000.</em></li>
<li>A customer pays $600 in advance for next month's work. Effect? <em>Cash +600; unearned revenue (a liability) +600. No revenue yet.</em></li>
</ol>
<p>Next: <a href="/blog/debits-and-credits-explained">debits and credits explained</a>.</p>

${sources([["FASB: Concepts Statements (definitions of the elements of financial statements)", FASB_CONCEPTS]])}
`,
  },
  {
    slug: "debits-and-credits-explained",
    title: "Debits and Credits Explained Simply (With a Cheat Sheet and Examples)",
    category: "Accounting Basics",
    excerpt:
      "Debit means left, credit means right. Here is which accounts increase with each, a one-table cheat sheet, the DEALER memory aid, and ten examples you can check yourself.",
    crux: [
      "Meaning: Debit is the left side of an account and credit is the right side. Neither means good or bad.",
      "Rule: Assets, expenses and dividends increase with a debit. Liabilities, equity and revenue increase with a credit.",
      "Memory aid: DEALER: Dividends, Expenses, Assets (debit side); Liabilities, Equity, Revenue (credit side).",
      "Balance: In every journal entry, total debits equal total credits.",
      "Normal balance: Each account usually carries a balance on the side that increases it.",
    ],
    content: `
${BASICS_HUB}
<p>Debits and credits confuse almost everyone at first, mostly because of how the words are used in banking. Forget those meanings. In accounting, <strong>debit simply means the left side</strong> of an account and <strong>credit means the right side</strong>.</p>

<h2>Why there are two sides</h2>
<p>Double-entry bookkeeping records every transaction in at least two accounts, so the <a href="/blog/accounting-equation-explained">accounting equation</a> always balances. To make that work mechanically, every account has a left (debit) side and a right (credit) side, and each type of account increases on one side and decreases on the other.</p>

<h2>The cheat sheet</h2>
<table>
<thead><tr><th>Account type</th><th>Increase with</th><th>Decrease with</th><th>Normal balance</th></tr></thead>
<tbody>
<tr><td>Assets</td><td>Debit</td><td>Credit</td><td>Debit</td></tr>
<tr><td>Expenses (and losses)</td><td>Debit</td><td>Credit</td><td>Debit</td></tr>
<tr><td>Dividends or owner's drawings</td><td>Debit</td><td>Credit</td><td>Debit</td></tr>
<tr><td>Liabilities</td><td>Credit</td><td>Debit</td><td>Credit</td></tr>
<tr><td>Equity (capital, retained earnings)</td><td>Credit</td><td>Debit</td><td>Credit</td></tr>
<tr><td>Revenue (and gains)</td><td>Credit</td><td>Debit</td><td>Credit</td></tr>
</tbody>
</table>
<p><strong>Memory aid: "DEALER".</strong> Dividends, Expenses, Assets go up with a debit; Liabilities, Equity, Revenue go up with a credit.</p>

<h2>Why expenses are debits</h2>
<p>Expenses reduce equity, and equity decreases with a debit. So an expense, as a reduction of equity, is recorded as a debit. Revenue increases equity, so it is a credit. Once you see revenue and expenses as parts of equity, the whole table follows from the equation.</p>

<h2>Why the bank says "credit" when you get money</h2>
<p>Your bank statement is written from the bank's point of view. Your deposit is money the bank owes you: a liability for the bank, which increases with a credit. In your own books, the same cash is an asset and increases with a debit.</p>

<h2>Ten examples</h2>
<table>
<thead><tr><th>Transaction</th><th>Debit</th><th>Credit</th></tr></thead>
<tbody>
<tr><td>Owner invests $10,000 cash</td><td>Cash 10,000</td><td>Owner's capital 10,000</td></tr>
<tr><td>Buy equipment for $4,000 cash</td><td>Equipment 4,000</td><td>Cash 4,000</td></tr>
<tr><td>Buy supplies $300 on credit</td><td>Supplies 300</td><td>Accounts payable 300</td></tr>
<tr><td>Provide services for $2,000 cash</td><td>Cash 2,000</td><td>Service revenue 2,000</td></tr>
<tr><td>Provide services $1,500 on credit</td><td>Accounts receivable 1,500</td><td>Service revenue 1,500</td></tr>
<tr><td>Pay $800 wages</td><td>Wages expense 800</td><td>Cash 800</td></tr>
<tr><td>Collect $1,500 from a customer</td><td>Cash 1,500</td><td>Accounts receivable 1,500</td></tr>
<tr><td>Pay $300 to a supplier</td><td>Accounts payable 300</td><td>Cash 300</td></tr>
<tr><td>Take a $5,000 bank loan</td><td>Cash 5,000</td><td>Loan payable 5,000</td></tr>
<tr><td>Pay a $500 dividend</td><td>Dividends 500</td><td>Cash 500</td></tr>
</tbody>
</table>
<p>Check each one: total debits equal total credits, and the accounts move in the direction the cheat sheet says.</p>

<h2>Contra accounts</h2>
<p>A few accounts sit with a group but carry the opposite balance. Accumulated depreciation and the allowance for doubtful accounts are contra-assets with credit balances; sales returns and allowances is a contra-revenue with a debit balance. They reduce the account they relate to without changing its original amount.</p>

<h2>Common mistakes</h2>
<ul>
<li>Thinking a credit is always good: a credit to cash means cash went down.</li>
<li>Recording a payment to a supplier as an expense when the purchase was already recorded on credit.</li>
<li>Recording customer advances as revenue. Cash received before the work is done is a liability (unearned revenue).</li>
</ul>
<p>Next: <a href="/blog/journal-entries-examples">journal entries with twenty examples</a>.</p>
`,
  },
  {
    slug: "journal-entries-examples",
    title: "Journal Entries: Format, Rules and 20 Worked Examples",
    category: "Accounting Basics",
    excerpt:
      "How to write a journal entry, step by step, with twenty common business transactions worked through: sales, purchases, payroll, loans, depreciation, prepaid and unearned items.",
    crux: [
      "Format: Date, the account(s) debited, then the account(s) credited (indented), the amounts and a short description.",
      "Method: Identify the accounts, decide whether each goes up or down, apply the debit and credit rules, check the totals match.",
      "Compound entries: One entry can have several debits or credits, as long as the totals are equal.",
      "Order: Debits are listed first, credits second.",
      "Where they go: Entries are posted to the general ledger, then summarized in the trial balance.",
    ],
    content: `
${BASICS_HUB}
<p>A journal entry is the first record of a transaction. Every one follows the same format and the same four-step method, so once you've done twenty, you can do almost any of them.</p>

<h2>The format</h2>
<table>
<thead><tr><th>Date</th><th>Account</th><th>Debit</th><th>Credit</th></tr></thead>
<tbody>
<tr><td>Jan 5</td><td>Equipment</td><td>4,000</td><td></td></tr>
<tr><td></td><td>&nbsp;&nbsp;&nbsp;&nbsp;Cash</td><td></td><td>4,000</td></tr>
<tr><td></td><td colspan="3"><em>Bought a printer for cash</em></td></tr>
</tbody>
</table>
<p>Debits come first; credits are indented below them. A one-line description says what happened.</p>

<h2>The four-step method</h2>
<ol>
<li>Which accounts are affected? (Cash and equipment.)</li>
<li>Is each going up or down? (Equipment up, cash down.)</li>
<li>Apply the rules from <a href="/blog/debits-and-credits-explained">debits and credits</a>: assets increase with a debit, decrease with a credit.</li>
<li>Check that total debits equal total credits.</li>
</ol>

<h2>Twenty worked examples</h2>
<table>
<thead><tr><th>#</th><th>Transaction</th><th>Debit</th><th>Credit</th></tr></thead>
<tbody>
<tr><td>1</td><td>Owners invest $50,000 for common stock</td><td>Cash 50,000</td><td>Common stock 50,000</td></tr>
<tr><td>2</td><td>Borrow $20,000 on a 3-year note</td><td>Cash 20,000</td><td>Notes payable 20,000</td></tr>
<tr><td>3</td><td>Buy inventory $8,000 on credit</td><td>Inventory 8,000</td><td>Accounts payable 8,000</td></tr>
<tr><td>4</td><td>Sell goods for $6,000 on credit (cost $3,600), perpetual system</td><td>Accounts receivable 6,000; Cost of goods sold 3,600</td><td>Sales revenue 6,000; Inventory 3,600</td></tr>
<tr><td>5</td><td>Customer returns goods sold for $500 (cost $300)</td><td>Sales returns 500; Inventory 300</td><td>Accounts receivable 500; Cost of goods sold 300</td></tr>
<tr><td>6</td><td>Collect $5,500 from customers</td><td>Cash 5,500</td><td>Accounts receivable 5,500</td></tr>
<tr><td>7</td><td>Pay suppliers $8,000</td><td>Accounts payable 8,000</td><td>Cash 8,000</td></tr>
<tr><td>8</td><td>Pay 12 months' rent in advance, $12,000</td><td>Prepaid rent 12,000</td><td>Cash 12,000</td></tr>
<tr><td>9</td><td>Month-end: one month of rent used</td><td>Rent expense 1,000</td><td>Prepaid rent 1,000</td></tr>
<tr><td>10</td><td>Customer pays $3,000 in advance for future services</td><td>Cash 3,000</td><td>Unearned revenue 3,000</td></tr>
<tr><td>11</td><td>Month-end: $1,000 of that work done</td><td>Unearned revenue 1,000</td><td>Service revenue 1,000</td></tr>
<tr><td>12</td><td>Pay gross wages $10,000; withhold $1,500 income tax and $765 employee FICA (Federal Insurance Contributions Act) tax</td><td>Wages expense 10,000</td><td>Federal income tax withholding payable 1,500; FICA payable 765; Cash 7,735</td></tr>
<tr><td>13</td><td>Record the employer's matching FICA tax</td><td>Payroll tax expense 765</td><td>FICA payable 765</td></tr>
<tr><td>14</td><td>Wages earned but unpaid at year-end, $2,000</td><td>Wages expense 2,000</td><td>Wages payable 2,000</td></tr>
<tr><td>15</td><td>Annual depreciation on equipment, $4,500</td><td>Depreciation expense 4,500</td><td>Accumulated depreciation 4,500</td></tr>
<tr><td>16</td><td>Interest accrued on the note, $400</td><td>Interest expense 400</td><td>Interest payable 400</td></tr>
<tr><td>17</td><td>Estimate $600 of receivables won't be collected (allowance method)</td><td>Bad debt expense 600</td><td>Allowance for doubtful accounts 600</td></tr>
<tr><td>18</td><td>Write off a $200 customer balance</td><td>Allowance for doubtful accounts 200</td><td>Accounts receivable 200</td></tr>
<tr><td>19</td><td>Sell equipment costing $5,000 with $3,000 accumulated depreciation for $2,500</td><td>Cash 2,500; Accumulated depreciation 3,000</td><td>Equipment 5,000; Gain on sale 500</td></tr>
<tr><td>20</td><td>Declare and pay a $2,000 dividend</td><td>Dividends (or retained earnings) 2,000</td><td>Cash 2,000</td></tr>
</tbody>
</table>

<h2>Notes on the trickier ones</h2>
<ul>
<li><strong>Sales on a perpetual system (4)</strong> need two entries: one for the revenue and one moving the goods' cost from inventory to cost of goods sold.</li>
<li><strong>Prepaids and unearned revenue (8–11)</strong> start on the balance sheet and move to the income statement as time passes or work is done. These are <a href="/blog/adjusting-entries-explained">adjusting entries</a>.</li>
<li><strong>Payroll (12–13)</strong>: amounts withheld from employees are liabilities until paid to the government. The employer's share of payroll tax is an extra expense. The rates shown are illustrative; check current rates with the Internal Revenue Service (IRS).</li>
<li><strong>Sale of an asset (19)</strong>: remove both the cost and its accumulated depreciation, then the gain or loss is the plug: cash received minus book value ($2,500 − $2,000 = $500 gain).</li>
</ul>

<h2>From journal to ledger</h2>
<p>Each line is then posted to its account in the general ledger. At the end of the period, the balances are listed in a <a href="/blog/trial-balance-explained">trial balance</a> to check that debits still equal credits.</p>
`,
  },
  {
    slug: "trial-balance-explained",
    title: "Trial Balance Explained: How to Prepare One and What It Can't Catch",
    category: "Accounting Basics",
    excerpt:
      "What a trial balance is, how to prepare one from the ledger, the unadjusted, adjusted and post-closing versions, and the errors that still slip through when it balances.",
    crux: [
      "What it is: A list of every ledger account and its balance at a date, with debit and credit columns.",
      "Purpose: A check that total debits equal total credits, and the starting point for the financial statements.",
      "Three versions: Unadjusted (before adjusting entries), adjusted (after), post-closing (after closing entries).",
      "Limits: A balanced trial balance can still hide errors of omission, wrong account, equal and opposite mistakes and wrong amounts entered on both sides.",
      "If it doesn't balance: Check additions, then look for a difference divisible by 9 (a transposition) or by 2 (an entry posted to the wrong side).",
    ],
    content: `
${BASICS_HUB}
<p>After a period's <a href="/blog/journal-entries-examples">journal entries</a> are posted to the ledger, the accountant lists every account balance on one page. That list is the trial balance. It is a quick arithmetic check and the base for the financial statements.</p>

<h2>Example</h2>
<table>
<thead><tr><th>Account</th><th>Debit</th><th>Credit</th></tr></thead>
<tbody>
<tr><td>Cash</td><td>18,200</td><td></td></tr>
<tr><td>Accounts receivable</td><td>6,500</td><td></td></tr>
<tr><td>Supplies</td><td>900</td><td></td></tr>
<tr><td>Prepaid insurance</td><td>2,400</td><td></td></tr>
<tr><td>Equipment</td><td>24,000</td><td></td></tr>
<tr><td>Accounts payable</td><td></td><td>3,100</td></tr>
<tr><td>Unearned revenue</td><td></td><td>2,000</td></tr>
<tr><td>Notes payable</td><td></td><td>15,000</td></tr>
<tr><td>Common stock</td><td></td><td>25,000</td></tr>
<tr><td>Dividends</td><td>1,000</td><td></td></tr>
<tr><td>Service revenue</td><td></td><td>14,600</td></tr>
<tr><td>Wages expense</td><td>4,800</td><td></td></tr>
<tr><td>Rent expense</td><td>1,900</td><td></td></tr>
<tr><td><strong>Totals</strong></td><td><strong>59,700</strong></td><td><strong>59,700</strong></td></tr>
</tbody>
</table>
<p>Accounts are usually listed in the order they appear in the statements: assets, liabilities, equity, revenue, expenses.</p>

<h2>Three trial balances in the cycle</h2>
<ol>
<li><strong>Unadjusted</strong>, straight from the ledger.</li>
<li><strong>Adjusted</strong>, after <a href="/blog/adjusting-entries-explained">adjusting entries</a> for accruals, deferrals and depreciation. The financial statements are prepared from this one.</li>
<li><strong>Post-closing</strong>, after <a href="/blog/closing-entries-explained">closing entries</a>. Only balance sheet accounts remain.</li>
</ol>

<h2>Errors a balanced trial balance won't reveal</h2>
<ul>
<li><strong>Omission:</strong> a transaction never recorded.</li>
<li><strong>Commission:</strong> the right amount in the wrong account of the same type (debiting repairs instead of utilities).</li>
<li><strong>Principle:</strong> a wrong type of account (expensing equipment).</li>
<li><strong>Compensating errors:</strong> two mistakes that cancel out.</li>
<li><strong>Original entry:</strong> the wrong amount used on both sides ($540 recorded as $450).</li>
<li><strong>Complete reversal:</strong> the right accounts and amount, but debit and credit swapped.</li>
</ul>

<h2>Finding the error when it doesn't balance</h2>
<ol>
<li>Re-add both columns.</li>
<li>Look for an account whose balance equals the difference: it may be missing.</li>
<li>Halve the difference and look for that amount: it may be on the wrong side.</li>
<li>If the difference is divisible by 9, suspect a transposition (54 written as 45) or a slide (a misplaced decimal point).</li>
<li>Re-check postings from the journal to the ledger.</li>
</ol>
<p>On the CPA Exam this logic shows up in error-correction questions; see <a href="/blog/accounting-changes-error-corrections-us-gaap">accounting changes and error corrections</a>.</p>
`,
  },
  {
    slug: "adjusting-entries-explained",
    title: "Adjusting Entries Explained: Accruals, Deferrals and Estimates (With Examples)",
    category: "Accounting Basics",
    excerpt:
      "Why adjusting entries are needed, the four types (accrued revenue, accrued expenses, prepaid expenses and unearned revenue) plus depreciation and estimates, each with a journal entry.",
    crux: [
      "Why: Under accrual accounting, revenue and expenses must land in the period they belong to, not the period cash moves.",
      "Accruals: Revenue earned or expenses incurred but not yet recorded (accrued revenue, accrued expenses).",
      "Deferrals: Cash received or paid before it is earned or used (unearned revenue, prepaid expenses).",
      "Estimates: Depreciation, bad debts and similar non-cash adjustments.",
      "Rule of thumb: Every adjusting entry touches one income statement account and one balance sheet account, and almost never cash.",
    ],
    content: `
${BASICS_HUB}
<p>Day-to-day bookkeeping records transactions when documents arrive: an invoice, a receipt, a pay run. At the end of a month or year, some revenue and expenses have happened without a document, or a document covered more than one period. Adjusting entries fix that, so the financial statements follow the <a href="/blog/accrual-vs-cash-basis-accounting">accrual basis</a>.</p>

<h2>The four main types</h2>
<table>
<thead><tr><th>Type</th><th>Situation</th><th>Example entry</th></tr></thead>
<tbody>
<tr><td>Accrued revenue</td><td>Work done, not yet billed</td><td>Dr Accounts receivable 2,000 / Cr Service revenue 2,000</td></tr>
<tr><td>Accrued expense</td><td>Cost incurred, not yet paid or recorded</td><td>Dr Wages expense 1,500 / Cr Wages payable 1,500</td></tr>
<tr><td>Prepaid expense (deferral)</td><td>Paid in advance, now partly used</td><td>Dr Insurance expense 200 / Cr Prepaid insurance 200</td></tr>
<tr><td>Unearned revenue (deferral)</td><td>Cash received in advance, now partly earned</td><td>Dr Unearned revenue 1,000 / Cr Service revenue 1,000</td></tr>
</tbody>
</table>

<h2>Estimates</h2>
<ul>
<li><strong>Depreciation:</strong> Dr Depreciation expense / Cr Accumulated depreciation. Try the <a href="/tools/depreciation-calculator">depreciation calculator</a> for the amount.</li>
<li><strong>Bad debts:</strong> Dr Bad debt expense / Cr Allowance for doubtful accounts.</li>
<li><strong>Supplies used:</strong> count what is left; Dr Supplies expense / Cr Supplies for the difference.</li>
</ul>

<h2>Worked example: a December year-end</h2>
<ol>
<li>On 1 October the company paid $2,400 for 12 months of insurance and recorded it as prepaid. By 31 December, 3 months are used: <strong>Dr Insurance expense 600 / Cr Prepaid insurance 600.</strong></li>
<li>Employees earned $1,800 for the last three days of December, paid on 4 January: <strong>Dr Wages expense 1,800 / Cr Wages payable 1,800.</strong></li>
<li>A $15,000, 8% note was signed on 1 November; interest is paid at maturity. Two months' interest: <strong>Dr Interest expense 200 / Cr Interest payable 200.</strong></li>
<li>A client paid $6,000 on 1 December for six months of service: <strong>Dr Unearned revenue 1,000 / Cr Service revenue 1,000.</strong></li>
<li>Consulting work worth $2,500 was finished on 30 December and will be billed in January: <strong>Dr Accounts receivable 2,500 / Cr Service revenue 2,500.</strong></li>
</ol>
<p>Without these five entries, December profit would be overstated by $2,600 (missing expenses of $600 + $1,800 + $200) and understated by $3,500 (missing revenue), and the balance sheet would be wrong in eight accounts.</p>

<h2>Reversing entries (optional)</h2>
<p>Some businesses reverse accruals on the first day of the next period, so the January payroll can be recorded normally without splitting it. It is a bookkeeping convenience and doesn't change the results.</p>

<h2>On the CPA Exam</h2>
<p>FAR tests accruals and deferrals constantly, often by asking for the effect of a missed adjustment on net income, assets or liabilities. Practise with <a href="/cpa/far/balance-sheet-and-income-statement-preparation">balance sheet and income statement preparation</a>.</p>
<p>Next: <a href="/blog/closing-entries-explained">closing entries</a>.</p>
`,
  },
  {
    slug: "closing-entries-explained",
    title: "Closing Entries Explained: Temporary vs Permanent Accounts (With Example)",
    category: "Accounting Basics",
    excerpt:
      "What closing entries do, which accounts are closed, the four-step method with and without an income summary account, and a worked example ending in the post-closing trial balance.",
    crux: [
      "Purpose: Reset revenue, expense and dividend accounts to zero so the next period starts fresh.",
      "Temporary accounts: Revenue, expenses, gains, losses, dividends or drawings. Closed every period.",
      "Permanent accounts: Assets, liabilities and equity. Carried forward.",
      "Result: Net income (or loss) and dividends end up in retained earnings.",
      "Check: The post-closing trial balance holds only balance sheet accounts.",
    ],
    content: `
${BASICS_HUB}
<p>Revenue and expense accounts measure one period's performance. Once the financial statements are prepared, those accounts are emptied and their net effect moved into equity. That is all closing entries do.</p>

<h2>Temporary and permanent accounts</h2>
<table>
<thead><tr><th>Temporary (closed)</th><th>Permanent (carried forward)</th></tr></thead>
<tbody>
<tr><td>Revenue, gains</td><td>Assets</td></tr>
<tr><td>Expenses, losses</td><td>Liabilities</td></tr>
<tr><td>Dividends or owner's drawings</td><td>Equity: common stock, retained earnings</td></tr>
</tbody>
</table>

<h2>The four steps (using an income summary account)</h2>
<ol>
<li>Close revenue: Dr each revenue account / Cr Income summary.</li>
<li>Close expenses: Dr Income summary / Cr each expense account.</li>
<li>Close income summary (its balance is net income): Dr Income summary / Cr Retained earnings. For a loss, reverse it.</li>
<li>Close dividends: Dr Retained earnings / Cr Dividends.</li>
</ol>
<p>Many businesses and software skip the income summary and close revenue and expenses straight to retained earnings. The result is the same.</p>

<h2>Worked example</h2>
<p>Using the adjusted balances: service revenue $16,100, wages expense $6,600, rent expense $1,900, insurance expense $600, interest expense $200, dividends $1,000, opening retained earnings $8,000.</p>
<table>
<thead><tr><th>Entry</th><th>Debit</th><th>Credit</th></tr></thead>
<tbody>
<tr><td>1. Close revenue</td><td>Service revenue 16,100</td><td>Income summary 16,100</td></tr>
<tr><td>2. Close expenses</td><td>Income summary 9,300</td><td>Wages 6,600; Rent 1,900; Insurance 600; Interest 200</td></tr>
<tr><td>3. Close income summary</td><td>Income summary 6,800</td><td>Retained earnings 6,800</td></tr>
<tr><td>4. Close dividends</td><td>Retained earnings 1,000</td><td>Dividends 1,000</td></tr>
</tbody>
</table>
<p>Closing retained earnings: $8,000 + $6,800 − $1,000 = $13,800, which matches the statement of retained earnings.</p>

<h2>Common mistakes</h2>
<ul>
<li>Closing dividends to income summary. Dividends are not an expense and never touch net income.</li>
<li>Closing accumulated depreciation. It is a balance sheet (contra-asset) account and stays.</li>
<li>Forgetting that a net loss is closed with a debit to retained earnings.</li>
</ul>
<p>After closing, prepare the post-closing <a href="/blog/trial-balance-explained">trial balance</a>. The cycle then starts again. Back to the <a href="/blog/accounting-for-beginners-complete-guide">beginner's guide</a>.</p>
`,
  },
  {
    slug: "bank-reconciliation-explained",
    title: "Bank Reconciliation Explained: Steps, Example and Journal Entries",
    category: "Accounting Basics",
    excerpt:
      "How to reconcile the cash account to the bank statement: deposits in transit, outstanding checks, bank fees, interest, NSF checks and errors, with a full worked example and the entries to record.",
    crux: [
      "Purpose: Explain every difference between the bank statement balance and the cash balance in the books, so both reach the same adjusted figure.",
      "Bank side: Add deposits in transit, subtract outstanding checks, correct bank errors.",
      "Book side: Add interest earned and collections by the bank; subtract fees, NSF (non-sufficient funds) checks and book errors.",
      "Entries: Only book-side items are journalized. Bank-side items fix themselves when they clear.",
      "Control: Reconciling monthly, by someone who doesn't handle cash, is a basic fraud and error control.",
    ],
    content: `
${BASICS_HUB}
<p>The cash balance in your ledger and the balance on your bank statement are almost never the same at month-end. Some items are timing differences, some are things the bank knows about and you don't yet, and some are mistakes. A bank reconciliation explains every one of them.</p>

<h2>The layout</h2>
<table>
<thead><tr><th>Bank side</th><th>Book side</th></tr></thead>
<tbody>
<tr><td>Balance per bank statement</td><td>Balance per books</td></tr>
<tr><td>+ Deposits in transit</td><td>+ Interest earned, collections made by the bank</td></tr>
<tr><td>− Outstanding checks</td><td>− Bank service charges</td></tr>
<tr><td>± Bank errors</td><td>− NSF (non-sufficient funds) checks returned</td></tr>
<tr><td></td><td>± Book errors</td></tr>
<tr><td><strong>= Adjusted bank balance</strong></td><td><strong>= Adjusted book balance</strong></td></tr>
</tbody>
</table>

<h2>Worked example (31 March)</h2>
<p>Bank statement balance $12,480. Cash per books $11,315. You find:</p>
<ul>
<li>A $1,600 deposit made on 31 March isn't on the statement (deposit in transit).</li>
<li>Checks #204 ($850) and #207 ($1,235) haven't cleared (outstanding).</li>
<li>Bank fees of $40 and interest of $15.</li>
<li>A customer's $520 check bounced (NSF).</li>
<li>Check #201 for rent was recorded in the books as $1,420 but correctly paid by the bank as $1,240 (book error of $180).</li>
<li>The bank collected a $1,045 note receivable for the company and added it to the account.</li>
</ul>
<table>
<thead><tr><th>Bank</th><th>$</th><th>Books</th><th>$</th></tr></thead>
<tbody>
<tr><td>Balance per bank</td><td>12,480</td><td>Balance per books</td><td>11,315</td></tr>
<tr><td>+ Deposit in transit</td><td>1,600</td><td>+ Note collected by bank</td><td>1,045</td></tr>
<tr><td>− Outstanding checks (#204, #207)</td><td>(2,085)</td><td>+ Interest</td><td>15</td></tr>
<tr><td></td><td></td><td>+ Error on check #201</td><td>180</td></tr>
<tr><td></td><td></td><td>− Bank fees</td><td>(40)</td></tr>
<tr><td></td><td></td><td>− NSF check</td><td>(520)</td></tr>
<tr><td><strong>Adjusted</strong></td><td><strong>11,995</strong></td><td><strong>Adjusted</strong></td><td><strong>11,995</strong></td></tr>
</tbody>
</table>
<p>Both sides agree at $11,995: the true cash balance on 31 March, and the figure that goes on the balance sheet. If they had not agreed, the next step would be to tick every check and deposit against the statement again before changing anything.</p>

<h2>Journal entries (book side only)</h2>
<ul>
<li>Dr Cash 15 / Cr Interest revenue 15</li>
<li>Dr Cash 180 / Cr Rent expense 180 (correcting the overstated check)</li>
<li>Dr Bank service charge expense 40 / Cr Cash 40</li>
<li>Dr Accounts receivable 520 / Cr Cash 520 (the customer still owes)</li>
<li>Dr Cash 1,045 / Cr Notes receivable 1,045</li>
</ul>
<p>Deposits in transit and outstanding checks need no entry: they are already in the books and will clear the bank next month.</p>

<h2>Why auditors care</h2>
<p>A reconciliation prepared and reviewed by someone who doesn't handle cash is a basic internal control. Auditors test it, and the CPA Exam's AUD section asks about it. See <a href="/blog/segregation-of-duties-explained">segregation of duties</a>.</p>
`,
  },
  {
    slug: "how-long-does-it-take-to-become-a-cpa",
    title: "How Long Does It Take to Become a CPA? A Realistic Timeline",
    category: "CPA Basics",
    excerpt:
      "From first accounting class to licence: education, the four exam sections, the ethics exam and experience. Typical timelines for US students, career changers and Indian graduates.",
    crux: [
      "Typical total: About five to seven years from starting a bachelor's degree, or one and a half to three years after graduating with the right credits.",
      "Exam alone: Most candidates take 12 to 18 months to pass all four sections, inside a 30-month credit window.",
      "Experience: One or two years of supervised work, depending on the licensure pathway and the state.",
      "Biggest variable: Whether your degree already meets your state's education requirement.",
      "Ethics: Most states also require an ethics exam or course, which adds a few weeks.",
    ],
    content: `
<p>Becoming a Certified Public Accountant (CPA) has four parts: education, the CPA Exam, experience and, in most states, an ethics requirement. They overlap, so the total is shorter than the sum. Here is how long each usually takes.</p>

<h2>1. Education: 4 to 5 years (or already done)</h2>
<p>Every state requires at least a bachelor's degree with a set number of accounting and business credits. Historically a licence needed 150 semester hours, about a year beyond a typical 120-hour bachelor's. Since 2024 most states have added a pathway that licenses at 120 hours with an extra year of experience instead. See <a href="/blog/cpa-three-licensure-pathways-explained">the three licensure pathways</a> and our <a href="/cpa-licensure-pathways">state-by-state tracker</a>.</p>
<p>Many states let you <em>sit</em> for the exam before you meet the full licensing requirement, often at 120 hours or in your final semester.</p>

<h2>2. The CPA Exam: 12 to 18 months for most</h2>
<ul>
<li>Four sections: FAR, AUD and REG (the Core) and one Discipline: BAR, ISC or TCP. See the <a href="/blog/us-cpa-exam-format-explained">exam format</a>.</li>
<li>Study time is usually quoted at 300 to 400 hours in total, often more for FAR. Our <a href="/blog/how-many-hours-each-cpa-section-requires">hours per section</a> guide breaks it down.</li>
<li>At 15 to 20 hours a week, one section takes 6 to 10 weeks. Four sections plus a retake or two is 12 to 18 months.</li>
<li>You must pass all four within the credit window, now 30 months in most states. Use the <a href="/tools/cpa-credit-window-calculator">30-month credit calculator</a> to track it.</li>
<li>Discipline sections can only be taken in certain months each quarter, and scores take a few weeks. Plan with the <a href="/cpa-score-release-dates">score release dates</a>.</li>
</ul>

<h2>3. Experience: 1 to 2 years</h2>
<p>States require supervised work experience, verified by a licensed CPA. The usual requirement is one year with 150 hours of education or two years on the 120-hour pathway. Experience can often be earned before, during or after the exam, which is why many people finish the exam and experience at the same time.</p>

<h2>4. Ethics: a few weeks</h2>
<p>Most states require an ethics exam or course after passing the CPA Exam. It is usually open-book and self-paced. See the <a href="/blog/cpa-ethics-exam-for-licensure">ethics exam guide</a>.</p>

<h2>Three typical timelines</h2>
<table>
<thead><tr><th>Candidate</th><th>Path</th><th>Typical time to licence</th></tr></thead>
<tbody>
<tr><td>US accounting major</td><td>Bachelor's (4 years), exam in the first year of work, two years' experience on the 120-hour pathway</td><td>About 6 years from starting college; 2 years after graduating</td></tr>
<tr><td>Career changer with a non-accounting degree</td><td>6 to 12 months of extra accounting credits, then exam and experience</td><td>2.5 to 4 years</td></tr>
<tr><td>Indian CA or commerce graduate</td><td>Credential evaluation (1 to 3 months), exam from India, experience verified by a US-licensed CPA</td><td>1.5 to 3 years; see <a href="/blog/how-to-become-us-cpa-from-india-step-by-step">the step-by-step guide</a></td></tr>
</tbody>
</table>

<h2>How to shorten it</h2>
<ul>
<li>Sit for the exam as soon as your state allows, ideally while you're still a student or in a lighter work season.</li>
<li>Start with the section that matches your strongest background; the <a href="/tools/cpa-section-order">section order planner</a> helps.</li>
<li>Get a job that counts as qualifying experience before you finish the exam.</li>
<li>Study with a written plan; our free <a href="/study-planner">study planner</a> builds one to your exam dates.</li>
</ul>

${sources([
  ["NASBA: CPA licensure pathways", NASBA_PATHWAYS],
  ["AICPA & CIMA: The CPA Exam", AICPA_EXAM],
])}
`,
  },
  {
    slug: "cpa-three-licensure-pathways-explained",
    title: "The 120-Hour CPA Pathway Explained: The Three Routes to a CPA Licence",
    category: "CPA Basics",
    excerpt:
      "The CPA licence used to require 150 credit hours. Most states now offer three routes. What each pathway requires, how mobility works, and how to check your state.",
    crux: [
      "The change: The model law's ninth edition (July 2025) lets states license CPAs with a bachelor's degree and two years' experience, instead of requiring 150 credit hours.",
      "Pathway 1: A master's degree (in accounting or a related field) plus one year of experience.",
      "Pathway 2: A bachelor's degree plus 30 extra credit hours (150 in total) plus one year of experience.",
      "Pathway 3: A bachelor's degree (with the required accounting content) plus two years of experience.",
      "Always: Pass the CPA Exam. Most states also require an ethics exam or course.",
    ],
    content: `
<p>For about two decades, almost every US state required 150 semester hours of college education for a Certified Public Accountant (CPA) licence: a bachelor's degree plus roughly another year. That requirement is the main reason many accounting graduates delayed or skipped the CPA. It has now changed in most states.</p>

<h2>What changed</h2>
<p>The Uniform Accountancy Act (UAA) is the model law that the American Institute of CPAs (AICPA) and the National Association of State Boards of Accountancy (NASBA) publish for states to adopt. Its ninth edition, published in July 2025, recognizes three routes to a licence, and states have been passing laws to match. Each state still decides its own rules, so the dates differ.</p>

<h2>The three pathways</h2>
<table>
<thead><tr><th>Pathway</th><th>Education</th><th>Experience</th><th>Exam</th></tr></thead>
<tbody>
<tr><td>1</td><td>Bachelor's plus a master's (in accounting or a related field)</td><td>1 year</td><td>Pass all four sections</td></tr>
<tr><td>2</td><td>Bachelor's plus 30 additional semester hours (150 total)</td><td>1 year</td><td>Pass all four sections</td></tr>
<tr><td>3</td><td>Bachelor's degree with the required accounting and business content</td><td>2 years</td><td>Pass all four sections</td></tr>
</tbody>
</table>
<p>The trade-off is simple: the third pathway swaps the fifth year of college for a second year of work. For most graduates that is cheaper, because they are paid during that year instead of paying tuition.</p>

<h2>Mobility: practising in other states</h2>
<p>CPAs often work across state lines. Model rules now base mobility on the individual (a licence earned through any of the three pathways) rather than on whether the state they licensed in requires 150 hours. Most states have updated their mobility rules alongside the pathway change, but check the specific state if you plan to move or serve clients elsewhere.</p>

<h2>How to check your state</h2>
<ol>
<li>Open our <a href="/cpa-licensure-pathways">licensure pathways tracker</a>, which lists each jurisdiction and the effective date NASBA reports.</li>
<li>Confirm the details on your state board's own page, including which accounting and business courses count.</li>
<li>Check the separate rule for <em>sitting</em> for the exam. Many states allow it at 120 hours or earlier.</li>
</ol>

<h2>Does this make the CPA easier?</h2>
<p>No. The exam is the same and so is the pass mark. What changed is the cost and time of education. Pass rates by section are on our <a href="/cpa-exam-pass-rates">pass rates page</a>, and our <a href="/blog/how-long-does-it-take-to-become-a-cpa">timeline guide</a> shows how the pathways change the total time.</p>

<h2>For candidates educated outside the US</h2>
<p>International degrees are evaluated against the same rules. A three-year degree often falls short of a US bachelor's, but some boards accept combinations such as a degree plus a professional qualification. Use the <a href="/tools/cpa-eligibility-navigator">eligibility navigator</a> and see <a href="/blog/us-cpa-120-credits-vs-150-credits">120 vs 150 credits for Indian candidates</a>.</p>

${sources([
  ["NASBA: New licensure pathways legislation", NASBA_PATHWAYS],
  ["NASBA: NASBA and AICPA publish the ninth edition of the Uniform Accountancy Act", NASBA_UAA],
])}
`,
  },
  {
    slug: "is-accounting-a-good-career-ai",
    title: "Is Accounting a Good Career in the Age of AI? What the Data Says",
    category: "Career",
    excerpt:
      "Pay, job growth and openings from the US Bureau of Labor Statistics, what AI is changing in accounting work, the skills that hold their value, and where the CPA fits.",
    crux: [
      "Demand: The Bureau of Labor Statistics projects steady growth for accountants and auditors, with well over 100,000 openings a year, many from retirements.",
      "Pay: The median annual wage for accountants and auditors is above the median for all occupations.",
      "AI's effect: It automates routine entry, matching and first-draft analysis. Judgement, review, advice and accountability for the numbers remain human jobs.",
      "Skills that hold value: Accounting judgement, data and systems skills, communication and professional scepticism.",
      "The CPA: The licence is required for signing audit opinions and is a strong signal for senior roles.",
    ],
    content: `
<p>"Is accounting dying because of AI?" is one of the most-asked questions on student forums. The short answer: the routine parts of the work are being automated, and the demand for people who can judge, review and explain the numbers is holding up. Here is what the official data says, and how to position yourself.</p>

<h2>What the Bureau of Labor Statistics reports</h2>
<p>The US Bureau of Labor Statistics (BLS) publishes the Occupational Outlook Handbook, which covers pay, growth and openings for each occupation. For accountants and auditors it reports a median annual wage well above the median for all workers, employment growth projected at about the average for all occupations over the decade, and well over 100,000 openings a year, most of them from people retiring or leaving the field. Read the current figures on the <a href="${BLS_ACCOUNTANTS}" target="_blank" rel="noopener noreferrer">BLS accountants and auditors page</a>; they are updated each year.</p>
<p>For the full pay range and what moves it, see <a href="/blog/accountant-salary-us-bls-data">accountant salary in the US</a>.</p>
<p>The retirement wave matters: a large share of CPAs are near retirement age, and fewer students chose accounting over the past decade. That gap is one reason states relaxed the 150-hour rule (see <a href="/blog/cpa-three-licensure-pathways-explained">the three licensure pathways</a>).</p>

<h2>What AI is changing</h2>
<table>
<thead><tr><th>Work that is being automated</th><th>Work that is growing in importance</th></tr></thead>
<tbody>
<tr><td>Data entry and invoice coding</td><td>Reviewing and correcting automated output</td></tr>
<tr><td>Bank and intercompany matching</td><td>Designing and testing controls over automated processes</td></tr>
<tr><td>First drafts of memos and variance commentary</td><td>Judgement on estimates, revenue, leases and impairment</td></tr>
<tr><td>Sampling large populations</td><td>Analysing full data sets and investigating exceptions</td></tr>
<tr><td>Routine tax return preparation</td><td>Tax planning, advice and representation</td></tr>
</tbody>
</table>
<p>The pattern: AI does the first pass; a qualified person is responsible for the result. Regulators still hold the accountant or auditor accountable, which is why professional standards keep emphasizing professional scepticism. See <a href="/blog/professional-skepticism-in-auditing">professional scepticism in auditing</a>.</p>

<h2>Skills worth building</h2>
<ul>
<li><strong>Core accounting judgement:</strong> revenue, leases, consolidations, tax. AI is only as good as the person checking it. Start with our <a href="/blog/accounting-for-beginners-complete-guide">accounting basics</a> if you're new.</li>
<li><strong>Data skills:</strong> Excel to an advanced level, then SQL and a visualization tool. See <a href="/blog/excel-skills-for-accountants">Excel skills for accountants</a> and <a href="/blog/data-analytics-for-accountants-descriptive-predictive-prescriptive">data analytics for accountants</a>.</li>
<li><strong>Systems and controls:</strong> how ERP systems, IT general controls and SOC reports work. The CPA Exam's ISC Discipline covers this; see <a href="/blog/it-general-controls-itgcs">IT general controls</a>.</li>
<li><strong>Using AI well:</strong> prompting, checking output and protecting client data. See <a href="/blog/ai-prompts-for-accountants-and-cpa-candidates">AI prompts for accountants</a>.</li>
<li><strong>Communication:</strong> explaining numbers to people who aren't accountants.</li>
</ul>

<h2>Where the CPA fits</h2>
<p>Only licensed CPAs (through their firms) can sign audit opinions on US financial statements, and many controller, CFO and partner roles expect the licence. It remains the clearest signal of technical competence in US accounting. See <a href="/blog/do-you-need-a-cpa-to-be-an-accountant">do you need a CPA to be an accountant?</a> and <a href="/blog/public-vs-private-accounting">public vs private accounting</a>.</p>

<h2>Bottom line</h2>
<p>Accounting is changing, not disappearing. The roles most exposed are the ones that were mostly data handling. Roles that combine accounting judgement with data and systems skills are the ones growing. If you're deciding now, the <a href="/tools/cpa-discipline-selector">Discipline selector</a> shows which CPA Discipline matches the direction you want to go.</p>

${sources([["US Bureau of Labor Statistics: Occupational Outlook Handbook, Accountants and Auditors", BLS_ACCOUNTANTS]])}
`,
  },
  {
    slug: "one-big-beautiful-bill-tax-changes-explained",
    title: "The One Big Beautiful Bill Act: Tax Changes Explained in Plain English",
    category: "Tax",
    excerpt:
      "The 2025 federal tax law in one page: permanent tax rates, the larger standard deduction, the new deductions for tips, overtime, seniors and car loan interest, the higher SALT cap and the business changes. IRS sources only.",
    crux: [
      "What it is: A federal tax law signed on 4 July 2025 that made most 2017 individual tax cuts permanent and added several new deductions.",
      "Individuals: Higher standard deduction, a $40,000 SALT cap (phased down for high incomes) and a larger child tax credit.",
      "New temporary deductions (2025–2028): Qualified tips, qualified overtime pay, an extra deduction for people 65 and over, and interest on loans for new US-assembled cars.",
      "Businesses: Permanent 100% bonus depreciation for qualifying property, restored expensing of domestic research costs and a higher Section 179 limit.",
      "For CPA candidates: Expect these rules in REG and TCP once the AICPA starts testing them; check its announcements for the effective window.",
    ],
    content: `
<p>The law commonly called the One Big Beautiful Bill Act (OBBBA) was signed on 4 July 2025. The IRS now groups its individual provisions under the name "Working Families Tax Cuts". It is the largest change to US federal income tax since 2017. This summary covers the provisions most people and most CPA candidates will meet, with links to the Internal Revenue Service (IRS) pages that explain each one. Amounts and thresholds change; the IRS pages are the authority.</p>

<h2>Individual income tax</h2>
<ul>
<li><strong>Tax rates:</strong> the seven brackets from 10% to 37% introduced in 2017 are made permanent instead of expiring after 2025.</li>
<li><strong>Standard deduction:</strong> increased for 2025 and indexed for inflation after that. For 2026 the IRS lists $16,100 for single filers and married filing separately, $32,200 for married filing jointly and $24,150 for heads of household.</li>
<li><strong>Child tax credit:</strong> increased per qualifying child and indexed to inflation in later years.</li>
<li><strong>State and local tax (SALT) deduction:</strong> the cap for itemizers rises from $10,000 to $40,000 for 2025, increasing slightly each year to 2029. It is reduced for higher incomes, but not below $10,000, and returns to $10,000 in 2030.</li>
</ul>

<h2>New deductions for 2025 to 2028</h2>
<table>
<thead><tr><th>Deduction</th><th>Who it helps</th><th>Key limits (see the IRS for details)</th></tr></thead>
<tbody>
<tr><td>Qualified tips</td><td>Workers in occupations that customarily receive tips</td><td>Up to $25,000 a year; phases out at higher incomes</td></tr>
<tr><td>Qualified overtime</td><td>Employees paid overtime under the Fair Labor Standards Act (FLSA)</td><td>The premium part of overtime pay, up to $12,500 ($25,000 on a joint return); phases out at higher incomes</td></tr>
<tr><td>Seniors</td><td>Taxpayers aged 65 and over</td><td>$6,000 per eligible person; phases out at higher incomes</td></tr>
<tr><td>Car loan interest</td><td>Buyers of new personal-use vehicles with final assembly in the US</td><td>Up to $10,000 of interest a year; phases out at higher incomes</td></tr>
</tbody>
</table>
<p>These deductions can be claimed whether or not you itemize, on a new form, Schedule 1-A. Each needs a valid Social Security number, and married couples generally must file jointly to claim the tips, overtime and senior deductions. The overtime deduction covers only the premium (the "half" in time-and-a-half), not the whole overtime wage.</p>

<h2>Business provisions</h2>
<ul>
<li><strong>Bonus depreciation:</strong> 100% first-year depreciation is made permanent for qualifying property acquired after 19 January 2025. Compare book depreciation with our <a href="/tools/depreciation-calculator">depreciation calculator</a>; the difference creates a <a href="/blog/deferred-tax-assets-explained">deferred tax</a> item.</li>
<li><strong>Research costs:</strong> domestic research and experimental expenditures can again be deducted immediately rather than amortized over five years.</li>
<li><strong>Section 179:</strong> the expensing limit is raised, with a higher phase-out threshold.</li>
<li><strong>Business interest:</strong> the Section 163(j) limit goes back to 30% of a measure closer to EBITDA (earnings before interest, taxes, depreciation and amortization), which allows more interest to be deducted.</li>
<li><strong>Qualified business income deduction:</strong> the 20% deduction for pass-through business income is made permanent.</li>
</ul>

<h2>What it means for CPA candidates</h2>
<p>The REG and TCP sections test federal tax law. The AICPA does not test new legislation immediately; it announces when changes enter the exam. Until then, study the rules the current Blueprint and your review material specify, and check the <a href="${AICPA_EXAM}" target="_blank" rel="noopener noreferrer">AICPA's CPA Exam pages</a> before your test date. Our <a href="/cpa/reg">REG</a> and <a href="/cpa/tcp">TCP</a> topic pages note which year's law they follow.</p>

<h2>Related guides</h2>
<ul>
<li><a href="/blog/tax-brackets-2026">2026 tax brackets and standard deduction</a></li>
<li><a href="/blog/tax-deadlines-2027">Tax deadlines for the 2027 filing season</a></li>
<li><a href="/blog/form-1099-vs-w-2">1099 vs W-2 and the new $2,000 threshold</a></li>
<li><a href="/blog/agi-taxable-income-tax-liability-explained">AGI, taxable income and tax liability</a></li>
<li><a href="/blog/filing-status-standard-deduction-cpa-reg">Filing status and the standard deduction</a></li>
<li><a href="/blog/tax-credits-vs-tax-deductions">Tax credits vs tax deductions</a></li>
<li><a href="/blog/charitable-contributions-itemized-deductions">Charitable contributions and itemized deductions</a></li>
</ul>

${sources([
  ["IRS: Working Families Tax Cuts (One, Big, Beautiful Bill provisions for individuals and workers)", IRS_OBBB],
  ["IRS: Schedule 1-A, Additional Deductions", IRS_1A],
  ["IRS: Deductions for working Americans and seniors (tips, overtime, seniors, car loan interest)", IRS_TIPS_OT],
  ["IRS: Inflation-adjusted tax items by tax year", IRS_2026],
])}
`,
  },
];
