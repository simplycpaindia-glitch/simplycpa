import type { Metadata } from "next";
import { CashConversionCycle } from "@/components/tools/calculators/CashConversionCycle";
import Link from "next/link";
import { CalculatorPage, proseLink } from "@/components/tools/calculators/CalculatorPage";

const PATH = "/tools/cash-conversion-cycle-calculator";

export const metadata: Metadata = {
  title: "Cash Conversion Cycle and Working Capital Calculator (DSO, DIO, DPO)",
  description:
    "Free cash conversion cycle calculator: days sales outstanding, days inventory outstanding, days payables outstanding, the cash conversion cycle, working capital and the current ratio.",
  alternates: { canonical: PATH },
};

export default function Page() {
  return (
    <CalculatorPage
      path={PATH}
      crumb="Cash Conversion Cycle Calculator"
      title="Cash conversion cycle and working capital calculator"
      intro="Enter revenue, cost of goods sold and average receivables, inventory and payables to see how many days cash is tied up in operations, plus working capital and the current ratio."
      calculator={<CashConversionCycle />}
      learn={[
        { label: "Accounts receivable vs accounts payable", href: "/blog/accounts-receivable-vs-accounts-payable" },
        { label: "Financial statement analysis ratios", href: "/blog/financial-statement-analysis-ratios-cpa-bar" },
        { label: "BAR: financial statement analysis", href: "/cpa/bar/financial-statement-analysis" },
      ]}
    >
      <h2>The formulas</h2>
      <ul>
        <li>
          <strong>Days sales outstanding (DSO)</strong> = average receivables ÷ revenue × 365.
        </li>
        <li>
          <strong>Days inventory outstanding (DIO)</strong> = average inventory ÷ cost of goods sold × 365.
        </li>
        <li>
          <strong>Days payables outstanding (DPO)</strong> = average payables ÷ cost of goods sold × 365.
        </li>
        <li>
          <strong>Cash conversion cycle</strong> = DIO + DSO − DPO.
        </li>
      </ul>
      <h2>Worked example (the default inputs)</h2>
      <p>
        Revenue $1.2 million and cost of goods sold $800,000. Inventory of $120,000 is 54.8 days of cost; receivables of $150,000 are 45.6
        days of sales; payables of $90,000 are 41.1 days of cost. The cycle is 54.8 + 45.6 − 41.1 = 59.3 days: each dollar spent on stock is
        back in cash about two months later.
      </p>
      <h2>Improving it</h2>
      <ul>
        <li>Collect faster: invoice promptly, offer early-payment discounts, chase overdue accounts.</li>
        <li>Hold less stock: better forecasting, fewer slow-moving lines.</li>
        <li>Pay on agreed terms, not early, unless a discount is worth more than the cash.</li>
      </ul>
      <p>
        For the full set of ratios, use the{" "}
        <Link href="/tools/financial-ratio-calculator" className={proseLink}>
          financial ratio calculator
        </Link>
        .
      </p>
    </CalculatorPage>
  );
}
