import type { Metadata } from "next";
import { TimeValue } from "@/components/tools/calculators/TimeValue";
import { CalculatorPage } from "@/components/tools/calculators/CalculatorPage";

const PATH = "/tools/present-value-calculator";

export const metadata: Metadata = {
  title: "Present Value and Future Value Calculator (Single Sum and Annuities)",
  description:
    "Free time value of money calculator: present and future value of a single sum, ordinary annuity and annuity due, with the PV and FV factors used in accounting exams.",
  alternates: { canonical: PATH },
};

export default function Page() {
  return (
    <CalculatorPage
      path={PATH}
      crumb="Present Value Calculator"
      title="Present value and future value calculator"
      intro="Enter a rate and a number of periods, then a single sum, a regular payment or both. You get present and future values for a lump sum, an ordinary annuity and an annuity due, plus the six factors that replace printed PV tables."
      calculator={<TimeValue />}
      learn={[
        { label: "Time value of money explained", href: "/blog/time-value-of-money-present-value-explained" },
        { label: "NPV vs IRR vs payback", href: "/blog/npv-vs-irr-vs-payback" },
        { label: "ASC 842 leases explained", href: "/blog/asc-842-leases-explained" },
      ]}
    >
      <h2>The formulas</h2>
      <ul>
        <li>
          <strong>PV of $1</strong> = 1 ÷ (1 + r)<sup>n</sup>; <strong>FV of $1</strong> = (1 + r)<sup>n</sup>.
        </li>
        <li>
          <strong>PV of an ordinary annuity of $1</strong> = (1 − (1 + r)<sup>−n</sup>) ÷ r.
        </li>
        <li>
          <strong>FV of an ordinary annuity of $1</strong> = ((1 + r)<sup>n</sup> − 1) ÷ r.
        </li>
        <li>An annuity due (payments at the start of each period) is the ordinary factor × (1 + r).</li>
      </ul>
      <h2>Worked example (the default inputs)</h2>
      <p>
        At 8% for 10 periods: $10,000 received in 10 years is worth $4,631.93 today, and $10,000 invested today grows to $21,589.25.
        Payments of $1,000 at the end of each period have a present value of $6,710.08 and a future value of $14,486.56.
      </p>
      <h2>Where accountants use it</h2>
      <p>
        Bond prices, lease liabilities, pension obligations, asset retirement obligations, impairment tests and capital budgeting all rest
        on present value. The CPA Exam gives you factors or expects a calculator; knowing which factor to pick (single sum or annuity,
        ordinary or due) is most of the battle.
      </p>
    </CalculatorPage>
  );
}
