import type { Metadata } from "next";
import Link from "next/link";
import { Container, SectionHeading } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedTrackers, SourceNote } from "@/components/trackers/TrackerParts";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { TableScroll } from "@/components/ui/TableScroll";
import { ScoreReleaseFinder } from "@/components/trackers/ScoreReleaseFinder";
import { SITE_URL } from "@/lib/site";
import { formatIsoDate } from "@/lib/utils";
import {
  CORE_ROLLING,
  CORE_WINDOWS,
  DISCIPLINE_WINDOWS,
  SCORE_RELEASE_CHECKED,
  SCORE_RELEASE_SOURCE,
  type Window,
} from "@/lib/trackers/score-release";

const PATH = "/cpa-score-release-dates";
const TITLE = "CPA Score Release Dates 2026–2027 + Finder";
const DESCRIPTION =
  "Look up your AICPA CPA Exam score release date by section and test window. Official targets through mid-2028, plus the July 2027 platform change.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
};

function WindowTable({ caption, rows }: { caption: string; rows: Window[] }) {
  return (
    <TableScroll label={caption} className="mt-4">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="border-b border-ink-950/15 text-xs uppercase tracking-wide text-ink-400">
          <tr>
            <th scope="col" className="py-2 pr-3 font-medium">You test between</th>
            <th scope="col" className="py-2 font-medium">Target score release</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-950/10">
          {rows.map((w) => (
            <tr key={w.from}>
              <td className="py-2 pr-3">
                {formatIsoDate(w.from)} – {formatIsoDate(w.to)}
              </td>
              <td className="py-2 font-semibold text-ink-950">{formatIsoDate(w.release)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </TableScroll>
  );
}

export default function ScoreReleasePage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: TITLE,
      description: DESCRIPTION,
      url: `${SITE_URL}${PATH}`,
      dateModified: SCORE_RELEASE_CHECKED,
      isBasedOn: SCORE_RELEASE_SOURCE,
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "CPA score release dates", item: `${SITE_URL}${PATH}` },
      ],
    },
  ];

  return (
    <>
    <div className="page-masthead py-12">
      <Container>
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "CPA score release dates" }]} />
      <SectionHeading
        as="h1"
        eyebrow="CPA tracker"
        title="CPA Exam score release dates"
        description="When you'll get your score for each section, using the AICPA's published target dates."
      />
      </Container>
    </div>
    <Container className="py-12">
      <SourceNote sources={[{ label: "AICPA — Find out when you'll get your CPA Exam score", url: SCORE_RELEASE_SOURCE }]} checked={SCORE_RELEASE_CHECKED}>
        All dates are the AICPA&apos;s targets and can change, and some state boards take a day or more longer to post
        scores.
      </SourceNote>

      <div className="mt-8 max-w-3xl">
        <ScoreReleaseFinder />
      </div>

      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ink-800">
        Planning sittings from India in 2027? Use the{" "}
        <Link href="/blog/us-cpa-exam-dates-score-release-2027" className="text-gold-700 underline underline-offset-2">
          US CPA exam dates and score release 2027
        </Link>{" "}
        guide for the 2027 testing windows, then come back here for the date finder that covers 2026 through mid-2028.
        Before your next sitting, try a{" "}
        <Link href="/exam-simulator" className="text-gold-700 underline underline-offset-2">
          full CPA exam simulator
        </Link>{" "}
        (FAR, AUD, REG, BAR, ISC or TCP) under timed conditions.
      </p>

      <section className="mt-12 max-w-3xl text-ink-800">
        <h2 className="font-display text-2xl font-medium text-ink-950">How score release works</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5">
          <li>
            <strong>Core sections (AUD, FAR, REG)</strong> can be taken any time. Until June 2027 their scores are released
            on a rolling schedule tied to when the AICPA <em>receives your exam file</em> from Prometric, not the test date itself — and your exam can&apos;t be scored until that file arrives.
          </li>
          <li>
            <strong>Discipline sections (BAR, ISC, TCP)</strong> are only tested in the first month of each quarter, and
            everyone in a window gets their score on the same target date, about six weeks after the window closes.
          </li>
          <li>
            <strong>From July 2027</strong> the exam moves to a new delivery platform. Every section then uses fixed testing
            windows with one release date each. After the first window, Core testing ends on the 15th of each window&apos;s
            last month. The new schedule starts on 12 July 2027; the AICPA hasn&apos;t published dates for 1–11 July.
          </li>
          <li>
            The AICPA says you must complete all four sections within 30 months of sitting your first one — longer in
            some states. Check your state board for exactly when your clock starts. A slower release from July 2027 does
            not pause that clock, so leave room on a later Notice to Schedule if you may need a retake.
          </li>
          <li>
            Candidates who sit at a Prometric center in India follow the same AICPA schedule. There is no separate
            international release.
          </li>
          <li>
            Testing a day or two before a Core cutoff is safer than testing on the cutoff day itself, because the AICPA
            cannot score the exam until Prometric&apos;s file arrives.
          </li>
        </ul>
      </section>

      <section className="mt-12 max-w-3xl text-ink-800">
        <h2 className="font-display text-2xl font-medium text-ink-950">Where your score appears</h2>
        <p className="mt-4 leading-relaxed">
          For boards that use NASBA, score notices appear in the{" "}
          <a href="https://nasba.org/cpa-portal/" target="_blank" rel="noopener noreferrer" className="text-gold-700 underline underline-offset-2">
            CPA Portal
          </a>
          , usually on or within about 48 hours of the target date. California, Illinois and Maryland candidates collect
          scores from their board&apos;s own site. The passing score is <strong>75</strong> on a 0–99 scaled score, not 75%
          of questions answered correctly.
        </p>
      </section>

      <section className="mt-12 max-w-3xl">
        <h2 className="font-display text-2xl font-medium text-ink-950">Core sections (AUD, FAR, REG) to June 2027</h2>
        <TableScroll label="Core section rolling score release schedule" className="mt-4">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Core section rolling score release schedule</caption>
            <thead className="border-b border-ink-950/15 text-xs uppercase tracking-wide text-ink-400">
              <tr>
                <th scope="col" className="py-2 pr-3 font-medium">If the AICPA receives your file by</th>
                <th scope="col" className="py-2 font-medium">Target score release</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-950/10">
              {CORE_ROLLING.map((r) => (
                <tr key={r.receivedBy}>
                  <td className="py-2 pr-3">{formatIsoDate(r.receivedBy)}</td>
                  <td className="py-2 font-semibold text-ink-950">{formatIsoDate(r.release)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableScroll>
      </section>

      <section className="mt-12 max-w-3xl">
        <h2 className="font-display text-2xl font-medium text-ink-950">Core sections from July 2027 (new platform)</h2>
        <WindowTable caption="Core section score release schedule from July 2027" rows={CORE_WINDOWS} />
      </section>

      <section className="mt-12 max-w-3xl">
        <h2 className="font-display text-2xl font-medium text-ink-950">Discipline sections (BAR, ISC, TCP)</h2>
        <WindowTable caption="Discipline section testing windows and score release dates" rows={DISCIPLINE_WINDOWS} />
        <p className="mt-4 text-sm text-ink-800">
          From July 2027 a Core score can take several weeks, not days, and there is no Core window shown for 16–31
          December 2027. Candidates who want a faster Core release may prefer to test before 30 June 2027 (target 13 July
          2027). See{" "}
          <Link href="/blog/us-cpa-exam-dates-score-release-2027" className="text-gold-700 underline underline-offset-2">
            US CPA exam dates and score release 2027
          </Link>{" "}
          and the{" "}
          <Link href="/blog/how-to-do-us-cpa-in-2027-indian-candidates" className="text-gold-700 underline underline-offset-2">
            2027 roadmap for Indian candidates
          </Link>
          .
        </p>
      </section>

      <RelatedTrackers current={PATH} />
    </Container>
    </>
  );
}
