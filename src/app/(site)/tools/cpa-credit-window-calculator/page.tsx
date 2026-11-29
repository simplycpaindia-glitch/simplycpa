import type { Metadata } from "next";
import Link from "next/link";
import { CreditWindow } from "@/components/tools/calculators/CreditWindow";
import { CalculatorPage, proseLink } from "@/components/tools/calculators/CalculatorPage";

const PATH = "/tools/cpa-credit-window-calculator";

export const metadata: Metadata = {
  title: "CPA Exam 30-Month Rule Calculator: When Does My Credit Expire?",
  description:
    "Free CPA credit expiration calculator. Enter the sections you have passed and see when each credit expires under the 30-month rule, and the date by which you must pass the rest.",
  alternates: { canonical: PATH },
};

export default function Page() {
  return (
    <CalculatorPage
      path={PATH}
      crumb="CPA 30-Month Credit Calculator"
      title="CPA Exam credit window calculator"
      intro="Enter the date credit started for each section you have passed. See when each credit expires under your board's rolling window and how long you have left to pass the remaining sections."
      calculator={<CreditWindow />}
      learn={[
        { label: "The 30-month rule explained", href: "/blog/cpa-exam-30-month-rule-explained" },
        { label: "Score release dates", href: "/cpa-score-release-dates" },
        { label: "Exam countdown", href: "/tools/cpa-exam-countdown" },
      ]}
    >
      <h2>How the credit window works</h2>
      <p>
        Most boards now allow 30 months to pass all four sections, up from the older 18 months. The clock starts on one section you have
        passed, and you must pass the other three before that section&apos;s credit expires. A few boards differ: NASBA&apos;s pages show 36
        months for Indiana, South Carolina and Washington, and 18 months for Hawaii. Check yours on our{" "}
        <Link href="/state-boards#all" className={proseLink}>
          requirements by state
        </Link>{" "}
        table.
      </p>
      <p>
        The window rolls. If the oldest credit expires first, you lose only that section: the window then runs from your next-oldest pass,
        and you have to retake the expired section.
      </p>

      <h2>When the clock starts</h2>
      <p>
        This is where boards differ. Most start the window on the date your score was released; a few, including Delaware, Hawaii and
        Louisiana, start it on the date you sat the section, which can be several weeks earlier. The calculator uses whatever date you enter, so enter the one your board uses. Your board&apos;s page
        and our{" "}
        <Link href="/state-boards" className={proseLink}>
          state board comparison
        </Link>{" "}
        say which.
      </p>

      <h2>Planning around the deadline</h2>
      <ul>
        <li>Book the last sections at least one testing window before the deadline, so a fail still leaves time for a retake.</li>
        <li>Remember the July 2027 testing blackout and score delays when counting months.</li>
        <li>
          Build the dates into a{" "}
          <Link href="/study-planner" className={proseLink}>
            study plan
          </Link>{" "}
          so the deadline is visible every week.
        </li>
      </ul>
      <p>The result is an estimate. Your board&apos;s records are the only authority on when your credit expires.</p>
    </CalculatorPage>
  );
}
