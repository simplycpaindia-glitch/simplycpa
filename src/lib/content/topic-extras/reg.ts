import { irc, type TopicExtras } from "./types";

const BANKRUPTCY_CODE = "https://www.law.cornell.edu/uscode/text/11";
const CIRCULAR_230 = "https://www.irs.gov/tax-professionals/circular-230-tax-professionals";

export const REG_EXTRAS: Record<string, TopicExtras> = {
  "business-law-agency-and-business-structures": {
    traps: [
      "A principal is bound by an agent's actual authority (express or implied) and by apparent authority the principal created through its own words or conduct.",
      "An undisclosed principal is liable once discovered, and the agent stays personally liable too.",
      "General partners have unlimited personal liability; limited partners and LLC members are generally liable only up to their investment.",
      "An employer is liable for an employee's torts within the scope of employment, but generally not for an independent contractor's.",
    ],
    related: ["business-law-contracts", "debtor-creditor-and-bankruptcy", "partnership-taxation"],
    citations: [{ label: "Restatement (Third) of Agency; state partnership and LLC statutes" }],
  },
  "business-law-contracts": {
    traps: [
      "Under the common law, an acceptance must mirror the offer. Under the UCC, between merchants, additional terms become part of the contract unless the offer limits acceptance to its terms, they materially alter it, or the offeror objects in time.",
      "An offer that says it is firm for a time isn't binding without consideration, except a merchant's signed firm offer under the UCC (up to three months).",
      "The statute of frauds requires a writing for, among others, sales of goods of $500 or more, interests in land, promises to pay another's debt, and contracts that can't be performed within one year.",
      "Past consideration and a promise to do what you're already obliged to do are not consideration.",
    ],
    related: ["business-law-agency-and-business-structures", "debtor-creditor-and-bankruptcy"],
    citations: [{ label: "Uniform Commercial Code Article 2 (sales); Restatement (Second) of Contracts" }],
  },
  "c-corporation-taxation": {
    traps: [
      "Section 351 needs the transferors of property to control at least 80% of the corporation right after the exchange. People who contribute only services don't count toward control.",
      "The dividends-received deduction depends on ownership: 50% under 20% owned, 65% at 20% to under 80%, 100% at 80% or more.",
      "Charitable contributions are limited to 10% of taxable income before the contribution and the dividends-received deduction.",
      "A distribution is a dividend only to the extent of earnings and profits; beyond that it reduces stock basis, and then it is capital gain.",
    ],
    related: ["s-corporation-taxation", "partnership-taxation", "property-transactions-gains-losses-and-like-kind-exchanges"],
    citations: [irc("351"), irc("243"), irc("301"), irc("316")],
  },
  "circular-230-and-practitioner-ethics": {
    traps: [
      "A practitioner who learns of a client's error must tell the client and explain the consequences, but doesn't have to correct it or tell the IRS.",
      "Returning a client's records can't be made conditional on paying the fee, beyond what state law allows.",
      "Contingent fees are generally banned. The exceptions: an IRS examination of an original return, an amended return or refund claim filed within 120 days of a written notice of examination, a claim only about interest or penalties, and judicial proceedings.",
      "A preparer can rely in good faith on client information, but must ask questions when it looks wrong or incomplete.",
    ],
    related: ["federal-tax-procedures-and-penalties", "irs-procedures-and-appeals"],
    citations: [
      { label: "Treasury Department Circular No. 230 (31 CFR Part 10)", href: CIRCULAR_230 },
      { label: "AICPA Statements on Standards for Tax Services" },
      irc("6694"),
    ],
  },
  "debtor-creditor-and-bankruptcy": {
    traps: [
      "A security interest attaches when value is given, the debtor has rights in the collateral and there is a security agreement. Perfection (usually filing) is what protects it against others.",
      "A purchase-money security interest in consumer goods is perfected automatically on attachment, except for goods such as cars covered by a certificate-of-title law.",
      "A surety can use most of the debtor's defenses, but not the debtor's lack of capacity or bankruptcy.",
      "Preferential transfers to ordinary creditors within 90 days before filing (one year for insiders) can be recovered by the trustee.",
    ],
    related: ["business-law-contracts", "business-law-agency-and-business-structures"],
    citations: [
      { label: "Uniform Commercial Code Article 9 (secured transactions)" },
      { label: "US Bankruptcy Code (Title 11)", href: BANKRUPTCY_CODE },
    ],
  },
  "employee-benefits-and-payroll-tax": {
    traps: [
      "Social Security tax stops at the annual wage base; Medicare tax has no cap, and an additional Medicare tax applies to high earners.",
      "De minimis fringe benefits, working condition benefits and no-additional-cost services are excluded from wages.",
      "Group-term life insurance is tax-free only for the first $50,000 of coverage.",
      "Classify workers by behavioral control, financial control and the relationship, not by what the contract calls them.",
    ],
    related: ["retirement-plans-and-tax-planning-basics", "individual-taxation-gross-income", "federal-tax-procedures-and-penalties"],
    citations: [irc("3101"), irc("3111"), irc("132"), irc("79")],
  },
  "exempt-organizations-basics": {
    traps: [
      "A 501(c)(3) organization can't support or oppose political candidates at all, and lobbying can't be a substantial part of its activities.",
      "Unrelated business income comes from a trade or business, regularly carried on, that isn't substantially related to the exempt purpose.",
      "Passive income such as dividends, interest, royalties and most rents is generally excluded from unrelated business income, unless debt-financed.",
      "Private foundations face excise taxes on net investment income and on self-dealing; public charities don't.",
    ],
    related: ["individual-taxation-adjustments-and-deductions", "federal-tax-procedures-and-penalties"],
    citations: [irc("501"), irc("509"), irc("512"), irc("513")],
  },
  "federal-tax-procedures-and-penalties": {
    traps: [
      "The failure-to-file penalty is 5% of unpaid tax per month (maximum 25%); failure to pay is 0.5% per month. When both apply, the filing penalty is reduced by the paying penalty.",
      "An extension extends the time to file, not the time to pay.",
      "The accuracy-related penalty is 20% of the underpayment from negligence or a substantial understatement.",
      "Estimated tax safe harbors are based on the current year's or the prior year's tax, with a higher prior-year percentage for high-income taxpayers.",
    ],
    related: ["irs-procedures-and-appeals", "circular-230-and-practitioner-ethics"],
    citations: [irc("6651"), irc("6654"), irc("6662"), irc("6694")],
  },
  "filing-status-credits-and-amt": {
    traps: [
      "Marital status is set on the last day of the year. A surviving spouse can use joint rates for two years after the year of death if a dependent child lives at home.",
      "Head of household generally needs a qualifying person living with you for more than half the year; a dependent parent is the exception.",
      "Refundable credits can produce a refund beyond the tax owed; nonrefundable credits stop at zero tax.",
      "Some regular-tax deductions, such as state and local taxes, are added back for the alternative minimum tax.",
    ],
    related: ["individual-taxation-adjustments-and-deductions", "individual-taxation-gross-income"],
    citations: [irc("1"), irc("2"), irc("24"), irc("55")],
  },
  "individual-taxation-adjustments-and-deductions": {
    traps: [
      "Adjustments (above the line) reduce adjusted gross income, which sets many limits; itemized deductions come after it.",
      "You claim the larger of the standard deduction or itemized deductions, not both.",
      "Medical expenses are deductible only above a percentage of adjusted gross income.",
      "The qualified business income deduction is taken after adjusted gross income but is neither an itemized deduction nor part of the standard deduction.",
    ],
    related: ["individual-taxation-gross-income", "filing-status-credits-and-amt"],
    citations: [irc("62"), irc("63"), irc("170"), irc("199A")],
  },
  "individual-taxation-gross-income": {
    traps: [
      "Gross income includes all income from whatever source unless a specific rule excludes it.",
      "Gifts and inheritances are excluded for the person who receives them, but the income they later produce is taxable.",
      "Life insurance proceeds paid because of death are generally excluded.",
      "Up to 85% of Social Security benefits can be taxable, depending on the taxpayer's other income.",
    ],
    related: ["individual-taxation-adjustments-and-deductions", "employee-benefits-and-payroll-tax", "property-transactions-gains-losses-and-like-kind-exchanges"],
    citations: [irc("61"), irc("101"), irc("102"), irc("86")],
  },
  "irs-procedures-and-appeals": {
    traps: [
      "The normal statute of limitations is three years from the later of the due date or the filing date; six years if more than 25% of the gross income reported is left out; no limit for fraud or no return.",
      "The Tax Court is the only court where you can litigate without paying the tax first.",
      "A 30-day letter lets you go to IRS Appeals; a 90-day letter (statutory notice of deficiency) starts the clock for filing in Tax Court.",
      "The burden of proof shifts to the IRS only if the taxpayer brings credible evidence, kept records and cooperated.",
    ],
    related: ["federal-tax-procedures-and-penalties", "circular-230-and-practitioner-ethics"],
    citations: [irc("6501"), irc("6212"), irc("7491")],
  },
  "partnership-taxation": {
    traps: [
      "Contributing property to a partnership generally triggers no gain, and the partnership takes the partner's basis (carryover basis).",
      "An increase in a partner's share of partnership liabilities increases outside basis; a decrease is treated as a cash distribution.",
      "Losses pass through only up to outside basis, then the at-risk and passive activity limits apply.",
      "Guaranteed payments are ordinary income to the partner and deductible by the partnership, whether or not the partnership has income.",
    ],
    related: ["s-corporation-taxation", "c-corporation-taxation"],
    citations: [irc("721"), irc("704"), irc("705"), irc("731"), irc("752")],
  },
  "property-transactions-basis-and-cost-recovery": {
    traps: [
      "Basis of a gift is the donor's basis for gain; for loss, it is the lower of the donor's basis and fair value at the gift date.",
      "Inherited property generally takes a basis equal to fair value at the date of death.",
      "Residential rental property is depreciated over 27.5 years and nonresidential real property over 39 years, straight-line, mid-month.",
      "Section 179 expensing is limited to taxable business income; the excess carries forward. Bonus depreciation has no such limit.",
    ],
    related: ["property-transactions-gains-losses-and-like-kind-exchanges", "c-corporation-taxation"],
    citations: [irc("1012"), irc("1014"), irc("1015"), irc("168"), irc("179")],
  },
  "property-transactions-gains-losses-and-like-kind-exchanges": {
    traps: [
      "Since 2018, like-kind exchanges apply only to real property held for business or investment.",
      "Boot received triggers gain up to the lesser of the boot and the realized gain. Debt relief counts as boot received.",
      "In a deferred exchange, the replacement property must be identified within 45 days and received within 180 days (or by the return due date, with extensions, if that is earlier).",
      "Depreciation recapture on personal property (Section 1245) is ordinary income, up to the depreciation taken.",
    ],
    related: ["property-transactions-basis-and-cost-recovery", "individual-taxation-gross-income"],
    citations: [irc("1031"), irc("1033"), irc("1231"), irc("1245"), irc("121")],
  },
  "retirement-plans-and-tax-planning-basics": {
    traps: [
      "Early distributions before age 59½ generally carry a 10% additional tax on top of income tax, with listed exceptions.",
      "Qualified Roth distributions are tax-free; they need the account to have met the five-year rule and a qualifying event such as reaching 59½.",
      "An indirect rollover must be completed within 60 days, and the plan withholds 20% from an eligible distribution paid to the employee.",
      "Required minimum distributions don't apply to Roth IRAs during the owner's lifetime.",
    ],
    related: ["employee-benefits-and-payroll-tax", "individual-taxation-adjustments-and-deductions"],
    citations: [irc("401"), irc("408"), irc("408A"), irc("72")],
  },
  "s-corporation-taxation": {
    traps: [
      "An S corporation can have no more than 100 shareholders and only one class of stock; differences in voting rights alone are allowed.",
      "Nonresident aliens, partnerships and corporations generally can't be shareholders.",
      "Distributions are tax-free up to stock basis when the corporation has no accumulated earnings and profits from C corporation years.",
      "A former C corporation can owe built-in gains tax on appreciation that existed at conversion, if sold within five years.",
    ],
    related: ["partnership-taxation", "c-corporation-taxation"],
    citations: [irc("1361"), irc("1366"), irc("1368"), irc("1374")],
  },
  "trusts-estates-and-gift-tax-basics": {
    traps: [
      "The annual gift exclusion applies per donee per year, and only to gifts of a present interest.",
      "Gifts to a spouse who is a US citizen qualify for the unlimited marital deduction.",
      "Tuition paid directly to a school and medical expenses paid directly to the provider are not taxable gifts, with no dollar limit.",
      "Distributable net income limits both the trust's distribution deduction and what the beneficiaries are taxed on.",
    ],
    related: ["individual-taxation-gross-income", "property-transactions-basis-and-cost-recovery"],
    citations: [irc("2001"), irc("2010"), irc("2503"), irc("643")],
  },
};
