import type { Metadata } from "next";
import { LeaseLiability } from "@/components/tools/calculators/LeaseLiability";
import { CalculatorPage } from "@/components/tools/calculators/CalculatorPage";

const PATH = "/tools/lease-liability-calculator";

export const metadata: Metadata = {
  title: "ASC 842 Lease Calculator: Lease Liability and Right-of-Use Asset Schedule",
  description:
    "Free ASC 842 lease calculator for lessees. Get the lease liability, right-of-use asset and a full amortization schedule for finance and operating leases, with payments in advance or in arrears.",
  alternates: { canonical: PATH },
};

export default function Page() {
  return (
    <CalculatorPage
      path={PATH}
      crumb="ASC 842 Lease Calculator"
      title="ASC 842 lease liability and ROU asset calculator"
      intro="For lessees under US GAAP. Enter the fixed payment, term, discount rate and timing to get the lease liability, the right-of-use asset and a period-by-period schedule for a finance or an operating lease."
      calculator={<LeaseLiability />}
      learn={[
        { label: "ASC 842 leases explained", href: "/blog/asc-842-leases-explained" },
        { label: "FAR: leases", href: "/cpa/far/leases" },
        { label: "BAR: lessor accounting", href: "/cpa/bar/lease-accounting-lessor" },
      ]}
    >
      <h2>Initial measurement</h2>
      <p>
        <strong>Lease liability</strong> = present value of the lease payments not yet paid, discounted at the rate implicit in the lease
        or, if that can&apos;t be readily determined, the lessee&apos;s incremental borrowing rate. Private companies may elect a risk-free
        rate.
      </p>
      <p>
        <strong>Right-of-use (ROU) asset</strong> = lease liability + initial direct costs + payments made at or before commencement −
        lease incentives received.
      </p>

      <h2>Finance or operating?</h2>
      <p>A lease is a finance lease if any one of five criteria is met:</p>
      <ol>
        <li>Ownership transfers to the lessee by the end of the term.</li>
        <li>The lessee has a purchase option it is reasonably certain to exercise.</li>
        <li>The term is for a major part of the asset&apos;s remaining economic life (75% is a common benchmark).</li>
        <li>The present value of payments equals or exceeds substantially all of the asset&apos;s fair value (90% is common).</li>
        <li>The asset is so specialized that it has no alternative use to the lessor at the end of the term.</li>
      </ol>
      <p>Otherwise it is an operating lease. Both types go on the balance sheet; the difference is in the income statement.</p>

      <h2>Worked example</h2>
      <p>
        Five annual payments of $10,000 in arrears at 6%. PV factor for an ordinary annuity is 4.2124, so the liability and ROU asset are
        $42,124. As a finance lease, year 1 expense is interest of $2,527 plus amortization of $8,425: $10,952 in total. As an operating
        lease, year 1 shows one lease cost of $10,000, and the ROU asset amortizes by the $7,473 plug.
      </p>

      <h2>Common exam traps</h2>
      <ul>
        <li>Payments at the start of each period use an annuity-due factor, and the first payment has no interest component.</li>
        <li>Short-term leases (12 months or less, with no purchase option the lessee is reasonably certain to exercise) can be kept off the balance sheet by election.</li>
        <li>Variable payments tied to usage or sales are expensed as incurred and are not in the liability.</li>
      </ul>
    </CalculatorPage>
  );
}
