import type { Metadata } from "next";
import { LoanAmortization } from "@/components/tools/calculators/LoanAmortization";
import Link from "next/link";
import { CalculatorPage, proseLink } from "@/components/tools/calculators/CalculatorPage";

const PATH = "/tools/loan-amortization-calculator";

export const metadata: Metadata = {
  title: "Loan Amortization Schedule Calculator (With Extra Payments)",
  description:
    "Free loan amortization calculator: payment amount, total interest and a full schedule of interest, principal and balance for every payment, with the effect of extra principal payments.",
  alternates: { canonical: PATH },
};

export default function Page() {
  return (
    <CalculatorPage
      path={PATH}
      crumb="Loan Amortization Calculator"
      title="Loan amortization schedule calculator"
      intro="Enter the loan amount, rate and term to see the level payment, the total interest and how every payment splits between interest and principal. Add an extra payment to see how much sooner the loan is paid off."
      calculator={<LoanAmortization />}
      learn={[
        { label: "Time value of money explained", href: "/blog/time-value-of-money-present-value-explained" },
        { label: "FAR: long-term debt", href: "/cpa/far/long-term-debt" },
        { label: "Bonds and the effective interest method", href: "/blog/bonds-payable-effective-interest-method" },
      ]}
    >
      <h2>The payment formula</h2>
      <p>
        A level-payment loan is an ordinary annuity. <strong>Payment = principal × r ÷ (1 − (1 + r)<sup>−n</sup>)</strong>, where r is the
        rate per period and n the number of payments. Each period, interest is the opening balance × r and the rest of the payment
        repays principal, so the interest share falls and the principal share rises over time.
      </p>
      <h2>Worked example</h2>
      <p>
        A $250,000 loan at 6.5% for 30 years, paid monthly: r = 0.5417%, n = 360, so the payment is $1,580.17 and total interest over the
        life of the loan is $318,861. Adding $200 of principal to every payment pays the loan off in about 22 years and cuts total
        interest to about $221,000.
      </p>
      <h2>In the accounts</h2>
      <p>
        The borrower records each payment as Dr Interest expense, Dr Notes payable, Cr Cash, and shows the principal due within the next
        twelve months as a current liability. This is the same effective-interest logic used for bonds and lease liabilities; compare the{" "}
        <Link href="/tools/bond-amortization-calculator" className={proseLink}>
          bond
        </Link>{" "}
        and{" "}
        <Link href="/tools/lease-liability-calculator" className={proseLink}>
          lease
        </Link>{" "}
        calculators.
      </p>
    </CalculatorPage>
  );
}
