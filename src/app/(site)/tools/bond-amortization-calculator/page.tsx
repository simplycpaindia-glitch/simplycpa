import type { Metadata } from "next";
import Link from "next/link";
import { BondAmortization } from "@/components/tools/calculators/BondAmortization";
import { CalculatorPage, proseLink } from "@/components/tools/calculators/CalculatorPage";

const PATH = "/tools/bond-amortization-calculator";

export const metadata: Metadata = {
  title: "Bond Amortization Schedule Calculator (Effective Interest Method)",
  description:
    "Free bond amortization calculator: enter face value, coupon rate, market rate and term to get the issue price, premium or discount, and a full effective-interest amortization schedule.",
  alternates: { canonical: PATH },
};

export default function Page() {
  return (
    <CalculatorPage
      path={PATH}
      crumb="Bond Amortization Calculator"
      title="Bond amortization schedule calculator"
      intro="Enter a bond's face value, coupon rate, market rate and term. You get the issue price, the premium or discount, and every period's cash interest, interest expense, amortization and carrying value under the effective interest method."
      calculator={<BondAmortization />}
      learn={[
        { label: "Bonds payable and the effective interest method", href: "/blog/bonds-payable-effective-interest-method" },
        { label: "FAR: long-term debt", href: "/cpa/far/long-term-debt" },
        { label: "Time value of money explained", href: "/blog/time-value-of-money-present-value-explained" },
      ]}
    >
      <h2>How the issue price is found</h2>
      <p>
        A bond&apos;s price is the present value of what it pays, discounted at the market rate on the day it is issued: the present value
        of the coupon payments (an annuity) plus the present value of the face value repaid at maturity.
      </p>
      <p>
        <strong>Price = coupon payment × PV annuity factor + face value × PV factor</strong>, both at the market rate per period for the
        number of periods.
      </p>
      <ul>
        <li>Market rate above the coupon rate: the bond sells at a <strong>discount</strong> (below face).</li>
        <li>Market rate below the coupon rate: it sells at a <strong>premium</strong> (above face).</li>
        <li>Equal rates: it sells at face value (par).</li>
      </ul>

      <h2>Worked example</h2>
      <p>
        A $100,000, 5-year bond pays 8% a year semi-annually ($4,000 every six months). The market rate is 10%, so 5% per period for 10
        periods. PV of the coupons = $4,000 × 7.7217 = $30,887; PV of the face value = $100,000 × 0.6139 = $61,391. Issue price is about
        $92,278, a discount of $7,722.
      </p>
      <p>
        Period 1 interest expense = $92,278 × 5% = $4,614. Cash paid is $4,000, so $614 of discount is amortized and the carrying value
        rises to $92,892. The default inputs above reproduce this example.
      </p>

      <h2>Journal entry each period (discount)</h2>
      <p>Debit interest expense $4,614; credit discount on bonds payable $614; credit cash $4,000.</p>
      <p>
        With a premium, interest expense is less than the cash paid and the difference reduces the premium. Under US GAAP the effective
        interest method is required unless straight-line amortization gives results that are not materially different.
      </p>

      <h2>Exam tips</h2>
      <ul>
        <li>Always use the <em>market</em> rate for interest expense and the <em>coupon</em> rate for cash paid.</li>
        <li>Halve the annual rates and double the years for semi-annual bonds.</li>
        <li>
          Carrying value always moves towards face value. If yours moves away, you have swapped the rates. Practise with the{" "}
          <Link href="/cpa/far/long-term-debt" className={proseLink}>
            FAR long-term debt questions
          </Link>
          .
        </li>
      </ul>
    </CalculatorPage>
  );
}
