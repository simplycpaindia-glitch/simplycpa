import type { Simulation } from "../types";
import { num, pick, row } from "../build";

// BAR simulations, third set (December 2026): the managerial and cost accounting topic and the
// economics, strategy and enterprise risk management topic.

const AMOUNT = ["Item", "Amount"];
const FAV = ["Favorable", "Unfavorable"] as const;
const MOVE = ["Increase", "Decrease"] as const;
const RESPONSE = ["Accept", "Avoid", "Pursue", "Reduce", "Share"] as const;

export const barSimulations3: Simulation[] = [
  {
    slug: "process-costing-weighted-average",
    subject: "bar",
    topic: "managerial-and-cost-accounting",
    title: "Process costing: equivalent units and costs transferred out",
    format: "calculation",
    minutes: 14,
    scenario: [
      "Riverbend Paints mixes paint in a single department and uses the weighted-average method. Materials are added at the start of the process; conversion costs are added evenly.",
    ],
    exhibits: [
      {
        title: "Mixing department, March",
        table: {
          head: ["Item", "Units", "Cost ($)"],
          rows: [
            ["Beginning work in process (40% converted)", "3,000", "Materials 12,000; conversion 6,000"],
            ["Started in March", "17,000", ""],
            ["Completed and transferred out", "16,000", ""],
            ["Ending work in process (50% converted)", "4,000", ""],
            ["Costs added in March", "", "Materials 68,000; conversion 102,000"],
          ],
        },
      },
    ],
    instructions: "Enter units as whole numbers and amounts in dollars. Cost per equivalent unit to two decimal places.",
    columns: AMOUNT,
    rows: [
      row("Equivalent units for materials", num(20000), "16,000 completed + 4,000 in ending work in process, which already has all its materials."),
      row("Equivalent units for conversion costs", num(18000), "16,000 completed + 4,000 × 50% = 2,000."),
      row("Cost per equivalent unit, materials ($)", num(4, 0.01), "($12,000 + $68,000) ÷ 20,000."),
      row("Cost per equivalent unit, conversion ($)", num(6, 0.01), "($6,000 + $102,000) ÷ 18,000."),
      row("Cost of units transferred out ($)", num(160000), "16,000 × ($4 + $6)."),
      row("Cost of ending work in process ($)", num(28000), "4,000 × $4 + 2,000 × $6. Check: $160,000 + $28,000 = $188,000, all the costs to account for."),
      row("Equivalent units for conversion under FIFO instead", num(16800), "Remove the work done last month on beginning inventory: 18,000 − (3,000 × 40%)."),
    ],
    takeaway: "Weighted average blends last period's costs with this period's; first-in, first-out (FIFO) counts only this period's work, so its equivalent units are lower by the work already in beginning inventory.",
    approach: [
      "Check the physical flow first: units to account for (3,000 + 17,000) must equal units accounted for (16,000 + 4,000).",
      "Compute equivalent units separately for materials and conversion, reading where in the process each is added.",
      "Divide beginning plus current costs by the weighted-average equivalent units.",
      "Assign costs to units transferred out and to ending work in process, and check they add back to total costs.",
    ],
  },
  {
    slug: "materials-and-labor-variances",
    subject: "bar",
    topic: "managerial-and-cost-accounting",
    title: "Materials and labor variances from a standard cost card",
    format: "calculation",
    minutes: 12,
    scenario: [
      "Halden Tools makes a garden trowel. The standard cost card allows 4 pounds of steel at $3.00 a pound and 0.5 direct labor hours at $24 an hour for each trowel.",
      "In June it made 5,000 trowels. It bought and used 21,000 pounds of steel at $2.90 a pound and paid for 2,400 direct labor hours at $25 an hour.",
    ],
    instructions: "Enter each variance as a positive dollar amount and say whether it is favorable or unfavorable.",
    columns: ["Variance", "Amount ($)", "Favorable or unfavorable"],
    rows: [
      row("Materials price variance", [num(2100), pick(FAV, "Favorable")], "($2.90 − $3.00) × 21,000 actual pounds."),
      row("Materials quantity variance", [num(3000), pick(FAV, "Unfavorable")], "(21,000 − 20,000 standard pounds for 5,000 trowels) × $3.00."),
      row("Labor rate variance", [num(2400), pick(FAV, "Unfavorable")], "($25 − $24) × 2,400 actual hours."),
      row("Labor efficiency variance", [num(2400), pick(FAV, "Favorable")], "(2,400 − 2,500 standard hours) × $24."),
      row("Total materials variance", [num(900), pick(FAV, "Unfavorable")], "$2,100 F + $3,000 U. Check: actual $60,900 against standard $60,000."),
    ],
    takeaway: "Price and rate variances use actual quantities; quantity and efficiency variances use standard prices. Cheaper materials that cause more waste show up as a favorable price variance and an unfavorable quantity variance.",
    approach: [
      "Compute the standard quantity and hours allowed for the actual output: 5,000 × 4 pounds and 5,000 × 0.5 hours.",
      "Price or rate variance: difference in price × actual quantity.",
      "Quantity or efficiency variance: difference in quantity × standard price.",
      "Label each one: actual cost above standard is unfavorable.",
    ],
  },
  {
    slug: "supply-and-demand-shifts",
    subject: "bar",
    topic: "economic-concepts-and-risk-management",
    title: "Shifts in supply and demand: effect on price and quantity",
    format: "classification",
    minutes: 8,
    scenario: [
      "A strategy team at an electric scooter maker is studying the US market for electric scooters, which buyers treat as a normal good. Consider each event on its own, with everything else unchanged.",
    ],
    instructions: "Select the effect of each event on the market's equilibrium price and equilibrium quantity.",
    columns: ["Event", "Equilibrium price", "Equilibrium quantity"],
    rows: [
      row("Consumer incomes rise", [pick(MOVE, "Increase"), pick(MOVE, "Increase")], "Demand for a normal good shifts right."),
      row("The price of battery cells, a major input, jumps", [pick(MOVE, "Increase"), pick(MOVE, "Decrease")], "Higher input costs shift supply left."),
      row("A new automated assembly line cuts production costs across the industry", [pick(MOVE, "Decrease"), pick(MOVE, "Increase")], "Better technology shifts supply right."),
      row("City bus fares, a substitute, are cut sharply", [pick(MOVE, "Decrease"), pick(MOVE, "Decrease")], "A cheaper substitute shifts demand left."),
      row("The government pays manufacturers a subsidy per scooter produced", [pick(MOVE, "Decrease"), pick(MOVE, "Increase")], "A production subsidy shifts supply right."),
      row("Insurance for scooter riders, a complement, becomes much more expensive", [pick(MOVE, "Decrease"), pick(MOVE, "Decrease")], "A dearer complement shifts demand left."),
    ],
    takeaway: "Decide first which curve moves and in which direction. Demand shifts move price and quantity the same way; supply shifts move them in opposite directions.",
    approach: [
      "Ask whether the event changes what buyers want (demand) or what it costs sellers to produce (supply).",
      "Decide whether the curve shifts right (more) or left (less).",
      "Read off the effect: demand right → both up; supply right → price down, quantity up.",
    ],
  },
  {
    slug: "elasticity-inflation-and-working-capital",
    subject: "bar",
    topic: "economic-concepts-and-risk-management",
    title: "Elasticity, real values and working capital measures",
    format: "calculation",
    minutes: 12,
    scenario: [
      "Copperleaf Ltd. raised the price of its premium kettle from $80 to $100. Monthly unit sales fell from 6,000 to 4,000.",
      "A Copperleaf manager's salary rose from $60,000 to $63,000 over a year in which the consumer price index rose 6%.",
      "Copperleaf holds inventory for 45 days, collects receivables in 30 days and pays suppliers in 25 days. A component it buys has annual demand of 12,500 units, costs $64 to order and $10 a unit a year to carry.",
    ],
    instructions: "Enter the elasticity to two decimal places and other amounts as whole numbers.",
    columns: AMOUNT,
    rows: [
      row("Price elasticity of demand (midpoint method)", num(1.8, 0.01), "Quantity change 2,000 ÷ 5,000 = 40%; price change 20 ÷ 90 = 22.2%; 40 ÷ 22.2 = 1.8."),
      row("Decrease in monthly revenue ($)", num(80000), "$480,000 (6,000 × $80) before, $400,000 (4,000 × $100) after. Elastic demand: a price rise lowers revenue."),
      row("New salary in the previous year's dollars ($)", num(59434, 1), "$63,000 ÷ 1.06 = $59,434, so the real salary fell even though the nominal salary rose 5%."),
      row("Cash conversion cycle (days)", num(50), "45 + 30 − 25."),
      row("Economic order quantity (units)", num(400), "√(2 × 12,500 × $64 ÷ $10) = √160,000."),
    ],
    takeaway: "Elastic demand means a price rise loses revenue. Deflate nominal amounts by inflation before comparing them, and remember that paying suppliers later shortens the cash conversion cycle.",
    approach: [
      "Use averages of the old and new values for both percentage changes in the elasticity calculation.",
      "Compare total revenue before and after to confirm what the elasticity predicts.",
      "Divide the nominal amount by 1 plus the inflation rate to express it in the earlier year's dollars.",
      "Add inventory and receivable days, then subtract payable days; plug the given figures into the order quantity formula.",
    ],
  },
  {
    slug: "enterprise-risk-responses",
    subject: "bar",
    topic: "economic-concepts-and-risk-management",
    title: "Choosing the enterprise risk management response",
    format: "classification",
    minutes: 7,
    scenario: [
      "The risk committee of Northgate Foods is reviewing its risk register. Each item below records the response management chose.",
    ],
    instructions: "Classify each action using the five risk responses in the 2017 enterprise risk management framework of the Committee of Sponsoring Organizations of the Treadway Commission.",
    columns: ["Action", "Risk response"],
    rows: [
      row("Withdraws from a country after a new law allows the government to seize foreign-owned assets", pick(RESPONSE, "Avoid"), "Exiting the activity removes the risk."),
      row("Buys a forward contract to fix the dollar cost of equipment priced in euros", pick(RESPONSE, "Share"), "Hedging transfers part of the currency risk to a counterparty."),
      row("Installs backup generators at its main distribution center", pick(RESPONSE, "Reduce"), "Lowers the impact of a power failure."),
      row("Decides small exchange losses on minor purchases are within its risk appetite and takes no action", pick(RESPONSE, "Accept"), "The risk is within appetite, so no response is needed."),
      row("Launches a plant-based product line in a fast-growing but uncertain market to meet growth targets", pick(RESPONSE, "Pursue"), "Taking on more risk to achieve better performance."),
      row("Outsources payroll processing to a specialist provider", pick(RESPONSE, "Share"), "Outsourcing shares the risk with another party."),
      row("Qualifies a second supplier for a critical ingredient", pick(RESPONSE, "Reduce"), "Lowers the likelihood and impact of a supply disruption."),
    ],
    takeaway: "Insurance, hedging and outsourcing share risk; controls and diversification reduce it; exiting avoids it; taking more risk for reward pursues it; doing nothing within appetite accepts it.",
    approach: [
      "Ask whether the entity stops the activity (avoid) or keeps doing it.",
      "If it keeps doing it, ask whether part of the risk moves to someone else (share) or the entity lowers likelihood or impact itself (reduce).",
      "No action within appetite is accept; deliberately taking on more risk for performance is pursue.",
    ],
  },
];
