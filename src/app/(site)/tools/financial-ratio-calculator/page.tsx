import type { Metadata } from "next";
import { FinancialRatios } from "@/components/tools/calculators/FinancialRatios";
import { CalculatorPage } from "@/components/tools/calculators/CalculatorPage";

const PATH = "/tools/financial-ratio-calculator";

export const metadata: Metadata = {
  title: "Financial Ratio Calculator: Liquidity, Solvency, Profitability and Turnover",
  description:
    "Free financial ratio calculator. Enter balance sheet and income statement figures to get the current ratio, quick ratio, debt-to-equity, margins, ROA, ROE, inventory and receivables turnover, and more, with every formula shown.",
  alternates: { canonical: PATH },
};

export default function Page() {
  return (
    <CalculatorPage
      path={PATH}
      crumb="Financial Ratio Calculator"
      title="Financial ratio calculator"
      intro="Type in figures from one balance sheet and one income statement and get seventeen common ratios, grouped by what they measure, each with its formula."
      calculator={<FinancialRatios />}
      learn={[
        { label: "Financial statement analysis ratios", href: "/blog/financial-statement-analysis-ratios-cpa-bar" },
        { label: "Common-size statements and trend analysis", href: "/blog/common-size-financial-statements-trend-analysis" },
        { label: "BAR: financial statement analysis", href: "/cpa/bar/financial-statement-analysis" },
      ]}
    >
      <h2>Reading the four groups</h2>
      <ul>
        <li>
          <strong>Liquidity</strong> asks whether the business can pay bills due within a year. A current ratio well below 1 is a warning;
          a very high one can mean idle cash or slow-moving inventory.
        </li>
        <li>
          <strong>Solvency</strong> asks whether it can carry its debt over the long run. Lenders watch debt-to-equity and times interest
          earned.
        </li>
        <li>
          <strong>Profitability</strong> shows how much of each sales dollar, and each dollar of assets or equity, turns into profit.
        </li>
        <li>
          <strong>Activity</strong> (turnover) shows how hard assets are working: how fast inventory sells and customers pay.
        </li>
      </ul>

      <h2>DuPont: why ROE moves</h2>
      <p>
        Return on equity = net profit margin × asset turnover × equity multiplier (total assets ÷ equity). With the default figures: 7.8% ×
        1.5 × 2.14 = 25%. Splitting ROE this way shows whether a rise came from better margins, better use of assets or simply more debt.
      </p>

      <h2>Ratios on the CPA Exam</h2>
      <p>
        BAR tests ratio calculation and, more often, interpretation: what a change in a ratio says, or how a transaction affects it.
        Practise by changing one input (pay off a current liability with cash, say) and predicting each ratio&apos;s direction before you
        look. Paying a current liability with cash, for example, raises a current ratio that started above 1.
      </p>
      <p>
        Ratios only mean something against a benchmark: the same company in earlier years, or competitors in the same industry.
      </p>
    </CalculatorPage>
  );
}
