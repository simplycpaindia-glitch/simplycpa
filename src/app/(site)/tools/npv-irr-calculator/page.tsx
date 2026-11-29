import type { Metadata } from "next";
import { NpvIrr } from "@/components/tools/calculators/NpvIrr";
import { CalculatorPage } from "@/components/tools/calculators/CalculatorPage";

const PATH = "/tools/npv-irr-calculator";

export const metadata: Metadata = {
  title: "NPV and IRR Calculator with Payback and Discounted Payback",
  description:
    "Free capital budgeting calculator: enter an initial investment, discount rate and yearly cash flows to get net present value, internal rate of return, payback, discounted payback and profitability index.",
  alternates: { canonical: PATH },
};

export default function Page() {
  return (
    <CalculatorPage
      path={PATH}
      crumb="NPV and IRR Calculator"
      title="NPV, IRR and payback calculator"
      intro="Enter what a project costs today, your cost of capital and the cash it returns each year. You get NPV, IRR, simple and discounted payback and the profitability index, with a year-by-year table."
      calculator={<NpvIrr />}
      learn={[
        { label: "NPV vs IRR vs payback", href: "/blog/npv-vs-irr-vs-payback" },
        { label: "Time value of money explained", href: "/blog/time-value-of-money-present-value-explained" },
        { label: "BAR: financial forecasting and projections", href: "/cpa/bar/financial-forecasting-and-projections" },
      ]}
    >
      <h2>The measures</h2>
      <ul>
        <li>
          <strong>Net present value (NPV):</strong> the present value of all future cash flows at the cost of capital, minus the initial
          investment. Accept if NPV is zero or positive.
        </li>
        <li>
          <strong>Internal rate of return (IRR):</strong> the discount rate at which NPV is exactly zero. Accept if IRR is at or above the
          cost of capital.
        </li>
        <li>
          <strong>Payback period:</strong> years until cumulative cash flow repays the investment. Ignores the time value of money and
          everything after payback.
        </li>
        <li>
          <strong>Discounted payback:</strong> the same, using present values. Always longer than simple payback.
        </li>
        <li>
          <strong>Profitability index:</strong> PV of inflows ÷ initial investment. Above 1 means positive NPV; useful for ranking projects
          when capital is limited.
        </li>
      </ul>

      <h2>Worked example</h2>
      <p>
        $100,000 invested today returns $30,000, $35,000, $40,000, $25,000 and $20,000 over five years. At 10%, the PV of those inflows is
        about $115,700, so NPV is about $15,700 and the profitability index is about 1.16. IRR is about 16.4%. Cumulative cash reaches
        $105,000 in year 3, so payback is about 2.9 years.
      </p>

      <h2>When NPV and IRR disagree</h2>
      <p>
        For a single project they always agree on accept or reject. For mutually exclusive projects of different size or timing they can
        rank differently, because IRR assumes cash is reinvested at the IRR while NPV assumes the cost of capital. Use NPV to choose. A
        project whose cash flows change sign more than once can have more than one IRR.
      </p>
    </CalculatorPage>
  );
}
