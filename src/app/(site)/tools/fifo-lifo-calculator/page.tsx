import type { Metadata } from "next";
import { InventoryCostFlow } from "@/components/tools/calculators/InventoryCostFlow";
import { CalculatorPage } from "@/components/tools/calculators/CalculatorPage";

const PATH = "/tools/fifo-lifo-calculator";

export const metadata: Metadata = {
  title: "FIFO, LIFO and Weighted Average Inventory Calculator",
  description:
    "Free inventory cost-flow calculator: enter beginning inventory and purchases to compare cost of goods sold and ending inventory under FIFO, LIFO and weighted average.",
  alternates: { canonical: PATH },
};

export default function Page() {
  return (
    <CalculatorPage
      path={PATH}
      crumb="FIFO and LIFO Calculator"
      title="FIFO, LIFO and weighted average calculator"
      intro="List beginning inventory and each purchase with its unit cost, enter the units sold, and compare cost of goods sold and ending inventory under the three cost-flow methods."
      calculator={<InventoryCostFlow />}
      learn={[
        { label: "FIFO vs LIFO vs weighted average", href: "/blog/fifo-vs-lifo-vs-weighted-average" },
        { label: "Inventory journal entries", href: "/blog/inventory-journal-entries-perpetual-periodic" },
        { label: "FAR: inventory", href: "/cpa/far/inventory" },
      ]}
    >
      <h2>The three methods</h2>
      <ul>
        <li>
          <strong>FIFO (first-in, first-out):</strong> the oldest costs go to cost of goods sold; ending inventory is at the newest costs.
        </li>
        <li>
          <strong>LIFO (last-in, first-out):</strong> the newest costs go to cost of goods sold; ending inventory keeps the oldest costs.
        </li>
        <li>
          <strong>Weighted average:</strong> total cost of goods available ÷ units available, applied to both units sold and units left.
        </li>
      </ul>
      <h2>Worked example (the default inputs)</h2>
      <p>
        100 units at $10, 200 at $12 and 150 at $13: 450 units costing $5,350. 320 units are sold. FIFO cost of goods sold = 100 × $10 +
        200 × $12 + 20 × $13 = $3,660, leaving $1,690. LIFO = 150 × $13 + 170 × $12 = $3,990, leaving $1,360. Weighted average = $11.89 a
        unit, so cost of goods sold is $3,804 and ending inventory $1,546.
      </p>
      <h2>Why the choice matters</h2>
      <p>
        With rising prices, LIFO gives higher cost of goods sold, lower profit and lower taxable income. That&apos;s why US companies use it
        for tax, and why the LIFO conformity rule requires them to use it in their financial statements too. IFRS prohibits LIFO. Companies
        on LIFO disclose a LIFO reserve: the difference from FIFO.
      </p>
    </CalculatorPage>
  );
}
