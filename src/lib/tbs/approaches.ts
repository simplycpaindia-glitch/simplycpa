/**
 * Step-by-step walkthroughs for simulations, shown after grading. Keyed by
 * "subject/slug". Original SimplyCPA writing. A walkthrough set on the simulation
 * itself (Simulation.approach) takes precedence.
 */
export const SIM_APPROACHES: Record<string, string[]> = {
  "far/qualitative-characteristics": [
    "Read each comment and ask what it helps a reader do: predict or confirm (relevance), trust the number (faithful representation), or compare and check it (enhancing).",
    "Match the wording to a characteristic: \"confirm or correct expectations\" is confirmatory value, \"independent people reach the same amount\" is verifiability, \"same method each year\" is consistency within comparability.",
    "Then label it: only relevance and faithful representation are fundamental; everything else is enhancing.",
  ],
  "far/elements-of-financial-statements": [
    "First ask whether owners are involved: issuing shares is an investment by owners, dividends are distributions.",
    "Then ask whether it is central to the business: central activities give revenues and expenses, peripheral or incidental ones give gains and losses.",
    "Check the direction: an inflow or increase in equity is a revenue or gain; an outflow is an expense or loss.",
  ],
  "far/classifying-cash-flows": [
    "Start with the US GAAP exceptions you must memorize: interest paid and received and dividends received are operating; dividends paid are financing.",
    "Buying or selling long-term assets and investments is investing; borrowing, repaying principal and equity transactions are financing.",
    "Anything with no cash, such as stock issued for land, is a noncash disclosure, not a line in the statement.",
  ],
  "far/subsequent-events": [
    "For each event, find the root condition and ask whether it existed at the balance sheet date.",
    "If it did (a customer's finances already failing, a lawsuit already filed), the event is recognized: adjust the year-end numbers.",
    "If the cause arose after year-end (a fire, a new share issue), disclose it if significant, without adjusting.",
  ],
  "far/research-notes-and-subsequent-events": [
    "Pick the Topic before searching: 855 subsequent events, 205-40 going concern, 235 notes, 450 contingencies.",
    "Go to Section 25 for recognition questions and Section 50 for disclosure questions.",
    "Read the paragraph you find and check it answers the exact question asked before entering it in Topic-Subtopic-Section-Paragraph format.",
  ],
  "far/nfp-contributions": [
    "For each item, first ask: is the promise unconditional? Conditional promises (with a barrier and a right of return) aren't recognized yet.",
    "Then ask whether the donor restricted its use or timing: that decides the net asset class, not whether it is revenue.",
    "Remember that multi-year pledges are implicitly time-restricted, and services are recognized only if they need specialized skills or build a nonfinancial asset.",
  ],
  "far/nfp-statement-of-activities": [
    "List every restriction that was met during the year: that total is the release.",
    "Put all expenses in net assets without donor restrictions, then add revenues without restrictions and the releases to get that class's change.",
    "For the restricted class, add new restricted contributions and subtract the releases, then add the opening balances to get ending net assets.",
  ],
  "far/general-fund-journal-entries": [
    "Record the levy net of the expected uncollectible amount: revenue is the collectible part.",
    "Collections reduce the receivable; they aren't revenue again.",
    "A transfer out to another fund is an other financing use, and buying a capital asset is an expenditure, because governmental funds track current financial resources.",
  ],
  "far/choosing-the-fund": [
    "Ask who benefits from each activity: the government's general programs, a fee-paying public, or someone else whose money the government holds.",
    "Restricted revenue for a specific purpose goes to a special revenue fund; major construction to capital projects; saving for debt payments to debt service.",
    "Endowments where only the earnings can be spent on the government's programs are permanent funds; resources held for others are fiduciary.",
  ],
  "far/reportable-segments": [
    "Total revenue, profits, losses and assets across all segments before testing any one segment.",
    "Test each segment in the order given: revenue, then the absolute value of profit or loss against 10% of the greater of total profits or total losses, then assets.",
    "Once reportable segments are identified, check they cover at least 75% of external revenue, adding more if not.",
  ],
  "far/interim-reporting": [
    "Ask whether each cost benefits the whole year: if it does, spread it across the quarters.",
    "Use the estimated annual effective tax rate for interim tax expense, not the quarter's own rate.",
    "One-off gains and losses, and inventory losses expected to last, go in the quarter they happen.",
  ],
  "far/bank-reconciliation": [
    "Split the items into two lists: things the bank doesn't know yet (deposits in transit, outstanding checks) and things the company doesn't know yet (fees, bounced checks, collections, its own errors).",
    "Adjust the bank balance with the first list and the book balance with the second.",
    "Both sides must reach the same true balance; only the book-side items need journal entries.",
  ],
  "far/allowance-for-doubtful-accounts": [
    "Record the write-off against the allowance: no expense.",
    "For a recovery, reinstate the receivable first, then record the cash collected.",
    "At year-end, work out the required allowance from the aging, compare it with the balance after write-offs and recoveries, and book the difference as bad debt expense.",
  ],
  "far/inventory-cost-flow-methods": [
    "Add up goods available for sale (units and cost) first; every method splits that same total between ending inventory and cost of goods sold.",
    "FIFO: ending inventory comes from the latest purchases. LIFO (periodic): from the earliest layers.",
    "Weighted average: total cost ÷ total units, then multiply by units on hand. Check each pair adds back to goods available.",
  ],
  "far/lower-of-cost-and-nrv": [
    "Work out net realizable value for each line: selling price minus costs to complete and sell.",
    "Carry each line at the lower of cost and that figure, and add up the write-downs.",
    "Remember the split: FIFO and average use cost vs net realizable value; LIFO and retail still use lower of cost or market.",
  ],
  "far/capitalizing-and-depreciating-equipment": [
    "Build the capitalized cost first: price plus freight, installation and testing, minus discounts; leave out repairs of avoidable damage.",
    "Straight-line: (cost − salvage) ÷ life. Double-declining: twice the straight-line rate on the carrying amount, ignoring salvage in the rate.",
    "Sum-of-the-years'-digits: (cost − salvage) × remaining life ÷ sum of the digits. Check year 2 uses the new carrying amount or fraction.",
  ],
  "far/asset-impairment": [
    "Test recoverability first: compare the carrying amount with the undiscounted future cash flows.",
    "Only if it fails, measure the loss as carrying amount minus fair value.",
    "If the asset is held for sale instead, use fair value less costs to sell and stop depreciating; for held-and-used assets, never reverse a loss.",
  ],
  "far/capitalize-or-expense-intangibles": [
    "Ask how the intangible arose: bought (alone or in an acquisition) usually means capitalize; built internally usually means expense.",
    "Costs to successfully defend a patent are capitalized; research and development is expensed.",
    "For capitalized items, decide amortize (finite life) or test for impairment only (indefinite life and goodwill).",
  ],
  "far/goodwill-and-impairment": [
    "Goodwill at acquisition = consideration paid − fair value of identifiable net assets.",
    "Impairment = carrying amount of the reporting unit − its fair value, capped at the goodwill balance.",
    "If fair value exceeds carrying amount there is no loss, and a bargain purchase is a gain at acquisition, not goodwill.",
  ],
  "far/debt-and-equity-securities": [
    "Sort each investment into its category before calculating: trading, available-for-sale, held-to-maturity, or equity securities.",
    "Carry trading, available-for-sale and equity securities at fair value; held-to-maturity at amortized cost.",
    "Send the change in value to the right place: net income for trading and equity, other comprehensive income for available-for-sale.",
  ],
  "far/equity-method-investment": [
    "Take the investor's percentage of the investee's net income as the starting point.",
    "Reduce it by the extra depreciation on any excess paid over book value for depreciable assets.",
    "Investment balance = cost + equity income − dividends. Implied goodwill is any excess not assigned to identifiable assets.",
  ],
  "far/lease-classification": [
    "Run through the five criteria for each lease, stopping at the first one met.",
    "Ownership transfer, a purchase option reasonably certain to be exercised, a major part of the economic life, payments substantially all of fair value, or a specialized asset: any one makes it a finance lease.",
    "If none is met, it is an operating lease for the lessee, still on the balance sheet.",
  ],
  "far/finance-vs-operating-lease": [
    "Measure the liability as the present value of the payments; the right-of-use asset starts at the same amount.",
    "Finance lease: interest is the opening liability × rate; amortization is the asset ÷ term; add them for total expense.",
    "Operating lease: one straight-line cost each year. Reduce the liability by the payment net of interest in both cases.",
  ],
  "far/loss-contingencies": [
    "For each matter, decide the likelihood: probable, reasonably possible or remote.",
    "Accrue only probable and estimable losses: the best estimate, or the low end of a range when no amount is more likely.",
    "Reasonably possible losses are disclosed only; gain contingencies are never accrued.",
  ],
  "far/payroll-sales-tax-and-accrued-interest": [
    "Separate sales tax from revenue first: if the total includes tax, divide by (1 + rate).",
    "Net pay is gross pay minus every withholding; the employer's own payroll taxes are the only payroll expense beyond wages.",
    "Accrued interest = principal × rate × months outstanding ÷ 12; classify the note by when it is due.",
  ],
  "far/bonds-effective-interest": [
    "Price the bonds: present value of the face amount plus present value of the interest payments, both at the market rate.",
    "Year 1 interest expense = issue price × market rate; cash paid = face × stated rate; the difference is the amortization.",
    "Roll the carrying amount forward and use it for Year 2. Issuance costs reduce the carrying amount of the debt.",
  ],
  "far/bond-issue-and-retirement-entries": [
    "Issue: debit cash for the proceeds, credit bonds payable at face and the premium for the excess.",
    "Retirement: remove the face amount and the unamortized discount or premium together.",
    "Compare the cash paid with that carrying amount: paying more is a loss, paying less a gain.",
  ],
  "far/basic-and-diluted-eps": [
    "Basic EPS numerator: net income minus cumulative preferred dividends for the year, declared or not.",
    "Denominator: weighted-average shares, with stock dividends and splits applied retroactively.",
    "Diluted: add option shares by the treasury stock method and convertibles by if-converted (after-tax interest added back), including only those that lower EPS.",
  ],
  "far/stock-issuance-dividends-and-treasury-stock": [
    "Issue: credit common stock at par and the rest to additional paid-in capital.",
    "Small stock dividend: move market value out of retained earnings; large: par value only.",
    "Treasury stock at cost; on resale, the difference goes to paid-in capital from treasury stock, never to income.",
  ],
  "far/allocating-the-transaction-price": [
    "Find each obligation's standalone selling price and add them up.",
    "Allocate the contract price in proportion: each standalone price ÷ the total, times the transaction price.",
    "Recognize each part when (or as) it is satisfied, and treat cash received for work not yet done as a contract liability.",
  ],
  "far/research-revenue-recognition": [
    "Everything is in Topic 606, Subtopic 10.",
    "Recognition questions (the contract, distinct obligations, when control passes) are in Section 25; measurement (transaction price, variable consideration, allocation) is in Section 32.",
    "Confirm the paragraph lists exactly the criteria the question asks about before entering it.",
  ],
  "far/current-and-deferred-tax": [
    "Start from pretax book income, remove permanent differences, then adjust for temporary differences to get taxable income.",
    "Current tax expense = taxable income × the current rate.",
    "Deferred balances = cumulative temporary differences × the enacted future rate; total expense = current + change in deferred. All deferred taxes are noncurrent.",
  ],
  "far/temporary-vs-permanent-differences": [
    "Ask whether the difference ever reverses: if never, it's permanent and creates no deferred tax.",
    "If it reverses, ask which comes first: income taxed later (or deductions taken earlier) creates a deferred tax liability.",
    "Income taxed before it is earned, or expenses deducted later than booked, creates a deferred tax asset.",
  ],
  "far/classifying-accounting-changes": [
    "Decide the type first: a new method (principle), a new estimate, a change in reporting entity, or a fix of a mistake (error).",
    "A change in depreciation method counts as an estimate change effected by a change in principle.",
    "Then apply the treatment: principle and entity retrospective, estimate prospective, error restated.",
  ],
  "far/correcting-prior-period-errors": [
    "Work out the effect of the error on each year's income before tax, then after tax.",
    "Correct the prior-year effect through opening retained earnings of the current year, net of tax.",
    "Remember inventory errors reverse in the next year, so the two-year total is right even if the yearly figures aren't.",
  ],
  "far/consolidation-with-noncontrolling-interest": [
    "Goodwill = consideration + fair value of the noncontrolling interest − fair value of identifiable net assets.",
    "Eliminate 100% of intercompany sales, and remove the unrealized profit still in the buyer's ending inventory.",
    "For upstream sales, the unrealized profit reduces the noncontrolling interest's share of income; downstream it doesn't.",
  ],
  "far/acquisition-method-costs": [
    "Include contingent consideration at its acquisition-date fair value in the price.",
    "Expense legal and due diligence fees; share issue costs reduce paid-in capital; debt issue costs reduce the debt.",
    "Goodwill = total consideration − fair value of identifiable net assets acquired.",
  ],
  "far/detect-correct-receivables": [
    "Read each exhibit and compare it with what was recorded in the draft.",
    "A sale of receivables without recourse removes them; a bounced check puts the receivable back; a deposit in transit needs no entry.",
    "For the allowance, work out the required balance and book only the difference.",
  ],
  "far/detect-correct-inventory": [
    "Check the shipping terms on every year-end shipment: under FOB destination the seller still owns goods in transit.",
    "Consigned goods belong to the supplier (consignor), so take them out of the client's inventory.",
    "Then apply lower of cost and net realizable value line by line and record shrinkage found in the count.",
  ],
  "far/detect-correct-fixed-assets": [
    "Capitalize costs that get the asset ready for use, such as installation, and depreciate them with the asset.",
    "Routine servicing is expense; land is separate from equipment and isn't depreciated.",
    "A scrapped asset comes off together with its accumulated depreciation, with any remaining carrying amount as a loss.",
  ],
  "far/detect-correct-revenue": [
    "For each item, ask whether the work has been done, not whether cash arrived or an invoice went out.",
    "Cash received in advance is a contract liability until earned; spread a service contract over its months.",
    "Completed but unbilled work is revenue; FOB shipping point means control passed when the goods shipped.",
  ],
  "far/detect-correct-liabilities": [
    "For every later invoice, payment and letter, ask whether the obligation existed at year-end.",
    "December services and goods received by year-end belong in the year's liabilities; January receipts don't.",
    "Accrue interest to the year-end date, probable and estimable lawsuits, and warranty costs for the year's sales.",
  ],
  "far/detect-correct-investments": [
    "Mark each security to fair value and send the change to the right place: equity securities through net income, available-for-sale debt through other comprehensive income.",
    "Record dividends when declared, as a receivable if not yet paid.",
    "Interest received on the coupon date is income for the period it covers.",
  ],
  "far/detect-correct-leases": [
    "Check each lease is on the balance sheet at commencement at the present value of the payments.",
    "Short-term leases (12 months or less, with the election) and usage-based variable payments are expensed as incurred.",
    "For finance leases, record interest on the liability and amortize the right-of-use asset separately.",
  ],
  "far/detect-correct-income-taxes": [
    "Rebuild taxable income from book income: remove permanent differences, then adjust for each temporary difference.",
    "Correct current tax to taxable income × rate.",
    "Compute deferred taxes only from temporary differences and check the total expense against book income less permanent differences, times the rate.",
  ],
  "far/detect-correct-bonds": [
    "Recompute interest expense with the effective rate on the carrying amount, not the stated rate on face.",
    "Issuance costs reduce the carrying amount of the debt instead of sitting as an asset.",
    "Reclassify bonds maturing within a year as current, and on early retirement remove the full carrying amount and record the gain or loss.",
  ],
  "aud/is-independence-impaired": [
    "Identify who holds the interest: a covered member (the engagement team, people who can influence the engagement, partners in the same office) or someone further away.",
    "A direct financial interest held by a covered member impairs independence at any size; an indirect one only if material to them.",
    "For services, ask whether the firm takes on management responsibilities; for relatives, whether they hold key positions or material interests.",
  ],
  "aud/threats-to-independence": [
    "Read what the situation makes the firm want or do: gain from the client (self-interest), promote it (advocacy), check its own work (self-review).",
    "Closeness to the client is familiarity; pressure from it is undue influence; opposing it in a dispute is adverse interest; acting as management is management participation.",
    "Name the threat first, then think about whether safeguards could reduce it to an acceptable level.",
  ],
  "aud/engagement-letter-review": [
    "Check each sentence against what an engagement letter must say: the objective, reasonable (not absolute) assurance, and management's responsibilities.",
    "Reject any wording that promises an unmodified opinion, guarantees detection of all fraud, or shifts management's duties to the auditor.",
    "Keep sentences that are already correct; don't fix what isn't broken.",
  ],
  "aud/accepting-a-new-client": [
    "Before accepting, the successor must communicate with the predecessor, with the client's permission, about integrity and disagreements.",
    "Confirm the preconditions for an audit and agree the terms in writing.",
    "Reviewing the predecessor's working papers for opening balances is optional and happens after acceptance.",
  ],
  "aud/setting-materiality": [
    "Apply the given percentage to the benchmark for overall materiality.",
    "Performance materiality and the clearly trivial threshold are lower, set by the percentages in the facts.",
    "Misstatements below clearly trivial needn't be accumulated; revise materiality if the actual results differ from the planning figures.",
  ],
  "aud/strategy-or-audit-plan": [
    "Big-picture decisions (scope, timing, direction, deadlines, resources) belong in the overall audit strategy.",
    "The specific nature, timing and extent of each procedure belongs in the audit plan.",
    "Ask whether the item decides how the audit is shaped or what exactly the team will do: that tells you which document.",
  ],
  "aud/coso-components": [
    "Tone at the top, ethics, competence and board oversight: control environment.",
    "Identifying and analyzing risks: risk assessment. Specific actions like approvals and reconciliations: control activities.",
    "Getting the right information to the right people: information and communication. Checking controls still work over time: monitoring.",
  ],
  "aud/segregation-of-duties": [
    "Label each duty in the arrangement as authorization, custody of assets or recording.",
    "Two of these in one person's hands is a problem: they could commit an error or fraud and also hide it.",
    "If the person has only one of the three, choose \"none\".",
  ],
  "aud/audit-risk-model": [
    "Rearrange the model: detection risk = audit risk ÷ (inherent risk × control risk).",
    "Put the percentages in as decimals and convert the answer back to a whole-number percentage.",
    "Lower acceptable detection risk means more, better or later substantive procedures; detection risk is the only component the auditor controls.",
  ],
  "aud/inherent-control-or-detection-risk": [
    "Ask where the risk comes from: the nature of the item (complexity, theft, obsolescence) is inherent risk.",
    "Weak or skipped client controls point to control risk.",
    "Problems in the auditor's own work (sample sizes, staffing, procedures) affect detection risk.",
  ],
  "aud/fraud-risk-factors": [
    "Pressure to hit targets or avoid breaching covenants is incentive or pressure.",
    "Weak oversight, complex or unusual transactions and poor controls create opportunity.",
    "A culture of aggressive accounting or disregard for controls is attitude or rationalization.",
  ],
  "aud/responding-to-fraud-risk": [
    "List what's required in every audit: the team discussion, the presumed revenue fraud risk and the three responses to management override.",
    "Those three are testing journal entries, reviewing estimates for bias and evaluating unusual transactions.",
    "Everything else is a tailored response chosen because of the specific risks identified.",
  ],
  "aud/tests-of-controls-or-substantive": [
    "Ask what the procedure tells you: whether a control worked (test of controls) or whether an amount is right (substantive).",
    "Inspecting for approvals and reperforming a control are tests of controls; confirming balances and recalculating amounts are substantive.",
    "Remember inquiry alone is never enough to show a control operates.",
  ],
  "aud/vouching-and-tracing": [
    "Find the starting point: if it starts from recorded entries, it's vouching; if from source documents, it's tracing.",
    "Vouching tests existence or occurrence (overstatement).",
    "Tracing tests completeness (understatement): for example, receiving reports traced into payables.",
  ],
  "aud/attribute-sampling-evaluation": [
    "Sample deviation rate = deviations ÷ sample size.",
    "Read the upper deviation limit from the table, then subtract the sample rate to get the allowance for sampling risk.",
    "Compare the upper limit, not the sample rate, with the tolerable rate to decide on reliance.",
  ],
  "aud/monetary-unit-sampling": [
    "Sampling interval = population book value ÷ sample size (or the size the facts give).",
    "For items below the interval, tainting = misstatement ÷ book value, and projected misstatement = tainting × interval.",
    "Items at or above the interval count at their actual misstatement; add everything for the total projected misstatement.",
  ],
  "aud/matching-procedures-to-assertions": [
    "Ask what could go wrong that the procedure would catch: a fake balance (existence), a missing one (completeness), or a wrong amount (valuation).",
    "Confirmations test existence; searching later payments for unrecorded liabilities tests completeness.",
    "Aging and collections after year-end test valuation of receivables.",
  ],
  "aud/reliability-of-evidence": [
    "Prefer evidence from independent outside sources over evidence from the client.",
    "Prefer what the auditor obtains directly (observation, recalculation) over what is given to them.",
    "Documents beat oral answers, originals beat copies, and strong controls make internal evidence more reliable.",
  ],
  "aud/analytical-ratios": [
    "Gross margin = (sales − cost of goods sold) ÷ sales for each year.",
    "Days' sales in receivables = year-end receivables ÷ sales × 365, to one decimal.",
    "Then ask which misstatement would explain the movement, and point extra work at the area the trend flags.",
  ],
  "aud/analytical-procedures-in-the-audit": [
    "Analytical procedures are required in planning and in the final overall review.",
    "They're optional as substantive procedures.",
    "Precision improves with disaggregated data, reliable sources and a well-built expectation.",
  ],
  "aud/evaluating-an-estimate": [
    "If management's figure is inside the auditor's range, there's no misstatement.",
    "If it's outside, the misstatement is at least the distance to the nearest end of the range.",
    "With a point estimate, the misstatement is the full difference; judgmental differences can also show management bias.",
  ],
  "aud/approaches-to-auditing-estimates": [
    "Looking at what happened after year-end (sales, claims paid) uses events up to the report date.",
    "Checking management's method, data and assumptions tests management's process.",
    "Building your own figure or range is developing an independent estimate.",
  ],
  "aud/going-concern-conditions-and-reporting": [
    "Sort each item: conditions that raise doubt (losses, defaults, losing a key customer) or management's plans that may ease it.",
    "Plans count only if they're probable of being carried out and of working.",
    "Substantial doubt with adequate disclosure means an unmodified opinion with a going concern section; inadequate disclosure modifies the opinion.",
  ],
  "aud/identifying-related-parties": [
    "Look for control or significant influence, not trading volume.",
    "Owners of more than 10%, management and their close family, affiliates, equity-method investees and employee benefit trusts managed by management are related parties.",
    "A large customer or supplier with no ownership or control link isn't.",
  ],
  "aud/general-or-application-controls": [
    "Controls over access, program changes, operations and backups cover every system: general IT controls.",
    "Controls inside one application that check its transactions (edit checks, limit tests) are application controls.",
    "If the general controls fail, the auditor can't rely on the automated application controls.",
  ],
  "aud/application-control-types": [
    "Rejects values outside a range: limit check. Rejects values not in the master file: validity check.",
    "Won't save until fields are filled: completeness check. Extra calculated digit: check digit.",
    "Totals of meaningless numbers across a batch: hash total; counts of records: record count; order of numbers: sequence check.",
  ],
  "aud/whose-work-is-it": [
    "Ask who hired or employs the person: the audit firm (auditor's specialist) or the client (management's specialist).",
    "Client staff doing audit-type work are internal auditors; another firm auditing part of the group is a component auditor.",
    "Whoever it is, the auditor remains solely responsible for the opinion.",
  ],
  "aud/using-internal-auditors": [
    "Internal audit can reduce the external auditor's procedures, or give direct assistance under supervision.",
    "It can't take over judgment-heavy areas, and its work must be evaluated and partly reperformed.",
    "It never reduces the external auditor's responsibility for the opinion.",
  ],
  "aud/representation-letter-review": [
    "Check the date: it must be the same as the auditor's report date.",
    "Check the content: responsibility for the statements, all information given, uncorrected misstatements summarized, fraud disclosed, every period covered.",
    "Check the signatures: the chief executive and chief financial officer.",
  ],
  "aud/communicating-at-completion": [
    "Significant deficiencies and material weaknesses go to management and those charged with governance in writing.",
    "Significant findings (difficulties, disagreements, uncorrected misstatements) go to those charged with governance.",
    "Planned scope and timing can be shared in overview, but never the detail of planned procedures.",
  ],
  "aud/choosing-the-opinion": [
    "First decide: is it a misstatement or a scope limitation?",
    "Then decide: material only, or material and pervasive?",
    "Misstatement: qualified or adverse. Scope limitation: qualified or disclaimer.",
  ],
  "aud/audit-report-review": [
    "Check the layout: title with \"independent\", the opinion section first, then basis for opinion.",
    "Check the wording: US GAAS, independence and ethics, reasonable (not absolute) assurance.",
    "Check the date (when sufficient evidence was obtained) and the signature (the firm's name).",
  ],
  "aud/which-engagement": [
    "Reasonable assurance with detailed testing is an audit; limited assurance from inquiry and analytics is a review.",
    "No assurance with a report always issued is a compilation; no assurance and no report is a preparation.",
    "Findings only, with no opinion or conclusion, is agreed-upon procedures.",
  ],
  "aud/review-procedures": [
    "Reviews rest on inquiry and analytical procedures, plus a representation letter and reading the statements.",
    "Confirmations, observations, tests of controls and lawyers' letters aren't part of a review.",
    "Do more only if something looks wrong.",
  ],
  "aud/choosing-the-soc-report": [
    "For a user's financial statement auditor: SOC 1. For trust services criteria (security, availability and so on) for informed users: SOC 2. For the public: SOC 3.",
    "Design at a point in time is Type 1; operating effectiveness over a period is Type 2.",
    "Match each need to both the report and the type.",
  ],
  "aud/research-auditing-standards": [
    "Pick the right body of standards: AU-C for audits, AR-C for preparation, compilation and review, AT-C for attestation.",
    "Use the number map: AU-C 500s evidence (505 confirmations, 580 representations, 620 specialists), 570 going concern.",
    "AR-C 90 is a review of financial statements; check the section title matches before entering it.",
  ],
  "aud/detect-correct-confirmations": [
    "The auditor must control the requests: sending and receiving, not the client.",
    "Investigate every exception and follow up every nonresponse with alternative procedures, such as checking cash received after year-end.",
    "Use negative confirmations only for low-risk, low-value, homogeneous populations with expected low exception rates.",
  ],
  "aud/detect-correct-inventory-observation": [
    "Test counts in both directions: from records to floor for existence, from floor to records for completeness.",
    "Control the count tags and capture the last receiving and shipping documents for cutoff.",
    "Note damaged or obsolete goods for valuation, and observe the client's staff counting rather than counting for them.",
  ],
  "aud/detect-correct-sampling": [
    "Compare the upper deviation limit, not the sample rate, with the tolerable rate.",
    "Samples must be representative; a voided item can be replaced if it was properly voided.",
    "Look at the nature of each deviation (a forged signature is a fraud signal) and project misstatements to the population.",
  ],
  "aud/detect-correct-completion": [
    "Evaluate uncorrected misstatements in total, including qualitative factors, not one by one.",
    "Date the representation letter as of the report date and run subsequent events procedures up to that date.",
    "Tell those charged with governance about uncorrected misstatements; clearly trivial items needn't be accumulated.",
  ],
  "reg/circular-230-conduct": [
    "Start with contingent fees: they're banned for preparing an original return but allowed in examinations, certain refund claims, interest and penalty matters, and court cases.",
    "A practitioner who learns of an error must tell the client and explain the consequences, but needn't fix it or report it.",
    "For each situation, decide whether the rule permits, prohibits or requires the conduct.",
  ],
  "reg/irs-deadlines-and-statute-of-limitations": [
    "Default assessment period: three years from the later of the due date or the filing date.",
    "Six years for omitting more than 25% of reported gross income; no limit for fraud or a missing return.",
    "Refund claims: three years from filing or two years from payment, whichever is later. The 90-day letter is the deadline for Tax Court.",
  ],
  "reg/federal-tax-penalties-calculation": [
    "Count months late, rounding any part month up to a full month.",
    "Failure to pay is 0.5% per month of the unpaid tax; failure to file is 5% per month (up to 25%), reduced by the failure-to-pay penalty for the same months.",
    "Accuracy-related penalty: 20% of the underpayment; civil fraud: 75%.",
  ],
  "reg/contract-formation-and-enforceability": [
    "Illegal purpose: void. A minor's contract for non-necessities, or one induced by fraud or duress: voidable.",
    "Missing a required writing makes a valid contract unenforceable: goods of $500 or more, land, and contracts longer than a year.",
    "If none of these apply, it's valid and enforceable.",
  ],
  "reg/business-entity-liability-and-formation": [
    "Sole proprietors and general partners have unlimited personal liability, and those entities need no state filing.",
    "Limited partners (who don't manage), LLC members and shareholders risk only their investment.",
    "Every limited-liability form needs a filing with the state.",
  ],
  "reg/chapter-7-dischargeable-debts": [
    "Ordinary unsecured debts (credit cards, medical bills) are discharged.",
    "Support obligations, recent taxes, government fines and penalties, and most student loans survive.",
    "Debts obtained by fraud, such as through a materially false financial statement, survive too.",
  ],
  "reg/basis-purchase-gift-inheritance": [
    "Purchased property: cost plus costs to acquire and get it ready.",
    "Gift: carry over the donor's basis; if value was below basis at the gift, use that value to measure a loss, and between the two figures there's no gain or loss.",
    "Inherited property: fair market value at death.",
  ],
  "reg/like-kind-exchange-with-boot": [
    "Amount realized = fair value of property received + cash (boot) received.",
    "Gain realized = amount realized − adjusted basis given up; gain recognized = the lesser of gain realized and boot.",
    "Deferred gain = realized − recognized; new basis = fair value of the new property − deferred gain.",
  ],
  "reg/gross-income-inclusions-and-exclusions": [
    "Start from the rule: everything is income unless a specific exclusion applies.",
    "Common exclusions: municipal bond interest, gifts and inheritances, scholarships for tuition and required books, life insurance death benefits.",
    "Scholarship money for room and board, jury pay, prizes and found money are included.",
  ],
  "reg/adjustments-vs-itemized-deductions": [
    "Adjustments (above the line): half of self-employment tax, student loan interest, deductible IRA contributions.",
    "Itemized deductions: home mortgage interest, state and local taxes, charitable gifts, medical over the floor.",
    "Never deductible: federal income tax, commuting and alimony under post-2018 divorce agreements.",
  ],
  "reg/filing-status-determination": [
    "Fix the status on December 31: married couples can file jointly.",
    "A spouse who died during the year still allows joint filing for that year; for the next two years a qualifying surviving spouse with a dependent child uses joint rates.",
    "After that, or for unmarried taxpayers maintaining a home for a qualifying person, head of household; otherwise single.",
  ],
  "reg/retirement-distribution-taxation": [
    "Traditional IRA and 401(k) money is taxed as ordinary income when withdrawn.",
    "Qualified Roth distributions (after five years and age 59½) are tax-free; withdrawals of Roth contributions come out first and tax-free.",
    "The 10% additional tax applies only before 59½ and only when no exception fits.",
  ],
  "reg/c-corporation-book-to-taxable-income": [
    "Start from book income and add back federal income tax, fines and the nondeductible half of meals.",
    "Subtract tax-exempt interest to get taxable income before the dividends received deduction.",
    "Apply the deduction percentage for the ownership level, then the 21% rate.",
  ],
  "reg/s-corporation-shareholder-basis": [
    "Start with opening stock basis and add all income items, including tax-exempt income.",
    "Then subtract distributions: up to basis they're tax-free; any excess is capital gain.",
    "Then subtract nondeductible expenses and losses to get year-end basis.",
  ],
  "reg/partnership-contribution-with-liability": [
    "Starting basis = the property's basis contributed.",
    "Subtract the mortgage the partnership takes over, then add back the partner's share of partnership debt; gain arises only if net debt relief exceeds basis.",
    "The partnership takes the partner's basis in the property; year-end basis adds the partner's share of income.",
  ],
  "reg/taxable-gifts-calculation": [
    "Exclude direct payments of tuition and medical bills entirely, as well as gifts to a citizen spouse and to charity.",
    "For every other donee, subtract the annual exclusion from what that person received.",
    "Add the taxable amounts for the year's total.",
  ],
  "reg/fringe-benefits-taxability": [
    "Health insurance, the first $50,000 of group-term life cover, de minimis items and working condition fringes are excluded.",
    "The cost of group-term life above $50,000 is taxable.",
    "Cash and cash equivalents, such as gift cards, are always taxable whatever the amount.",
  ],
  "reg/unrelated-business-income": [
    "Test each item: a trade or business, regularly carried on, not substantially related to the exempt purpose.",
    "Passive income (dividends, interest, most rents) is excluded unless debt-financed.",
    "Activities run entirely by volunteers and sales of donated goods are excluded.",
  ],
  "reg/return-preparer-penalties": [
    "Unreasonable position: the greater of $1,000 or 50% of the fee for that return.",
    "Willful or reckless conduct: the greater of $5,000 or 75% of the fee.",
    "Compute both figures for each preparer and take the larger.",
  ],
  "reg/choosing-a-forum-for-a-tax-dispute": [
    "Want to settle without court after a 30-day letter: IRS Appeals.",
    "Litigate without paying first: Tax Court. A jury: District Court (after paying).",
    "Refund suit with no jury in a court hearing only claims against the US: Court of Federal Claims.",
  ],
  "reg/estimated-tax-safe-harbors": [
    "Work out 90% of this year's tax and 100% of last year's (110% if last year's adjusted gross income was over the threshold).",
    "The required annual payment is the lower of the two.",
    "Divide by four for each installment.",
  ],
  "reg/offer-and-acceptance": [
    "Advertisements are generally invitations to deal, not offers.",
    "Acceptance is effective when sent (the mailbox rule); revocation only when received; a conditional acceptance is a counteroffer.",
    "A merchant's signed firm offer can't be revoked during its stated period.",
  ],
  "reg/agent-authority-and-principal-liability": [
    "Express actual authority is what the principal said; implied authority is what is reasonably needed to do the job.",
    "Apparent authority comes from what the principal led third parties to believe, such as not telling a regular supplier of a dismissal.",
    "Ratification binds the principal only with full knowledge of the facts.",
  ],
  "reg/chapter-7-distribution-priority": [
    "Pay secured creditors from their collateral first.",
    "Pay priority claims in order (administrative expenses, then wages within the limit, then taxes), each in full before the next.",
    "Share what's left among general unsecured creditors pro rata; the recovery percentage is what's left ÷ their total claims.",
  ],
  "reg/depreciation-macrs-and-real-property": [
    "Remove land from the building's cost before depreciating.",
    "Equipment: cost × the first-year table rate (which builds in the half-year convention).",
    "Building: basis ÷ 39 years (27.5 for residential rental) for a full year, then apply the mid-month convention for the months in service.",
  ],
  "reg/wash-sales-and-related-party-losses": [
    "A loss on shares rebought within 30 days is disallowed and added to the basis of the new shares.",
    "A loss on a sale to a related party (such as a sibling) is disallowed.",
    "The buyer can use that disallowed loss only to reduce a later gain, never to create a loss.",
  ],
  "reg/gross-income-calculation": [
    "A state tax refund is taxable only to the extent the deduction gave a tax benefit last year.",
    "Canceled debt is income except to the extent the taxpayer was insolvent.",
    "Add the taxable parts of each item for the total.",
  ],
  "reg/medical-and-investment-interest-deductions": [
    "Medical floor = adjusted gross income × the floor percentage; deduct only expenses above it.",
    "Investment interest is deductible up to net investment income.",
    "Any excess investment interest carries forward to future years.",
  ],
  "reg/refundable-and-nonrefundable-credits": [
    "Fully refundable: the earned income credit and the premium tax credit.",
    "Partly refundable: the child tax credit and the American opportunity credit.",
    "Most others (lifetime learning, dependent care, foreign tax) only reduce tax to zero.",
  ],
  "reg/early-distributions-and-ira-basis": [
    "Apply the 10% additional tax only to the taxable part of an early distribution.",
    "With nondeductible contributions, work out the nontaxable fraction: basis ÷ total IRA value.",
    "Apply that fraction to the withdrawal: the rest is taxable, and subject to the 10% if early.",
  ],
  "reg/book-tax-differences": [
    "Ask whether the difference ever reverses.",
    "Municipal interest, fines and the nondeductible half of meals never reverse: permanent.",
    "Depreciation methods, accrued warranties and allowance-based bad debts differ only in timing: temporary.",
  ],
  "reg/s-corporation-loss-limits-debt-basis": [
    "Deduct losses first against stock basis, then against debt basis from loans made directly to the corporation.",
    "Anything beyond both is suspended and carried forward, not lost.",
    "Year-end stock and debt basis can't go below zero.",
  ],
  "reg/partnership-property-distribution": [
    "Cash reduces the partner's outside basis first; cash above basis is gain.",
    "Property takes the partnership's basis, but never more than the partner's remaining basis.",
    "Outside basis after the distribution = opening basis − cash − basis given to the property.",
  ],
  "reg/estate-tax-base": [
    "Subtract funeral and administration expenses, debts, the marital deduction and the charitable deduction from the gross estate: that's the taxable estate.",
    "Add adjusted taxable gifts made during life to get the estate tax base.",
    "Apply the rates, then subtract the unified credit to get the tax due.",
  ],
  "reg/payroll-and-self-employment-taxes": [
    "Employee Social Security: 6.2% of wages up to the wage base; Medicare 1.45% of all wages.",
    "Additional Medicare tax: 0.9% on wages above the threshold, withheld from the employee only.",
    "Self-employment tax: 92.35% of net earnings × 15.3% (Social Security only up to the base); half is deductible.",
  ],
  "reg/exempt-organization-annual-returns": [
    "Private foundations always file Form 990-PF.",
    "Public charities file by size: 990-N for the smallest, 990-EZ for mid-size, 990 for the largest.",
    "Unrelated business income is reported on Form 990-T.",
  ],
  "bar/liquidity-and-activity-ratios": [
    "Current ratio = current assets ÷ current liabilities; quick ratio drops inventory and prepaids from the numerator.",
    "Receivable turnover = sales ÷ average receivables; days sales outstanding = 365 ÷ that turnover.",
    "Inventory turnover uses cost of goods sold ÷ average inventory; return on equity = net income ÷ average equity.",
  ],
  "bar/flexible-budget-variances": [
    "Price and rate variances: (actual price − standard price) × actual quantity.",
    "Quantity and efficiency variances: (actual quantity − standard quantity allowed for actual output) × standard price.",
    "Fixed overhead spending variance = actual fixed overhead − budgeted; label each favorable or unfavorable by whether it lowers cost.",
  ],
  "bar/types-of-data-analytics": [
    "What happened? Descriptive. Why did it happen? Diagnostic.",
    "What will happen? Predictive (forecasts, regression).",
    "What should we do? Prescriptive (optimization, recommendations).",
  ],
  "bar/goodwill-noncontrolling-interest-and-bargain-purchase": [
    "Goodwill = consideration + fair value of the noncontrolling interest − fair value of identifiable net assets.",
    "The noncontrolling interest starts at its fair value, and assets are stepped up to fair value on consolidation.",
    "If the result is negative, reassess, then recognize a bargain purchase gain in earnings instead of goodwill.",
  ],
  "bar/hedge-classification-and-accounting": [
    "Ask what is being protected: an existing asset, liability or firm commitment (fair value hedge) or future cash flows (cash flow hedge).",
    "A swap from fixed to variable hedges fair value; variable to fixed hedges cash flows; a forward for a forecasted purchase hedges cash flows.",
    "Fair value hedges go to earnings; cash flow hedges go to other comprehensive income until the hedged item affects earnings.",
  ],
  "bar/translation-and-remeasurement-rates": [
    "Translation (current rate method): all assets and liabilities at the current rate, income items at the average rate, equity at historical rates.",
    "Remeasurement (temporal method): monetary items at the current rate, nonmonetary items and their expenses (inventory at cost, depreciation) at historical rates.",
    "Translation differences go to other comprehensive income; remeasurement differences go to earnings.",
  ],
  "bar/net-periodic-pension-cost": [
    "Interest cost = opening obligation × discount rate; expected return = opening plan assets × expected rate.",
    "Net periodic cost = service cost + interest cost − expected return + amortizations.",
    "Only service cost goes in operating income; the balance sheet shows the funded status (obligation − plan assets).",
  ],
  "bar/stock-options-expense-with-forfeitures": [
    "Total cost = options expected to vest × grant-date fair value.",
    "Spread it over the service period, recognizing cumulative cost to date each year.",
    "When options are forfeited, reverse their cost already recognized in the period of forfeiture; each year's expense = cumulative cost to date − cost recognized before.",
  ],
  "bar/revenue-timing-special-arrangements": [
    "Check the three over-time tests: the customer benefits as you perform, controls the asset as it's built, or the asset has no alternative use with a right to payment.",
    "A license to software as it exists is a right to use (point in time); a brand license with ongoing support is a right to access (over time).",
    "For consignment, revenue waits until the consignee sells to the end customer.",
  ],
  "bar/sales-type-lease-lessor": [
    "Sales revenue = present value of the lease payments; cost of goods sold = carrying amount (less the present value of any unguaranteed residual).",
    "Selling profit = revenue − cost of goods sold, recognized at commencement.",
    "Interest income = net investment × rate; the net investment falls by the payment net of interest.",
  ],
  "bar/diluted-earnings-per-share": [
    "Basic EPS = (net income − preferred dividends) ÷ weighted-average shares.",
    "Options: incremental shares = shares issued − shares bought back at the average market price.",
    "Diluted EPS adds the incremental shares to the denominator, including only securities that reduce EPS.",
  ],
  "bar/modified-accrual-recognition": [
    "Revenue counts when measurable and available (property taxes collected within 60 days of year-end).",
    "Amounts collected later, or received before eligibility requirements are met, are deferred inflows or liabilities.",
    "Buying a capital asset in a governmental fund is an expenditure.",
  ],
  "bar/funds-to-government-wide-reconciliation": [
    "Add capital assets (net of depreciation): funds don't report them.",
    "Subtract long-term liabilities like bonds and compensated absences.",
    "Add back revenue deferred only because it wasn't available, and add internal service funds that serve governmental activities.",
  ],
  "bar/leverage-coverage-and-dupont": [
    "Times interest earned = earnings before interest and taxes ÷ interest expense.",
    "Debt-to-equity = total liabilities ÷ total equity; net profit margin = net income ÷ sales.",
    "Return on equity = margin × asset turnover × equity multiplier; check it against net income ÷ equity.",
  ],
  "bar/cost-volume-profit": [
    "Contribution margin per unit = price − variable cost; ratio = margin ÷ price.",
    "Break-even units = fixed costs ÷ unit margin; break-even dollars = fixed costs ÷ the ratio.",
    "Target profit units = (fixed costs + target profit) ÷ unit margin; margin of safety = expected sales − break-even sales.",
  ],
  "bar/structured-and-unstructured-data": [
    "Data that fits fixed rows and columns (database tables, fixed spreadsheets) is structured.",
    "Data that carries its own tags (JSON, XML) is semi-structured.",
    "Scans, emails and free text need extraction first: unstructured.",
  ],
  "bar/intercompany-inventory-elimination": [
    "Eliminate the full intercompany sale: debit sales, credit cost of goods sold.",
    "Find the unrealized profit: goods still in the buyer's ending inventory × the seller's gross margin.",
    "Reduce inventory by that profit, with the other side to cost of goods sold.",
  ],
  "bar/hedge-gains-and-losses-in-earnings": [
    "For a cash flow hedge, the gain sits in other comprehensive income until the hedged transaction affects earnings.",
    "For a fair value hedge, the derivative's gain and the hedged item's loss both go to earnings and offset.",
    "A derivative not designated as a hedge goes straight to earnings.",
  ],
  "bar/foreign-currency-transactions": [
    "Remeasure the foreign currency payable or receivable at the year-end spot rate.",
    "The change from the transaction-date rate is a gain or loss in earnings this year.",
    "At settlement, compare with the year-end rate for next year's gain or loss: a stronger foreign currency hurts a payable and helps a receivable.",
  ],
  "bar/pension-corridor-amortization": [
    "Corridor = 10% of the larger of the opening obligation and opening plan assets.",
    "Excess = opening net loss − corridor (zero if inside the corridor).",
    "Minimum amortization = excess ÷ average remaining service period; prior service cost is amortized separately over its own period.",
  ],
  "bar/cash-settled-stock-appreciation-rights": [
    "Measure the liability at each reporting date at fair value × the fraction of service completed.",
    "Year 1 expense = the year-end liability.",
    "Later years' expense = the change in the liability, so the cost moves with the share price until settlement.",
  ],
  "bar/principal-versus-agent": [
    "Ask whether the company controls the good or service before it reaches the customer.",
    "Indicators: primary responsibility for fulfillment, inventory risk and pricing discretion.",
    "Principals report gross revenue; agents report only their net commission.",
  ],
  "bar/operating-lease-lessor": [
    "Total the rent over the whole term, including rent-free months, and spread it straight-line.",
    "The lessor keeps the asset and depreciates it; initial direct costs are expensed over the lease term.",
    "Rent recognized but not yet received is a receivable (deferred rent).",
  ],
  "bar/segment-reporting-thresholds": [
    "Revenue threshold = 10% of combined revenue (internal and external); profit or loss threshold = 10% of the larger of total profits or total losses.",
    "Test each segment against every threshold: meeting any one makes it reportable.",
    "Then check reportable segments cover at least 75% of external revenue.",
  ],
  "bar/general-fund-budget-entry": [
    "Debit estimated revenues for the budgeted revenue.",
    "Credit appropriations for the authorized spending.",
    "The difference goes to budgetary fund balance; the entry is reversed at year-end.",
  ],
  "bar/program-and-general-revenues": [
    "Charges to users of a program (permits, fees) are program revenues.",
    "Grants restricted to a program, operating or capital, are program revenues.",
    "Every tax, unrestricted aid and investment earnings are general revenues, even if earmarked.",
  ],
  "isc/classify-it-general-controls": [
    "Ask what the control protects: who can get in (access), how existing programs change (program changes), how new systems are built (development), or day-to-day running (operations).",
    "Access reviews and password rules are access; testing and approving code changes, and keeping developers out of production, are program changes.",
    "Job scheduling, backups and monitoring are computer operations.",
  ],
  "isc/cloud-service-models": [
    "Ask who manages the operating system and runtime.",
    "If the customer installs and patches its own operating systems: infrastructure as a service. If it builds apps on the provider's managed runtime: platform as a service.",
    "If staff just use an application in the browser: software as a service. In every model the customer keeps responsibility for its data and user access.",
  ],
  "isc/data-quality-dimensions": [
    "Duplicates point to uniqueness; impossible values (31 February) to validity.",
    "Figures that disagree between systems point to consistency; blank fields to completeness.",
    "Out-of-date figures are a timeliness problem, and a valid-looking but wrong value is an accuracy problem.",
  ],
  "isc/application-input-controls": [
    "Is the value reasonable? Limit check. Is every required field there? Completeness check.",
    "Is anything missing from a numbered run? Sequence check. Is a number keyed correctly? Check digit.",
    "Does the entry match an approved master record? Validity check.",
  ],
  "isc/testing-and-conversion-methods": [
    "Testing builds up: one module (unit), modules together (integration), the whole system against requirements (system), users' sign-off (acceptance).",
    "Conversion: running old and new side by side is parallel (safest); switching at once is direct (riskiest).",
    "Phased converts piece by piece; pilot tries it in one location first.",
  ],
  "isc/caats-for-it-audits": [
    "Fake data through the client's program: test data.",
    "Real data through the auditor's own program: parallel simulation.",
    "Fake entities inside the live system: integrated test facility; modules that flag transactions as they process: embedded audit modules.",
  ],
  "isc/emerging-technology-risks": [
    "A model getting less accurate as conditions change is drift; confident but invented output is hallucination.",
    "Unfair outcomes from skewed training data are bias; pasting confidential data into public tools is data leakage.",
    "For blockchain, think smart contract flaws and control of the consensus or keys.",
  ],
  "isc/preventive-detective-corrective": [
    "Stops the event before it happens (multi-factor authentication, training, firewalls): preventive.",
    "Finds the event (intrusion alerts, log reviews): detective.",
    "Fixes the damage afterwards (restoring from backups, patching after an incident): corrective.",
  ],
  "isc/privacy-principles": [
    "Telling people what is collected and why: notice. Asking before using it: choice and consent.",
    "Collecting only what's needed: collection (minimization). Deleting it on schedule: use, retention and disposal.",
    "Letting people see and correct their data: access; sharing it only as promised: disclosure to third parties; checking compliance: monitoring.",
  ],
  "isc/incident-response-phases": [
    "Plans and drills before anything happens: preparation.",
    "Confirming an alert is real and judging its scope: detection and analysis.",
    "Disconnecting, cleaning and restoring: containment, eradication and recovery; the review afterwards: post-incident activity.",
  ],
  "isc/choosing-the-right-soc-report": [
    "A customer's financial statement auditor needs SOC 1; security and availability questions need SOC 2; a public summary is SOC 3.",
    "Design at a single date is Type 1; operating effectiveness over a period is Type 2.",
    "Match the reader and the need to both the report and the type.",
  ],
  "isc/soc-report-terms": [
    "Subservice controls excluded but described: carve-out method. Included and tested: inclusive method.",
    "Controls each customer must run for the system to work: complementary user entity controls.",
    "Controls the service organization expects its subservice organization to have: complementary subservice organization controls.",
  ],
  "isc/segregation-of-duties-in-it": [
    "Separate developing code from deploying it to production.",
    "Separate making changes from approving them, and setting up master data (vendors) from paying it.",
    "Separate controlling access from processing transactions; a combination that does none of these is acceptable.",
  ],
  "isc/batch-real-time-distributed-processing": [
    "Grouped and processed at intervals (payroll every two weeks, nightly uploads): batch.",
    "Updated the moment the transaction happens (seat bookings, cash withdrawals): real-time.",
    "Processing spread across locations or nodes: distributed.",
  ],
  "isc/database-and-data-storage-concepts": [
    "The field that uniquely identifies each row is the primary key; a copy of it in another table is a foreign key.",
    "Splitting tables to store each fact once is normalization.",
    "Prepared, structured data for analysis sits in a data warehouse; raw data of any type in a data lake; definitions of every field in the data dictionary.",
  ],
  "isc/controls-over-automation-bots": [
    "Treat a bot's script like a program: change control with approval and testing.",
    "Treat a bot like a user: its own credentials and least-privilege access, never a staff member's.",
    "Monitor what it does and fails to do: alerts when it stops, exception queues for items it can't process, and segregated duties.",
  ],
  "isc/sdlc-phases": [
    "Deciding whether to build at all (feasibility, cost-benefit): planning. Documenting what the system must do: analysis.",
    "Specifying screens, database and controls: design. Writing and configuring code: development.",
    "Users confirming it works: testing; moving data and going live: implementation; fixes afterwards: maintenance.",
  ],
  "isc/encryption-and-authentication": [
    "One shared key: symmetric encryption. Public key to encrypt, private key to decrypt: asymmetric.",
    "A fixed-length value that changes with any edit and can't be reversed: a hash.",
    "Signing with the sender's private key proves origin (digital signature); combining factor types proves identity (multi-factor authentication).",
  ],
  "isc/identifying-personal-information": [
    "Anything that identifies or can be linked to a person is personal information, including email and IP addresses.",
    "Identity numbers and health information are sensitive categories needing stronger protection.",
    "Aggregated totals and properly de-identified data aren't personal information.",
  ],
  "isc/event-incident-or-breach": [
    "Routine activity, even a single mistyped password, is an event.",
    "Something that actually or potentially harms confidentiality, integrity or availability is an incident.",
    "An incident where personal data is accessed or taken is a breach, which may trigger notification duties.",
  ],
  "isc/vendor-risk-lifecycle": [
    "Reviewing SOC reports and finances before signing: due diligence.",
    "Right-to-audit clauses and notification deadlines: contracting.",
    "Yearly reviews of SOC reports and service levels: ongoing monitoring; revoking access and retrieving data: termination.",
  ],
  "isc/using-a-soc-1-report": [
    "Check the opinion, the period and the scope against the user's audit needs.",
    "A period that doesn't reach year-end needs a bridge letter and inquiries for the gap.",
    "Deviations in relevant controls need extra work, and complementary user entity controls must be tested at the client.",
  ],
  "isc/types-of-controls-in-an-it-audit": [
    "Controls the system performs on its own (rejecting unbalanced entries, three-way matching) are automated.",
    "A person acting on a system report is an IT-dependent manual control: test the report's completeness and accuracy too.",
    "A person working without system output is a manual control.",
  ],
  "isc/governing-artificial-intelligence": [
    "Model drift: monitor performance and retrain on a schedule.",
    "Confidential data in public tools: an acceptable-use policy and approved tools.",
    "Invented output: human review before use; unknown AI use: an inventory with a named owner for each system.",
  ],
  "tcp/capital-gain-and-loss-netting": [
    "Net short-term gains and losses together, then long-term gains and losses together.",
    "Net the two results to get the overall net capital gain or loss.",
    "For an individual net loss, deduct up to $3,000 against ordinary income and carry the rest forward indefinitely.",
  ],
  "tcp/tax-advantaged-accounts-comparison": [
    "Ask two questions for each account: do contributions reduce taxable income, and are qualified withdrawals taxed?",
    "Health savings accounts and health FSAs funded by salary reduction get a deduction (or exclusion) and tax-free qualified withdrawals.",
    "Roth IRAs and 529 plans give no deduction but tax-free qualified withdrawals; deductible traditional IRAs are deducted now and taxed on the way out.",
  ],
  "tcp/roth-conversion-and-required-distributions": [
    "The converted amount is included in income, minus any nondeductible basis, with no 10% additional tax.",
    "A required minimum distribution = the prior year-end balance ÷ the life expectancy factor.",
    "A shortfall triggers an excise tax on the amount not taken, reduced if it is corrected in time.",
  ],
  "tcp/gross-estate-inclusion": [
    "Include everything the decedent owned or controlled at death: solely owned property, revocable trusts, owned life insurance, retirement accounts.",
    "Property held jointly with a spouse is included at half.",
    "Other joint property is included in proportion to what the decedent contributed; a policy owned by an irrevocable trust is generally excluded.",
  ],
  "tcp/corporate-nol-and-capital-loss": [
    "Limit the net operating loss deduction to 80% of taxable income before it; carry the rest forward.",
    "Compute taxable income after the deduction and apply the 21% rate.",
    "Corporate capital losses only offset capital gains; the excess carries back three years and forward five.",
  ],
  "tcp/s-corporation-eligibility": [
    "Check the shareholder count (100 or fewer) and the shareholder types: individuals (not nonresident aliens), estates and certain trusts.",
    "A C corporation or nonresident alien shareholder disqualifies the company.",
    "Only one class of stock: differences in voting rights are fine, but preferred stock isn't.",
  ],
  "tcp/partnership-guaranteed-payments": [
    "Deduct guaranteed payments to get partnership ordinary income.",
    "Split what remains by the profit-sharing ratios.",
    "Each partner's total = their share plus any guaranteed payment they received.",
  ],
  "tcp/choosing-an-entity": [
    "Entity-level tax plus tax on dividends: C corporation.",
    "Special allocations and basis for entity debt: partnership.",
    "100-shareholder limit and one class of stock: S corporation.",
  ],
  "tcp/corporate-distribution-earnings-and-profits": [
    "Treat the distribution as a dividend first, up to current then accumulated earnings and profits.",
    "Next it's a tax-free return of capital, reducing stock basis to zero.",
    "Anything beyond basis is capital gain; a corporation distributing appreciated property recognizes gain as if sold.",
  ],
  "tcp/section-1231-and-recapture": [
    "Gain realized = amount realized − adjusted basis.",
    "Equipment: recapture all depreciation taken as ordinary income (Section 1245); any excess is Section 1231 gain.",
    "Buildings (straight-line): the gain is Section 1231 gain, but for individuals the depreciation portion is unrecaptured Section 1250 gain taxed at up to 25%.",
  ],
  "tcp/foreign-tax-credit-and-apportionment": [
    "Credit limit = US tax × foreign-source taxable income ÷ worldwide taxable income.",
    "Allowed credit = the lesser of the foreign taxes paid and the limit; the excess carries over.",
    "Apportionment percentage = the state's factor (often sales in the state ÷ total sales); apply it to the income being divided.",
  ],
  "tcp/internal-revenue-code-research": [
    "Match the concept to the section: 61 gross income, 162 business expenses.",
    "Basis: 1014 for inherited property, 1015 for gifts.",
    "1031 like-kind exchanges, 1221 capital assets, 1245 depreciation recapture; enter only the number.",
  ],
  "tcp/net-investment-income-tax": [
    "Find the excess of modified adjusted gross income over the threshold for the filing status.",
    "Take the smaller of that excess and net investment income.",
    "Multiply by 3.8%; if income is under the threshold, the tax is zero.",
  ],
  "tcp/education-credits-calculation": [
    "American opportunity credit: 100% of the first $2,000 of qualified expenses plus 25% of the next $2,000, per student.",
    "40% of it is refundable.",
    "Lifetime learning credit: 20% of up to $10,000 of expenses per return, nonrefundable.",
  ],
  "tcp/qcd-and-indirect-rollover": [
    "A qualified charitable distribution from an IRA counts toward the required distribution and isn't included in income.",
    "In an indirect rollover, 20% is withheld; if that 20% isn't made up from other funds within 60 days, it is a taxable distribution (and subject to the 10% if early).",
    "The tax withheld is still claimed as a payment on the return.",
  ],
  "tcp/gift-splitting-and-529-election": [
    "With gift splitting, each spouse is treated as giving half, so each half gets its own annual exclusion.",
    "Without it, the giver gets one annual exclusion only.",
    "A 529 contribution can be spread over five years, using five annual exclusions at once.",
  ],
  "tcp/corporate-estimated-tax": [
    "A corporation that isn't large can base each installment on the lesser of last year's or this year's tax, divided by four.",
    "A large corporation can use last year's tax only for the first installment.",
    "Its second installment must catch up to this year's required amount, then the rest follow evenly.",
  ],
  "tcp/built-in-gains-tax": [
    "Built-in gain = fair value − basis on the date of conversion.",
    "On a sale within five years, the recognized built-in gain is the lesser of the gain on sale and the built-in gain at conversion; tax it at 21%.",
    "The gain passes through to shareholders net of that tax; after the five-year period, there is no built-in gains tax.",
  ],
  "tcp/sale-of-partnership-interest": [
    "Amount realized = cash received + the share of partnership liabilities the buyer takes over.",
    "Total gain = amount realized − outside basis.",
    "The part from hot assets (unrealized receivables and inventory) is ordinary income; the rest is capital gain.",
  ],
  "tcp/c-corporation-vs-pass-through-tax-cost": [
    "C corporation: corporate tax at 21%, then the owner's tax on the dividend paid out of what's left.",
    "Add them for the combined tax.",
    "Pass-through: the owner's tax on the whole profit at their own rate; compare the two totals.",
  ],
  "tcp/corporate-liquidations": [
    "A liquidating corporation recognizes gain on distributing appreciated property as if it sold it.",
    "The shareholder's gain = fair value received − stock basis, and the property's basis is its fair value.",
    "A parent liquidating an 80%-owned subsidiary recognizes no gain.",
  ],
  "tcp/installment-sale-and-involuntary-conversion": [
    "Gross profit percentage = gross profit ÷ contract price.",
    "Gain each year = payments received that year × the gross profit percentage.",
    "For an involuntary conversion, recognize gain only to the extent proceeds aren't reinvested; the replacement's basis = its cost − deferred gain.",
  ],
  "tcp/public-law-86-272-nexus": [
    "Protection covers only solicitation of orders for tangible goods, approved and shipped from outside the state.",
    "Advertising and shipping from outside stay protected.",
    "Owning property in the state, providing services such as installation, or other activities beyond solicitation create nexus.",
  ],
  "tcp/hierarchy-of-tax-authority": [
    "Statutes (the Code) and treaties are primary authority.",
    "Administrative guidance (regulations, revenue rulings) and court decisions are primary too.",
    "Treatises, articles and commentary are secondary authority.",
  ],
};
