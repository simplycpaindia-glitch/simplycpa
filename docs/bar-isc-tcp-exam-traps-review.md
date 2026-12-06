# BAR, ISC and TCP quick sheets — new "Exam traps" for review

Each discipline quick sheet gets an **Exam traps** section at the end. Not yet on the live site.

# BAR

## Business Combinations Advanced

- A VIE's primary beneficiary may own little or no voting equity — consolidation follows power and economics, not ownership percentage.
- Push-down accounting is the **acquiree's** election, in its own separate statements.
- Measurement-period adjustments are recorded in the period they're determined — prior periods aren't restated.
- Consolidated net income includes the NCI's share; net income attributable to NCI is shown separately on the face of the income statement.

## Data Analytics For Accounting

- For skewed data such as salaries, the median describes the typical value better than the mean.
- Benford's law suits naturally occurring amounts spanning several orders of magnitude — not assigned numbers such as invoice numbers or prices set at $9.99.
- A primary key must be unique and never empty; a foreign key can repeat.
- A high R² shows fit, not that x causes y or that the model is right.

## Derivatives And Hedge Accounting

- Hedge accounting is optional and needs documentation at inception — it can't be applied retroactively.
- The notional amount isn't recorded; only the derivative's fair value is on the balance sheet.
- Cash flow hedge gains and losses leave OCI when the hedged item affects earnings — for example, when the hedged inventory purchase is sold.

## Employee Benefit Plan Accounting

- Prior service cost from a plan amendment goes to OCI and is amortized — it isn't expensed immediately.
- Employer contributions don't change pension cost directly; they increase plan assets.
- Benefits paid reduce both the PBO and plan assets, so they don't change the funded status.

## Financial Forecasting And Projections

- Working capital invested at the start is usually recovered at the end — include both cash flows.
- Opportunity costs are relevant to a decision; sunk costs never are.
- Flexible budget variances compare actual results with the budget flexed to **actual** volume, not the original static budget.

## Financial Statement Analysis

- The quick ratio leaves out inventory and prepaid expenses.
- A favorable price variance alongside an unfavorable quantity variance may mean cheaper, lower-quality materials.
- Rising ROE can come from more leverage rather than better operations — break it down with DuPont.

## Foreign Currency Translation

- Books kept in a currency that isn't the functional currency: first remeasure into the functional currency, then translate into the reporting currency.
- Equity accounts are translated at historical rates; retained earnings is carried forward, not retranslated.
- A payable in a foreign currency gives a gain when that currency weakens — fewer dollars are needed to settle it.

## Government Wide Financial Statements

- Fiduciary funds are left out of the government-wide statements.
- Internal service funds are usually reported with governmental activities.
- Taxes are always general revenues — even a tax earmarked for one program.
- MD&A and the budgetary comparison are RSI, not part of the basic financial statements.

## Governmental Fund Accounting

- Property taxes collected in advance for next year's levy are a deferred inflow, not revenue.
- Interest on long-term debt is recognized when due, so it usually isn't accrued at year end in the debt service fund.
- Long-term liabilities such as compensated absences are reported in governmental funds only when they have matured (are due and payable).

## Lease Accounting Lessor

- Operating lease: the lessor recognizes income straight-line even when payments escalate, and records no lease receivable.
- Sales-type lease where collection isn't probable: keep the asset on the books and record payments as a deposit liability until the criteria are met.
- Incentives paid by the lessor reduce the lease payments, and so the lease income.

## Public Company Reporting Topics

- Auditor attestation under SOX 404(b) doesn't apply to non-accelerated filers.
- The four-business-day clock for disclosing a cyber incident starts when it's judged material, not when it's discovered.
- Two-class method: allocate undistributed earnings as if all earnings had been distributed.

## Revenue For Specific Industries

- A franchisor's initial fee for access to its brand is recognized over the franchise term, unless it relates to distinct goods or services.
- Breakage on gift cards: recognize it in proportion to redemptions if expected; otherwise only when redemption becomes remote.
- An option to buy more goods at their standalone selling price isn't a material right.
- Cost-to-cost progress excludes wasted costs and uninstalled materials that don't reflect performance.

## Stock Compensation

- Grant date is when both parties understand the key terms and any required approval is obtained — not just the board meeting date.
- Awards fully vested at grant are expensed immediately.
- Since Accounting Standards Update (ASU) 2018-07, awards to nonemployees follow largely the same model as employee awards.

# ISC

## Business Process Automation

- The three-way match compares the purchase order, the receiving report and the vendor invoice — not the payment.
- Gaps in the invoice sequence suggest unbilled shipments (a completeness problem); duplicate numbers suggest occurrence problems.
- Data flow diagrams show how data moves, not documents or controls — use a flowchart to see controls.

## Data Management And Governance

- WHERE filters rows before grouping; HAVING filters groups after aggregation.
- Normalization reduces redundancy but can slow reporting queries, which is why data warehouses are often denormalized.
- Data under a legal hold must not be destroyed, even when the retention period has passed.

## Emerging Technology Considerations

- Each block contains the hash of the previous one, so changing a block breaks every later link — that's what makes tampering detectable.
- On a proof-of-work chain, someone controlling most of the computing power (a "51% attack") can rewrite recent blocks.
- Validating an AI model isn't a one-off: drift means performance must be monitored as the data changes.

## Incident Response

- Contain before you eradicate — cut off the attacker's access first, then remove the cause.
- Preserve evidence before wiping systems; reimaging first destroys forensic evidence.
- Restore only from backups known to be clean — ransomware may have been dormant in recent backups.

## Information Systems Fundamentals

- RTO is about time to restore; RPO is about how much data you can afford to lose, which drives how often you back up.
- Incremental backups are quickest to run but slowest to restore (the full backup plus every incremental); a differential restore needs only the full backup plus the latest differential.
- A VPN encrypts data in transit; it doesn't protect data stored on the device.

## It Audit And Advisory

- Auditing "around the computer" ignores processing — acceptable only for simple systems with a clear audit trail.
- When running test data through the client's program, confirm it's the version actually used in production.
- Benchmarking an automated control relies on change management having been effective all year.

## It General Controls

- Test removal of leavers against human resources termination dates, not the date access removal was requested.
- An access review only works if the user list is complete and reviewers judge whether access is appropriate — not just sign off.
- Shared or generic accounts defeat accountability: actions can't be traced to a person.

## Privacy Frameworks

- GDPR also applies to organizations outside the European Union that offer goods or services to, or monitor, people in it.
- Consent is only one lawful basis under GDPR; others include contract, legal obligation and legitimate interests.
- Tax preparers are financial institutions under GLBA, so the Safeguards Rule requires a written information security program.

## Security Fundamentals

- A password plus a personal identification number (PIN) isn't MFA — both are "something you know".
- To keep a message confidential, encrypt with the **recipient's** public key; to sign it, use the **sender's** private key.
- Hashing isn't encryption — it can't be reversed to recover the original data.

## Soc Engagements

- A SOC 3 report has no tests and results, so a user auditor can't rely on it to assess control risk.
- Exceptions in a Type 2 report don't automatically mean a qualified opinion — users still need to judge their effect.
- If user entities don't perform the complementary user entity controls, the service organization's controls may not meet their objectives.

## Systems Development Life Cycle

- Testing in production with live data is a control failure — use separate environments with masked data.
- User acceptance testing is done by users, not by the developers.
- The post-implementation review comes after go-live and asks whether the system met its objectives — it isn't part of testing.

## Third Party And Vendor Risk

- Outsourcing a process doesn't outsource the risk — the user entity remains responsible.
- A bridge letter covers the gap after the SOC report period, but it is management's statement and isn't audited.
- Put the right to audit in the contract before signing — it's hard to add later.

# TCP

## C Corporation Tax Compliance

- Accrued bonuses to employees are deductible for an accrual-basis corporation only if paid within 2½ months after year end.
- Accrued pay to a cash-basis shareholder who owns more than 50% is deductible only when actually paid.
- Federal income tax expense is added back in the book-to-tax reconciliation — it's never deductible.

## Entity Choice And Structuring

- The Section 1202 exclusion applies only to C corporation stock acquired at original issue — not S corporation stock or shares bought from another shareholder.
- A single-member LLC is ignored for income tax but treated as a separate entity for its employees' payroll taxes.
- An LLC can elect S corporation treatment — but must then meet every S rule, including one class of stock.

## Entity Distributions And Liquidations

- A stock dividend that shareholders could have taken in cash instead is taxable.
- The family attribution waiver fails if the shareholder keeps any interest — including as an officer, director or employee.
- In a liquidation of an 80%-owned subsidiary the parent recognizes no gain, but minority shareholders are taxed.
- Distributions can't make accumulated E&P negative — only operating losses can.

## Estate And Gift Tax Planning

- Portability doesn't apply to the generation-skipping transfer exemption.
- Gifts to a trust qualify for the annual exclusion only if beneficiaries get withdrawal rights ("Crummey" powers) that make them present interests.
- If the donor dies during the 5-year Section 529 election period, the amounts allocated to later years return to the estate.

## Individual Tax Planning Strategies

- Buying the same security in an IRA within 30 days triggers the wash sale rule — and that loss is lost permanently.
- A qualified charitable distribution counts toward required distributions but isn't deductible — it's simply left out of income.
- Stock held one year or less given to charity: the deduction is limited to basis, not fair market value.

## Multi Jurisdictional And International Basics

- Physical presence still creates nexus — Wayfair added economic nexus; it didn't replace physical presence.
- The FBAR is filed with the Financial Crimes Enforcement Network (FinCEN), separately from the income tax return.
- The foreign earned income exclusion and the foreign tax credit can't both be used on the same income.
- Green card holders are US residents taxed on worldwide income, even while living abroad.

## Partnership Planning

- A Section 754 election applies to all later transfers and distributions, and can be revoked only with Internal Revenue Service (IRS) consent.
- Nonrecourse debt adds to basis, but counts as at-risk only if it is qualified nonrecourse real estate financing.
- A partner can't be an employee of the partnership — no W-2 wages for partners.

## Personal Financial Planning

- HSA contributions require a high-deductible health plan; after 65, non-medical withdrawals are taxed but not penalized.
- Tax-equivalent yield uses the **marginal** tax rate, not the average rate.
- Diversification reduces company-specific risk but can't remove market (systematic) risk.

## Property Transactions Advanced Planning

- The installment method can't be used for losses — a loss is recognized in the year of sale.
- For an opportunity zone deferral, only the capital gain needs to be reinvested within 180 days, not the full sale proceeds.
- A like-kind exchange between related parties is taxed after all if either party disposes of the property within 2 years.

## Retirement Planning Strategies

- The backdoor Roth pro rata rule counts all traditional, SEP and SIMPLE IRA balances at year end — not just the account converted.
- Roth conversions can't be undone (recharacterized) since 2018.
- SIMPLE IRA withdrawals within the first 2 years of participation carry a 25% penalty, not 10%.
- SEP contributions must be made for all eligible employees at the same percentage of pay as the owner.

## S Corporation Planning

- The built-in gains tax applies only to gain built in at conversion — later appreciation isn't subject to it.
- Shareholders are taxed on their share of income even if the company keeps the cash — there's no deferral as with a C corporation.
- A limited liability company (LLC) taxed as an S corporation must keep distributions proportionate; operating-agreement allocations can create a second class of stock.

## Tax Research And Documentation

- Temporary regulations issued after 1988 expire after 3 years.
- Committee reports are legislative history — persuasive, but not binding authority.
- Revenue rulings carry less weight than regulations in court.

