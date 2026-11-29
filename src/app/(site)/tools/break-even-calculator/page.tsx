import type { Metadata } from "next";
import { BreakEven } from "@/components/tools/calculators/BreakEven";
import { CalculatorPage } from "@/components/tools/calculators/CalculatorPage";

const PATH = "/tools/break-even-calculator";

export const metadata: Metadata = {
  title: "Break-Even Calculator: Contribution Margin, Target Profit and Margin of Safety",
  description:
    "Free break-even calculator. Enter price, variable cost and fixed costs to get contribution margin, break-even units and sales, units for a target profit (before or after tax), margin of safety and operating leverage.",
  alternates: { canonical: PATH },
};

export default function Page() {
  return (
    <CalculatorPage
      path={PATH}
      crumb="Break-Even Calculator"
      title="Break-even and contribution margin calculator"
      intro="Cost-volume-profit analysis in one place: how many units you must sell to cover costs, how many to hit a profit target, and how far expected sales can fall before you make a loss."
      calculator={<BreakEven />}
      learn={[
        { label: "Contribution margin explained", href: "/blog/contribution-margin-explained" },
        { label: "Cost accounting and variance analysis", href: "/blog/cost-accounting-variance-analysis-cpa-bar" },
        { label: "BAR section guide", href: "/blog/bar-exam-complete-guide" },
      ]}
    >
      <h2>Formulas</h2>
      <ul>
        <li>
          <strong>Contribution margin (CM) per unit</strong> = selling price − variable cost per unit.
        </li>
        <li>
          <strong>CM ratio</strong> = CM per unit ÷ selling price.
        </li>
        <li>
          <strong>Break-even units</strong> = fixed costs ÷ CM per unit. <strong>Break-even sales</strong> = fixed costs ÷ CM ratio.
        </li>
        <li>
          <strong>Units for a target profit</strong> = (fixed costs + target pre-tax profit) ÷ CM per unit. For an after-tax target,
          divide it by (1 − tax rate) first.
        </li>
        <li>
          <strong>Margin of safety</strong> = (expected sales − break-even sales) ÷ expected sales.
        </li>
        <li>
          <strong>Degree of operating leverage</strong> = total contribution margin ÷ operating income. A DOL of 4 means a 10% rise in sales
          lifts operating income by about 40%.
        </li>
      </ul>

      <h2>Worked example</h2>
      <p>
        A product sells for $50 with a $30 variable cost, so CM is $20 and the CM ratio is 40%. Fixed costs of $120,000 give break-even at
        6,000 units, or $300,000 of sales. To earn $40,000 before tax you need (120,000 + 40,000) ÷ 20 = 8,000 units. With expected sales
        of 9,000 units, the margin of safety is 33.3%.
      </p>

      <h2>Assumptions to remember</h2>
      <p>
        CVP assumes price and variable cost per unit stay constant, fixed costs don&apos;t change within the relevant range, and everything
        produced is sold. With more than one product, use a weighted-average contribution margin based on the sales mix.
      </p>
    </CalculatorPage>
  );
}
