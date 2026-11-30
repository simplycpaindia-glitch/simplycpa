import type { Metadata } from "next";
import { Eps } from "@/components/tools/calculators/Eps";
import { CalculatorPage } from "@/components/tools/calculators/CalculatorPage";

const PATH = "/tools/eps-calculator";

export const metadata: Metadata = {
  title: "Basic and Diluted EPS Calculator (Treasury Stock and If-Converted Methods)",
  description:
    "Free earnings per share calculator: basic EPS and diluted EPS with options (treasury stock method), convertible preferred and convertible bonds (if-converted method), including the antidilution test.",
  alternates: { canonical: PATH },
};

export default function Page() {
  return (
    <CalculatorPage
      path={PATH}
      crumb="EPS Calculator"
      title="Basic and diluted EPS calculator"
      intro="Enter net income, preferred dividends, weighted-average shares and any options or convertibles. The calculator applies the treasury stock and if-converted methods, ranks the securities and excludes any that are antidilutive."
      calculator={<Eps />}
      learn={[
        { label: "Basic vs diluted EPS", href: "/blog/basic-vs-diluted-eps" },
        { label: "FAR: equity and earnings per share", href: "/cpa/far/equity-and-earnings-per-share" },
        { label: "BAR: stock compensation", href: "/cpa/bar/stock-compensation" },
      ]}
    >
      <h2>Basic EPS</h2>
      <p>
        <strong>(Net income − preferred dividends) ÷ weighted-average common shares outstanding.</strong> Preferred dividends are deducted
        for cumulative preferred whether or not declared, and for non-cumulative preferred only if declared.
      </p>
      <h2>Diluted EPS</h2>
      <ul>
        <li>
          <strong>Options and warrants (treasury stock method):</strong> assume exercise and that the proceeds buy back shares at the average
          market price. Incremental shares = options − (options × exercise price ÷ average price). Dilutive only when the market price is
          above the exercise price.
        </li>
        <li>
          <strong>Convertible preferred (if-converted):</strong> add back its preferred dividends and add the conversion shares.
        </li>
        <li>
          <strong>Convertible bonds (if-converted):</strong> add back after-tax interest and add the conversion shares.
        </li>
      </ul>
      <h2>Worked example (the default inputs)</h2>
      <p>
        Basic EPS = ($1,000,000 − $100,000) ÷ 500,000 = $1.80. Options add 8,000 shares with no numerator effect; the bonds add $94,800
        of after-tax interest and 60,000 shares ($1.58 a share); the preferred adds $100,000 and 50,000 shares ($2.00 a share). Ranked
        most dilutive first: options take EPS to $1.77, the bonds to $1.75, and the preferred would raise it, so it is antidilutive and
        excluded. Diluted EPS is $1.75.
      </p>
      <h2>Exam tips</h2>
      <ul>
        <li>Always test securities in order of their incremental EPS, lowest first.</li>
        <li>With a loss from continuing operations, potential shares are antidilutive and diluted EPS equals basic.</li>
        <li>Weight shares for the part of the year they were outstanding; stock dividends and splits are applied retroactively.</li>
      </ul>
    </CalculatorPage>
  );
}
