import type { Metadata } from "next";
import { Depreciation } from "@/components/tools/calculators/Depreciation";
import { CalculatorPage } from "@/components/tools/calculators/CalculatorPage";

const PATH = "/tools/depreciation-calculator";

export const metadata: Metadata = {
  title: "Depreciation Calculator: Straight-Line, Double-Declining and SYD Schedules",
  description:
    "Free depreciation schedule calculator. Enter cost, salvage value and useful life to compare straight-line, double-declining balance, 150% declining balance and sum-of-the-years'-digits, year by year.",
  alternates: { canonical: PATH },
};

export default function Page() {
  return (
    <CalculatorPage
      path={PATH}
      crumb="Depreciation Calculator"
      title="Depreciation schedule calculator"
      intro="Enter an asset's cost, salvage value and useful life, pick a method, and get each year's depreciation, accumulated depreciation and book value. Switch methods to compare them."
      calculator={<Depreciation />}
      learn={[
        { label: "Depreciation methods explained", href: "/blog/depreciation-methods-explained" },
        { label: "FAR: property, plant and equipment", href: "/cpa/far/property-plant-and-equipment" },
        { label: "Tax basis vs book basis", href: "/blog/tax-basis-vs-book-basis-differences" },
      ]}
    >
      <h2>The four methods and their formulas</h2>
      <ul>
        <li>
          <strong>Straight-line:</strong> (cost − salvage) ÷ useful life. The same charge every year.
        </li>
        <li>
          <strong>Double-declining balance (DDB):</strong> book value at the start of the year × (2 ÷ useful life). Salvage is ignored in
          the rate, but the asset is never depreciated below it.
        </li>
        <li>
          <strong>150% declining balance:</strong> the same, with a rate of 1.5 ÷ useful life.
        </li>
        <li>
          <strong>Sum-of-the-years&apos;-digits (SYD):</strong> (cost − salvage) × remaining life ÷ sum of the years. For five years the sum
          is 1 + 2 + 3 + 4 + 5 = 15, so year 1 takes 5/15.
        </li>
      </ul>

      <h2>Worked example</h2>
      <p>
        A machine costs $50,000, has a $5,000 salvage value and a five-year life. Straight-line gives $9,000 a year. DDB uses a 40% rate:
        year 1 is $20,000, year 2 is $12,000 (40% of $30,000), year 3 is $7,200. SYD gives $15,000 in year 1 (5/15 of $45,000), then
        $12,000, $9,000, $6,000 and $3,000.
      </p>
      <p>
        All three methods depreciate the same $45,000 in total. They only change <em>when</em> the expense is recognized: accelerated
        methods put more in the early years, when an asset is usually most productive.
      </p>

      <h2>Switching to straight-line</h2>
      <p>
        Declining-balance charges shrink every year and, on their own, never quite reach salvage value. In practice (and in MACRS for tax)
        the method switches to straight-line on the remaining book value once that gives a larger charge. Untick the box to see the pure
        textbook version, where the last year takes whatever is left.
      </p>

      <h2>What this calculator does not do</h2>
      <p>
        It assumes a full year of depreciation in each year. It does not calculate US tax depreciation (MACRS, Section 179 or bonus
        depreciation), which uses IRS recovery periods and conventions rather than useful life and salvage value.
      </p>
    </CalculatorPage>
  );
}
