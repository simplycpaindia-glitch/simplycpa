import type { GlossaryTerm } from "../types";

/** BAR, ISC and TCP terms, thirteenth batch (December 2026 notes review). */
export const disciplineTermsM: GlossaryTerm[] = [
  // BAR: managerial and cost accounting
  {
    slug: "absorption-costing",
    term: "Absorption costing",
    section: "bar",
    topic: "managerial-and-cost-accounting",
    definition:
      "Absorption (full) costing treats all manufacturing costs, including fixed manufacturing overhead, as product costs carried in inventory until the goods are sold. It is the method required for external reporting under generally accepted accounting principles.",
    takeaways: [
      "Variable costing instead expenses fixed manufacturing overhead in the period it is incurred.",
      "When inventory grows, absorption-costing income is higher than variable-costing income.",
      "The difference equals the change in inventory units × fixed overhead per unit.",
    ],
    example: "Fixed overhead is $10 per unit and inventory rises by 2,000 units: absorption-costing income is $20,000 higher than variable-costing income.",
    related: ["contribution-margin", "equivalent-units"],
    match: ["absorption costing", "variable costing", "full costing"],
  },
  {
    slug: "equivalent-units",
    term: "Equivalent units",
    section: "bar",
    topic: "managerial-and-cost-accounting",
    definition:
      "In process costing, equivalent units express partly completed units as the number of whole units that the same amount of work would have finished. They are computed separately for materials and for conversion costs.",
    takeaways: [
      "Weighted average: units completed plus equivalent units in ending work in process.",
      "First-in, first-out: counts only work done this period, so it excludes the work already in beginning inventory.",
      "Without beginning work in process, both methods give the same answer.",
    ],
    example: "2,000 units in ending work in process that are 30% converted count as 600 equivalent units of conversion.",
    related: ["absorption-costing", "activity-based-costing"],
    match: ["equivalent units", "process costing"],
  },
  {
    slug: "activity-based-costing",
    term: "Activity-based costing",
    section: "bar",
    topic: "managerial-and-cost-accounting",
    definition:
      "Activity-based costing assigns overhead first to activities (such as machine setups or inspections) and then to products using each activity's cost driver, instead of a single volume-based rate.",
    takeaways: [
      "Costs fall into unit-level, batch-level, product-sustaining and facility-sustaining levels.",
      "Traditional costing usually undercosts low-volume, complex products; activity-based costing corrects that.",
      "It is costlier to run, so it pays off when overhead is large and products use activities differently.",
    ],
    example: "Setup costs of $90,000 for 300 setups give a rate of $300 per setup; a product needing 50 setups is charged $15,000.",
    related: ["equivalent-units", "budget-variance-analysis"],
    match: ["activity-based costing", "cost driver"],
  },
  // BAR: economics, strategy and risk
  {
    slug: "price-elasticity-of-demand",
    term: "Price elasticity of demand",
    section: "bar",
    topic: "economic-concepts-and-risk-management",
    definition:
      "Price elasticity of demand measures how strongly the quantity buyers want responds to a change in price: the percentage change in quantity demanded divided by the percentage change in price.",
    takeaways: [
      "Above 1 is elastic: a price increase lowers total revenue.",
      "Below 1 is inelastic: a price increase raises total revenue.",
      "The exam uses the midpoint method, measuring each change against the average of the old and new values.",
    ],
    example: "Price rises from $10 to $12 and sales fall from 1,000 to 800 units: elasticity is about 1.22, so revenue falls.",
    related: ["swot-analysis", "break-even-point"],
    match: ["elasticity", "elastic demand", "inelastic demand"],
  },
  {
    slug: "swot-analysis",
    term: "SWOT analysis",
    section: "bar",
    topic: "economic-concepts-and-risk-management",
    definition:
      "A strengths, weaknesses, opportunities and threats (SWOT) analysis lists an entity's internal strengths and weaknesses and the external opportunities and threats it faces, to judge which strategies fit its position.",
    takeaways: [
      "Strengths and weaknesses are internal; opportunities and threats are external.",
      "Good strategies use strengths to capture opportunities and fix weaknesses that expose the entity to threats.",
      "It is often paired with Porter's five forces, which explain industry profitability.",
    ],
    example: "A strong brand is a strength; a new low-cost competitor entering the market is a threat.",
    related: ["enterprise-risk-management", "price-elasticity-of-demand"],
    match: ["swot"],
  },
  {
    slug: "enterprise-risk-management",
    term: "Enterprise risk management",
    section: "bar",
    topic: "economic-concepts-and-risk-management",
    definition:
      "Enterprise risk management is the culture, capabilities and practices an organization uses to manage risk as part of setting and carrying out strategy. The framework most often cited is the one the Committee of Sponsoring Organizations of the Treadway Commission issued in 2017.",
    takeaways: [
      "Five components: governance and culture; strategy and objective-setting; performance; review and revision; information, communication and reporting.",
      "Twenty principles sit under the five components.",
      "Risk responses: accept, avoid, pursue, reduce or share.",
      "It is broader than internal control, which is one part of it.",
    ],
    example: "A company that buys flood insurance for a warehouse is sharing that risk.",
    related: ["coso-internal-control", "risk-appetite", "swot-analysis"],
    match: ["enterprise risk management", "erm framework"],
  },
  {
    slug: "risk-appetite",
    term: "Risk appetite",
    section: "bar",
    topic: "economic-concepts-and-risk-management",
    definition:
      "Risk appetite is the types and amount of risk, in broad terms, that an organization is willing to accept in pursuit of value. It is set by management with oversight from the board.",
    takeaways: [
      "It belongs to the strategy and objective-setting component of enterprise risk management.",
      "Tolerance is narrower: the acceptable variation in performance around a specific target.",
      "Strategies that would push risk beyond appetite should be revised or rejected.",
    ],
    example: "A bank may state that it accepts moderate credit risk but has no appetite for regulatory breaches.",
    related: ["enterprise-risk-management"],
    match: ["risk appetite", "risk tolerance"],
  },
  {
    slug: "economic-order-quantity",
    term: "Economic order quantity",
    section: "bar",
    topic: "economic-concepts-and-risk-management",
    definition:
      "The economic order quantity is the order size that minimizes the total of ordering costs and carrying costs: the square root of (2 × annual demand × cost per order ÷ annual carrying cost per unit).",
    takeaways: [
      "Larger orders cut ordering costs but raise carrying costs; the economic order quantity balances the two.",
      "The reorder point is daily usage × lead time in days, plus any safety stock.",
      "It assumes steady, known demand and constant costs.",
    ],
    example: "Demand of 7,200 units, $50 per order and $2 carrying cost per unit give an order size of 600 units, or 12 orders a year.",
    related: ["working-capital", "cash-conversion-cycle"],
    match: ["economic order quantity", "reorder point"],
  },
  // ISC
  {
    slug: "cis-controls",
    term: "CIS Critical Security Controls",
    section: "isc",
    topic: "security-fundamentals",
    definition:
      "The Center for Internet Security (CIS) Critical Security Controls are a prioritized set of 18 cybersecurity controls, each broken into specific safeguards. Version 8.1 is the one named in the Information Systems and Controls blueprint.",
    takeaways: [
      "Implementation Group 1 is essential cyber hygiene for every organization; groups 2 and 3 add safeguards for more complex, higher-risk environments.",
      "Version 8.1 added a Govern function to align with the Cybersecurity Framework 2.0 of the National Institute of Standards and Technology.",
      "The first two controls are inventories of hardware and software: you can't protect what you don't know you have.",
    ],
    example: "A company that can't list the devices on its network is failing control 1, inventory and control of enterprise assets.",
    related: ["nist-cybersecurity-framework", "cobit"],
    match: ["cis controls", "critical security controls", "implementation group"],
  },
  // TCP
  {
    slug: "source-of-income-rules",
    term: "Source of income rules",
    section: "tcp",
    topic: "multi-jurisdictional-and-international-basics",
    definition:
      "Source of income rules decide whether income comes from inside or outside the United States. They set the foreign tax credit limitation for US taxpayers and the income on which nonresidents are taxed.",
    takeaways: [
      "Services are sourced where performed; interest by the payer's residence; dividends by where the payer is organized.",
      "Rents and royalties are sourced where the property is located or used.",
      "Purchased inventory is sourced where title passes; other personal property generally by the seller's residence.",
    ],
    example: "Interest a US company receives from a German borrower is foreign-source income and raises its foreign tax credit limitation.",
    related: ["foreign-tax-credit"],
    match: ["source of income", "foreign-source income", "us-source income"],
  },
];
