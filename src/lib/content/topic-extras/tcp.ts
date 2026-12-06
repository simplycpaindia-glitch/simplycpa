import { irc, type TopicExtras } from "./types";

export const TCP_EXTRAS: Record<string, TopicExtras> = {
  "c-corporation-tax-compliance": {
    traps: [
      "Schedule M-1 or M-3 reconciles book income to taxable income: federal income tax expense, fines and half of business meals are common add-backs.",
      "A controlled group shares one set of certain limits and benefits, so its members can't each take them in full.",
      "Corporate estimated tax is paid in four installments; large corporations can use last year's tax only for the first installment.",
      "Net operating losses arising after 2017 carry forward indefinitely but offset only 80% of taxable income.",
    ],
    related: ["entity-choice-and-structuring", "entity-distributions-and-liquidations", "multi-jurisdictional-and-international-basics"],
    citations: [irc("11"), irc("172"), irc("1561"), irc("6655")],
  },
  "entity-choice-and-structuring": {
    traps: [
      "A C corporation's profits are taxed twice: at the corporate rate, then again as dividends when distributed.",
      "A single-member LLC is disregarded by default; a multi-member LLC is a partnership by default. Either can elect to be taxed as a corporation.",
      "Partnerships allow special allocations and step-ups on distributions that S corporations don't; S corporations offer savings on self-employment tax for owner-employees.",
      "Converting a C corporation to an S corporation can trigger built-in gains tax and LIFO recapture.",
    ],
    related: ["s-corporation-planning", "partnership-planning", "c-corporation-tax-compliance"],
    citations: [{ label: "Treasury Regulations §301.7701-3 (check-the-box)" }, irc("1362")],
  },
  "entity-distributions-and-liquidations": {
    traps: [
      "A corporation distributing appreciated property recognizes gain as if it had sold it; it can't recognize a loss on a nonliquidating distribution.",
      "A redemption is a sale (capital gain or loss) only if it passes a test such as substantially disproportionate or complete termination; otherwise it is a dividend.",
      "Family attribution rules can make a redemption fail the tests, though a complete termination can waive family attribution.",
      "A parent liquidating an 80%-owned subsidiary generally recognizes no gain or loss and takes over the subsidiary's basis in the assets.",
    ],
    related: ["c-corporation-tax-compliance", "entity-choice-and-structuring"],
    citations: [irc("302"), irc("311"), irc("331"), irc("332"), irc("336")],
  },
  "estate-and-gift-tax-planning": {
    traps: [
      "Lifetime gifts carry over the donor's basis; assets held until death get a basis stepped to fair value. Gifting appreciated assets can cost the heirs income tax.",
      "Portability lets a surviving spouse use the deceased spouse's unused exclusion, but only if an estate tax return elects it.",
      "An irrevocable life insurance trust keeps policy proceeds out of the insured's estate if set up and funded correctly (watch the three-year rule for transferred policies).",
      "Valuation discounts for lack of control and marketability can reduce the value of transferred family business interests.",
    ],
    related: ["individual-tax-planning-strategies", "personal-financial-planning", "retirement-planning-strategies"],
    citations: [irc("1014"), irc("1015"), irc("2010"), irc("2035")],
  },
  "individual-tax-planning-strategies": {
    traps: [
      "Bunching deductions into alternate years can make itemizing worthwhile in one year and the standard deduction in the next.",
      "Donating appreciated stock held over one year avoids the capital gain and gives a deduction at fair value, within the limits.",
      "Wash sale rules disallow a loss if substantially identical securities are bought within 30 days before or after the sale.",
      "Kiddie tax rules tax a child's unearned income above a threshold at the parents' rate, limiting income shifting to children.",
    ],
    related: ["estate-and-gift-tax-planning", "retirement-planning-strategies", "personal-financial-planning"],
    citations: [irc("170"), irc("1091"), { ...irc("1"), label: "IRC §1(g) (kiddie tax)" }],
  },
  "multi-jurisdictional-and-international-basics": {
    traps: [
      "A state needs nexus to tax a business; since Wayfair, economic presence alone (sales volume) can create sales tax nexus.",
      "Public Law 86-272 shields sellers of tangible goods from state income tax if their only in-state activity is soliciting orders approved and shipped from outside.",
      "US citizens and residents are taxed on worldwide income; the foreign tax credit and the foreign earned income exclusion reduce double tax, but you can't use both on the same income.",
      "Apportionment formulas increasingly use only the sales factor.",
    ],
    related: ["c-corporation-tax-compliance", "entity-choice-and-structuring"],
    citations: [irc("901"), irc("911"), { label: "Public Law 86-272 (15 USC §381)", href: "https://www.law.cornell.edu/uscode/text/15/381" }],
  },
  "partnership-planning": {
    traps: [
      "A special allocation is respected only if it has substantial economic effect; otherwise the item is reallocated according to the partners' interests in the partnership.",
      "Contributed property with a built-in gain or loss must have that gain or loss allocated to the contributing partner when recognized.",
      "A Section 754 election lets the partnership adjust inside basis when an interest is sold or property is distributed, and it applies to all later years.",
      "A general partner's distributive share of trade or business income is generally subject to self-employment tax.",
    ],
    related: ["s-corporation-planning", "entity-choice-and-structuring", "entity-distributions-and-liquidations"],
    citations: [irc("704"), irc("754"), irc("743"), irc("1402")],
  },
  "personal-financial-planning": {
    traps: [
      "Health savings account contributions are deductible, growth is tax-free, and withdrawals for qualified medical costs are tax-free: but you need a high-deductible health plan.",
      "Life insurance proceeds paid at death are generally income-tax-free, but may be in the estate.",
      "529 plan earnings are tax-free when used for qualified education expenses.",
      "Up to 85% of Social Security benefits can be taxable, depending on provisional income.",
    ],
    related: ["retirement-planning-strategies", "individual-tax-planning-strategies", "estate-and-gift-tax-planning"],
    citations: [irc("223"), irc("529"), irc("101")],
  },
  "property-transactions-advanced-planning": {
    traps: [
      "An installment sale spreads gain over the years payments are received, but depreciation recapture is taxed in the year of sale.",
      "Disposing of an entire passive activity in a fully taxable sale to an unrelated party frees up its suspended passive losses.",
      "A like-kind exchange defers gain but carries over the lower basis, giving smaller future depreciation.",
      "Selling a home can exclude up to $250,000 of gain ($500,000 for most married couples filing jointly) after two years of ownership and use in the last five.",
    ],
    related: ["individual-tax-planning-strategies", "entity-choice-and-structuring"],
    citations: [irc("453"), irc("469"), irc("1031"), irc("121")],
  },
  "retirement-planning-strategies": {
    traps: [
      "Roth conversions are taxed now in exchange for tax-free withdrawals later: they work best in low-income years.",
      "With employer stock in a lump-sum distribution, the plan's cost basis is ordinary income when distributed, but the net unrealized appreciation is taxed only when the stock is sold, as long-term capital gain.",
      "Most non-spouse beneficiaries must empty an inherited account within ten years.",
      "A SEP is simple to run for a small employer, but contributions must be made for eligible employees at the same percentage as for the owner.",
    ],
    related: ["personal-financial-planning", "individual-tax-planning-strategies", "estate-and-gift-tax-planning"],
    citations: [irc("401"), irc("408"), irc("408A"), irc("402")],
  },
  "s-corporation-planning": {
    traps: [
      "Shareholder-employees must take reasonable compensation before distributions; the IRS can recharacterize distributions as wages.",
      "Health insurance for a more-than-2% shareholder is included in their wages, though they may deduct it above the line.",
      "Losses need stock and debt basis. A shareholder's guarantee of a corporate loan doesn't create debt basis; a direct loan does.",
      "Passive investment income above 25% of gross receipts for three years in a row, while the company has accumulated earnings and profits from C corporation years, terminates the election.",
    ],
    related: ["partnership-planning", "entity-choice-and-structuring", "entity-distributions-and-liquidations"],
    citations: [irc("1362"), irc("1366"), irc("1368"), irc("1375")],
  },
  "tax-research-and-documentation": {
    traps: [
      "Primary authority: the Code, regulations, court decisions and IRS rulings. Secondary sources such as articles and treatises explain it but aren't authority.",
      "Legislative regulations carry more weight than interpretive ones. Temporary regulations carry the same force as final ones, but those issued since late 2007 expire three years after they are issued.",
      "A private letter ruling binds the IRS only for the taxpayer who asked for it.",
      "Document the facts, the issue, the authorities considered (including those against), and the conclusion.",
    ],
    related: ["individual-tax-planning-strategies", "c-corporation-tax-compliance"],
    citations: [{ label: "Internal Revenue Code (Title 26)", href: "https://www.law.cornell.edu/uscode/text/26" }, { label: "AICPA Statements on Standards for Tax Services" }],
  },
};
