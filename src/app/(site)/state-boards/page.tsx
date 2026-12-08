import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { ALL_JURISDICTION_PAGES, BOARDS, BOARDS_READ, MORE_BOARDS_READ, boardJurisdiction, getBoard } from "@/lib/state-boards";
import { pathwayStatus } from "@/lib/trackers/pathways";
import { SITE_URL } from "@/lib/site";
import { formatIsoDate, todayIst } from "@/lib/utils";

export const metadata: Metadata = {
  title: "CPA Exam Requirements by State: All 55 Jurisdictions Compared",
  description:
    "CPA Exam requirements for every US state and territory: whether you can sit before graduating, the credit window, Social Security number and residency rules and the 120-hour pathway, read from each board's NASBA page. Plus a detailed comparison for candidates educated in India.",
  alternates: { canonical: "/state-boards" },
};

const link = "text-gold-700 underline underline-offset-2";

export default function StateBoardsPage() {
  const today = todayIst();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "CPA Exam requirements by state",
    url: `${SITE_URL}/state-boards`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: ALL_JURISDICTION_PAGES.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, url: `${SITE_URL}/state-boards/${b.slug}` })),
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="border-b border-ink-950/10 bg-paper-100 py-12">
        <Container>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gold-700">State boards</p>
          <h1 className="font-display text-4xl font-medium text-ink-950 text-balance">CPA Exam requirements by state</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-400">
            You apply for the CPA Exam through one of 55 state and territory boards, and most don&apos;t require you to live there.
            Every fact below was read on the board&apos;s page at nasba.org or, where that page is empty, on the board&apos;s own website:
            the first table on {formatIsoDate(MORE_BOARDS_READ)}, the India comparison on {formatIsoDate(BOARDS_READ)}.
          </p>
          <p className="mt-3 text-sm">
            <a href="#all" className={link}>
              All jurisdictions
            </a>{" "}
            ·{" "}
            <a href="#india" className={link}>
              Nine boards compared for candidates educated in India
            </a>
          </p>
        </Container>
      </div>

      <Container className="py-12">
        <h2 id="all" className="scroll-mt-24 font-display text-2xl font-medium text-ink-950">All jurisdictions</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-400">
          &quot;Set by the board&quot; marks boards whose requirements we haven&apos;t been able to read yet; open the row for the official links.
          Open a jurisdiction for its education rules, fees and evaluators.
        </p>
        <div className="mt-5 overflow-x-auto rounded-lg border border-ink-950/10">
          <table className="w-full min-w-[52rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-ink-950/15 bg-paper-100 text-xs uppercase tracking-wider text-ink-400">
                <th scope="col" className="px-4 py-3 font-medium">Jurisdiction</th>
                <th scope="col" className="px-4 py-3 font-medium">Sit before finishing</th>
                <th scope="col" className="px-4 py-3 font-medium">Credit window</th>
                <th scope="col" className="px-4 py-3 font-medium">SSN to apply</th>
                <th scope="col" className="px-4 py-3 font-medium">Residency</th>
                <th scope="col" className="px-4 py-3 font-medium">120-hour pathway</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-950/10">
              {ALL_JURISDICTION_PAGES.map((row) => {
                const b = getBoard(row.slug);
                const j = boardJurisdiction(row);
                const status = pathwayStatus(j, today);
                const set = <span className="text-ink-400">Set by the board</span>;
                return (
                  <tr key={row.slug} className="align-top">
                    <th scope="row" className="px-4 py-3 font-medium">
                      <Link href={`/state-boards/${row.slug}`} prefetch={false} className={link}>
                        {row.name}
                      </Link>
                    </th>
                    <td className="px-4 py-3 text-ink-800">{b ? short(b.sitEarly) : set}</td>
                    <td className="px-4 py-3 tabular-nums text-ink-800">{b ? (b.creditWindow.months ? `${b.creditWindow.months} months` : "Not stated") : set}</td>
                    <td className="px-4 py-3 text-ink-800">{b ? (b.personal.ssn.startsWith("Not stated") ? "Not stated" : b.personal.ssn.startsWith("Not required") ? "No" : "Yes") : set}</td>
                    <td className="px-4 py-3 text-ink-800">{b ? (b.personal.residency.startsWith("No residency") ? "No" : b.personal.residency.startsWith("Not stated") ? "Not stated" : b.personal.residency.startsWith("Only") ? "Non-US education only" : "Yes") : set}</td>
                    <td className="px-4 py-3 text-ink-800">
                      {status === "in-effect" && "In effect"}
                      {status === "upcoming" && `From ${formatIsoDate(j.pathwayEffective as string)}`}
                      {status === "listed" && "Law passed, date not published"}
                      {status === "none" && "Not on NASBA's list"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-ink-400">
          &quot;SSN to apply&quot; and &quot;Residency&quot; are for the exam application; license rules can differ. Scroll sideways on a phone to
          see every column.
        </p>

        <h2 id="india" className="mt-16 scroll-mt-24 font-display text-2xl font-medium text-ink-950">For candidates educated in India: nine boards compared</h2>
        <div className="mt-5 overflow-x-auto rounded-lg border border-ink-950/10">
          <table className="w-full min-w-[52rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-ink-950/15 bg-paper-100 text-xs uppercase tracking-wider text-ink-400">
                <th scope="col" className="px-4 py-3 font-medium">Board</th>
                <th scope="col" className="px-4 py-3 font-medium">Evaluator</th>
                <th scope="col" className="px-4 py-3 font-medium">Social Security number</th>
                <th scope="col" className="px-4 py-3 font-medium">Sit before degree</th>
                <th scope="col" className="px-4 py-3 font-medium">Credit window</th>
                <th scope="col" className="px-4 py-3 font-medium">120-hour pathway</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-950/10">
              {BOARDS.map((b) => {
                const j = boardJurisdiction(b);
                const status = pathwayStatus(j, today);
                return (
                  <tr key={b.slug} className="align-top">
                    <th scope="row" className="px-4 py-3 font-medium">
                      <Link href={`/state-boards/${b.slug}`} prefetch={false} className={link}>
                        {b.name}
                      </Link>
                    </th>
                    <td className="px-4 py-3 text-ink-800">{b.evaluators.replace(/\.$/, "").split(". ")[0]}</td>
                    <td className="px-4 py-3 text-ink-800">{b.personal.ssn.split(". ")[0].replace(/\.$/, "")}</td>
                    <td className="px-4 py-3 text-ink-800">
                      {short(b.sitEarly)}
                    </td>
                    <td className="px-4 py-3 tabular-nums text-ink-800">{b.creditWindow.months} months</td>
                    <td className="px-4 py-3 text-ink-800">
                      {status === "in-effect" && "In effect"}
                      {status === "upcoming" && `From ${formatIsoDate(j.pathwayEffective as string)}`}
                      {status === "listed" && "Law passed, date not published"}
                      {status === "none" && "Not on NASBA's list"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-ink-400">
          Scroll sideways on a phone to see every column. Pathway status comes from our{" "}
          <Link href="/cpa-licensure-pathways" className="underline">
            120 vs 150 tracker
          </Link>
          .
        </p>

        <h2 className="mt-12 font-display text-2xl font-medium text-ink-950">The nine boards in detail</h2>
        <ul className="mt-5 grid gap-px overflow-hidden rounded-lg border border-ink-950/10 bg-ink-950/10 sm:grid-cols-2 lg:grid-cols-3">
          {BOARDS.map((b) => (
            <li key={b.slug} className="bg-paper-50">
              <Link href={`/state-boards/${b.slug}`} prefetch={false} className="group flex h-full flex-col p-5 hover:bg-paper-100">
                <span className="font-semibold text-ink-950 group-hover:underline">{b.name}</span>
                <span className="mt-1.5 text-sm leading-relaxed text-ink-400">{b.summary}</span>
              </Link>
            </li>
          ))}
        </ul>

        <section className="mt-12 max-w-3xl">
          <h2 className="font-display text-2xl font-medium text-ink-950">How to choose</h2>
          <ol className="mt-4 flex list-decimal flex-col gap-3 pl-5 leading-relaxed text-ink-800">
            <li>
              <strong>Rule out boards you cannot use.</strong> A Social Security number requirement, or an evaluator that will not
              assess your university, ends the question.
            </li>
            <li>
              <strong>Match the education rule to your transcript.</strong> Some rules are written as total hours, others as
              accounting and business hours or named courses. The{" "}
              <Link href="/tools/cpa-eligibility-navigator" className={link}>
                eligibility navigator
              </Link>{" "}
              gives a starting estimate.
            </li>
            <li>
              <strong>Decide whether you want the license or only the exam.</strong> Check the pathway column and the board&apos;s
              experience rules before you commit.
            </li>
            <li>
              <strong>Then compare the tie-breakers:</strong> credit window, fees and whether the board grants extensions.
            </li>
          </ol>
          <p className="mt-6 text-sm leading-relaxed text-ink-400">
            Boards change their rules, and NASBA&apos;s pages do not show a last-updated date. Read the board&apos;s page again
            before you pay for an evaluation. The nine boards are a starting point for candidates educated in India, not a ranking. See
            also{" "}
            <Link href="/indian-candidates" className="underline">
              CPA for Indian students
            </Link>{" "}
            and the{" "}
            <Link href="/faq/state-selection" className="underline">
              state selection FAQs
            </Link>
            .
          </p>
        </section>
      </Container>
    </>
  );
}

/** "Yes", "No" or "Not stated" from a board's sit-early sentence. */
function short(sitEarly: string) {
  if (sitEarly.startsWith("Yes")) return "Yes";
  if (sitEarly.startsWith("No")) return "No";
  if (sitEarly.startsWith("Not stated")) return "Not stated";
  if (sitEarly.startsWith("You may apply")) return "Apply yes, sit no";
  return "After 120 hours of coursework";
}
