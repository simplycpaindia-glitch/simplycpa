import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { AboutSimplyCPA } from "@/components/content/AboutSimplyCPA";
import {
  ALL_BOARDS,
  ALL_JURISDICTION_PAGES,
  DIRECT_BOARDS,
  MORE_BOARDS_READ,
  boardBaseCost,
  boardJurisdiction,
  boardReadDate,
  feesComplete,
  getBoard,
  getDirectBoard,
  isIndiaBoard,
  type DirectBoard,
} from "@/lib/state-boards";
import { INDIA_INTERNATIONAL_FEE_USD, PATHWAYS_SOURCE, PATHWAYS_SOURCE_AS_OF, pathwayStatus, type Jurisdiction } from "@/lib/trackers/pathways";
import { USD_INR, formatInr, formatUsd, toInr } from "@/lib/india";
import { SITE_URL } from "@/lib/site";
import { formatIsoDate, todayIst } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...ALL_BOARDS, ...DIRECT_BOARDS].map((b) => ({ state: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ state: string }> }): Promise<Metadata> {
  const { state } = await params;
  const b = getBoard(state);
  if (b && isIndiaBoard(b)) {
    return {
      title: `${b.name} CPA Exam Requirements for Indian and International Candidates`,
      description: `${b.name} CPA Exam requirements: education needed to sit, evaluators accepted, fees in dollars and rupees, credit window and licensure pathway. ${b.summary}`,
      alternates: { canonical: `/state-boards/${b.slug}` },
    };
  }
  if (b) {
    return {
      title: `${b.name} CPA Exam Requirements: Education, Fees and Credit Window`,
      description: `${b.name} CPA Exam requirements from the board's official pages: education to sit, fees, evaluators, credit window and the 120-hour pathway. ${b.summary}`,
      alternates: { canonical: `/state-boards/${b.slug}` },
    };
  }
  const d = getDirectBoard(state);
  if (!d) return {};
  return {
    title: `${d.name} CPA Exam Requirements`,
    description: `How to apply for the CPA Exam in ${d.name}: the board publishes its own requirements. Licensure pathway status and the official links.`,
    alternates: { canonical: `/state-boards/${d.slug}` },
    // Thin until we read the board's own site: kept out of search results, links still followed.
    robots: { index: false, follow: true },
  };
}

const link = "text-gold-700 underline underline-offset-2";
const usdExact = (usd: number) => usd.toLocaleString("en-US", { style: "currency", currency: "USD" });
const money = (usd: number) => `${usdExact(usd)} (${formatInr(toInr(usd))})`;

export default async function StateBoardPage({ params }: { params: Promise<{ state: string }> }) {
  const { state } = await params;
  const b = getBoard(state);
  if (!b) {
    const d = getDirectBoard(state);
    if (!d) notFound();
    return <DirectBoardPage d={d} />;
  }

  const india = isIndiaBoard(b);
  const j = boardJurisdiction(b);
  const url = `${SITE_URL}/state-boards/${b.slug}`;
  const complete = feesComplete(b);
  const total = boardBaseCost(b) + (india && j.testsInIndia ? 4 * INDIA_INTERNATIONAL_FEE_USD : 0);
  const fee = (usd: number | null, missing: string) => (usd === null ? missing : india ? money(usd) : usdExact(usd));
  const others = ALL_JURISDICTION_PAGES.filter((x) => x.slug !== b.slug);

  return (
    <Container className="py-12 sm:py-16">
      <JsonLd data={breadcrumbs(b.name, url)} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <article className="min-w-0 max-w-3xl">
          <Breadcrumb name={b.name} />
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gold-700">State board</p>
          <h1 className="font-display text-4xl font-medium text-ink-950 text-balance">{b.name}: CPA Exam requirements</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-800">{b.summary}</p>
          <p className="mt-3 text-sm text-ink-400">
            Read on{" "}
            <a href={b.source} target="_blank" rel="noopener noreferrer" className={link}>
              {b.sourceName ?? `${b.name}'s page at nasba.org`}
            </a>{" "}
            on {formatIsoDate(boardReadDate(b))}. Rules change, so confirm there before you apply.
          </p>

          {b.notices.length > 0 && (
            <div className="mt-6 rounded-lg border border-signal-amber/40 bg-signal-amber/10 p-4 text-sm text-ink-800">
              <p className="font-semibold text-ink-950">Dated changes</p>
              <ul className="mt-1 list-disc pl-5">
                {b.notices.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          )}

          <dl className="mt-8 grid gap-px overflow-hidden rounded-lg border border-ink-950/10 bg-ink-950/10 sm:grid-cols-2">
            <Fact label="Evaluators accepted" value={b.evaluators} />
            <Fact label="Social Security number" value={b.personal.ssn} />
            <Fact label="Residency" value={b.personal.residency} />
            <Fact label="Minimum age" value={b.personal.age} />
            <Fact label="Credit window" value={b.creditWindow.detail} />
            <Fact
              label={india ? "Testing in India" : "Testing outside the US"}
              value={j.testsInIndia ? "Yes. This board takes part in international testing." : "No. NASBA lists this board as not taking part in international testing."}
            />
          </dl>

          <Section title="Education needed to sit">
            <ul className="flex list-disc flex-col gap-2 pl-5">
              {b.educationToSit.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
            {b.educationNote && <p className="text-sm text-ink-400">{b.educationNote}</p>}
            <p>
              <strong>Sitting before you finish your degree:</strong> {b.sitEarly}
            </p>
            <p>
              <strong>{india ? "CA, CMA, CS and other professional training" : "Professional qualifications (such as Chartered Accountant)"}:</strong>{" "}
              {b.professionalTraining}
            </p>
          </Section>

          <Section title="Fees">
            <div tabIndex={0} role="region" aria-label="Board fees" className="relative overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <tbody className="divide-y divide-ink-950/10">
                  <Row label="Education evaluation application fee" value={fee(b.fees.evaluationApplication, b.sourceName ? "Not stated" : "Paid to the board; not on NASBA's page")} />
                  <Row label="Exam application fee" value={fee(b.fees.examApplication, "Not stated")} />
                  <Row label="Exam fee, per section" value={fee(b.fees.examSection, "Not stated")} />
                  {india && j.testsInIndia && <Row label="India testing fee, per section (paid to NASBA)" value={money(INDIA_INTERNATIONAL_FEE_USD)} />}
                  {complete && (
                    <tr className="font-medium text-ink-950">
                      <th scope="row" className="py-3 pr-4 text-left font-medium">
                        Four sections passed first time{india && j.testsInIndia ? ", testing in India" : ""}
                      </th>
                      <td className="py-3 text-right tabular-nums">{india ? money(total) : usdExact(total)}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-ink-400">
              {india && `Rupee figures use ${USD_INR.source.split(" (")[0]} of ₹${USD_INR.rate} per dollar for ${formatIsoDate(USD_INR.asOf)}. `}
              {complete && "The total leaves out a foreign credential evaluation, retakes, any re-application fees and licensing fees."}
              {b.fees.note ? ` ${b.fees.note}` : ""} See the{" "}
              <Link href="/fees" className="underline">
                fee estimator
              </Link>
              .
            </p>
          </Section>

          <Section title="The license">
            <p>{b.licensureNote}</p>
            <PathwayLine j={j} />
            <p className="text-sm text-ink-400">
              A law taking effect does not mean the board&apos;s forms and rules are final. Experience must normally be verified by a licensed
              CPA{india ? "; ask the board how that works for experience gained in India" : ""}. See{" "}
              <Link href="/blog/cpa-three-licensure-pathways-explained" className="underline">
                the three licensure pathways explained
              </Link>
              .
            </p>
          </Section>

          {b.goodFit.length > 0 && (
            <Section title="Our reading for candidates educated in India">
              <p className="text-sm text-ink-400">This part is SimplyCPA&apos;s interpretation of the facts above, not the board&apos;s words.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-ink-950/10 p-4">
                  <p className="font-semibold text-signal-green">May suit you if</p>
                  <ul className="mt-2 flex list-disc flex-col gap-2 pl-5 text-sm">
                    {b.goodFit.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-ink-950/10 p-4">
                  <p className="font-semibold text-signal-red">Think twice if</p>
                  <ul className="mt-2 flex list-disc flex-col gap-2 pl-5 text-sm">
                    {b.thinkTwice.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Section>
          )}

          <Section title="Next steps">
            <ol className="flex list-decimal flex-col gap-2 pl-5">
              <li>
                Read{" "}
                <a href={b.source} target="_blank" rel="noopener noreferrer" className={link}>
                  the board&apos;s page
                </a>{" "}
                in full, including the forms it lists.
              </li>
              <li>
                Estimate where your education stands with the{" "}
                <Link href="/tools/cpa-eligibility-navigator" className={link}>
                  eligibility navigator
                </Link>
                .
              </li>
              <li>{india ? "Order a credential evaluation from an evaluator this board accepts." : "If you studied outside the US, order a credential evaluation from an evaluator this board accepts."}</li>
              <li>
                Plan your first section with the{" "}
                <Link href="/study-planner" className={link}>
                  study planner
                </Link>
                , and once you pass one, track your deadline with the{" "}
                <Link href="/tools/cpa-credit-window-calculator" className={link}>
                  credit window calculator
                </Link>
                .
              </li>
            </ol>
          </Section>

          <AboutSimplyCPA />
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <OtherBoards boards={others} />
          {complete && (
            <p className="mt-6 px-3 text-xs leading-relaxed text-ink-400">
              Total for four sections here: <span className="font-medium text-ink-800">{formatUsd(total)}</span>
            </p>
          )}
        </aside>
      </div>
    </Container>
  );
}

/** A jurisdiction whose NASBA page lists no requirements: say so, and give what we do know. */
function DirectBoardPage({ d }: { d: DirectBoard }) {
  const j = boardJurisdiction(d);
  const others = ALL_JURISDICTION_PAGES.filter((x) => x.slug !== d.slug);
  return (
    <Container className="py-12 sm:py-16">
      <JsonLd data={breadcrumbs(d.name, `${SITE_URL}/state-boards/${d.slug}`)} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <article className="min-w-0 max-w-3xl">
          <Breadcrumb name={d.name} />
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gold-700">State board</p>
          <h1 className="font-display text-4xl font-medium text-ink-950 text-balance">{d.name}: CPA Exam requirements</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-800">
            {d.name}&apos;s board publishes its own CPA Exam requirements and takes applications directly. Its page at NASBA covers only the
            application steps, so we don&apos;t summarize requirements here yet.
          </p>
          <p className="mt-3 text-sm text-ink-400">
            <a href={d.source} target="_blank" rel="noopener noreferrer" className={link}>
              {d.name}&apos;s page at nasba.org
            </a>{" "}
            read on {formatIsoDate(MORE_BOARDS_READ)}. It links to the board&apos;s own website.
          </p>
          {d.note && <div className="mt-6 rounded-lg border border-signal-amber/40 bg-signal-amber/10 p-4 text-sm text-ink-800">{d.note}</div>}

          <Section title="What we can tell you">
            <PathwayLine j={j} />
            <p>
              <strong>Testing outside the US:</strong>{" "}
              {j.testsInIndia ? "NASBA lists this board as taking part in international testing." : "NASBA lists this board as not taking part in international testing."}
            </p>
            <p>
              <strong>How applying works:</strong> you apply through the board. Once it approves you, you pay the exam fees through NASBA&apos;s
              CPA Portal and receive a Notice to Schedule (NTS) to book your sections. See{" "}
              <Link href="/blog/cpa-notice-to-schedule-nts-explained" className={link}>
                the NTS explained
              </Link>
              .
            </p>
          </Section>

          <Section title="Next steps">
            <ol className="flex list-decimal flex-col gap-2 pl-5">
              <li>Open the board&apos;s website from NASBA&apos;s page and read its education, residency and Social Security number rules.</li>
              <li>
                Compare with the boards we have summarized on the{" "}
                <Link href="/state-boards" className={link}>
                  state boards page
                </Link>
                .
              </li>
              <li>
                Read{" "}
                <Link href="/blog/how-long-does-it-take-to-become-a-cpa" className={link}>
                  how long it takes to become a CPA
                </Link>{" "}
                and plan with the{" "}
                <Link href="/study-planner" className={link}>
                  study planner
                </Link>
                .
              </li>
            </ol>
          </Section>
          <AboutSimplyCPA />
        </article>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <OtherBoards boards={others} />
        </aside>
      </div>
    </Container>
  );
}

function breadcrumbs(name: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "State boards", item: `${SITE_URL}/state-boards` },
      { "@type": "ListItem", position: 3, name, item: url },
    ],
  };
}

function Breadcrumb({ name }: { name: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs text-ink-400">
      <Link href="/" className="hover:text-ink-950">
        Home
      </Link>
      <span aria-hidden>/</span>
      <Link href="/state-boards" className="hover:text-ink-950">
        State boards
      </Link>
      <span aria-hidden>/</span>
      <span>{name}</span>
    </nav>
  );
}

function PathwayLine({ j }: { j: Jurisdiction }) {
  const status = pathwayStatus(j, todayIst());
  return (
    <p>
      <strong>120-hour pathway:</strong>{" "}
      {status === "in-effect" && `NASBA's list shows a new licensure pathway law in effect here since ${formatIsoDate(j.pathwayEffective as string)}.`}
      {status === "upcoming" && `NASBA's list shows a new licensure pathway law taking effect here on ${formatIsoDate(j.pathwayEffective as string)}.`}
      {status === "listed" && "NASBA's list shows a new licensure pathway law here, with no effective date published."}
      {status === "none" && "This jurisdiction is not on NASBA's list of new licensure pathway laws."}{" "}
      <span className="text-ink-400">
        (
        <a href={PATHWAYS_SOURCE} target="_blank" rel="noopener noreferrer" className="underline">
          NASBA list
        </a>
        , current as of {formatIsoDate(PATHWAYS_SOURCE_AS_OF)}.)
      </span>
    </p>
  );
}

function OtherBoards({ boards }: { boards: { slug: string; name: string }[] }) {
  return (
    <>
      <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">Other jurisdictions</p>
      <ul className="mt-3 flex max-h-[50vh] flex-col gap-1 overflow-y-auto pr-1 text-sm">
        {boards.map((o) => (
          <li key={o.slug}>
            <Link href={`/state-boards/${o.slug}`} prefetch={false} className="block rounded-md px-3 py-1.5 text-ink-800 hover:bg-ink-950/5 hover:text-ink-950">
              {o.name}
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/state-boards" className="mt-4 inline-block px-3 text-sm font-medium text-gold-700 underline underline-offset-2">
        Compare all boards
      </Link>
    </>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-paper-50 p-4">
      <dt className="text-xs uppercase tracking-wider text-ink-400">{label}</dt>
      <dd className="mt-1 text-sm leading-relaxed text-ink-950">{value}</dd>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-medium text-ink-950">{title}</h2>
      <div className="mt-3 flex min-w-0 flex-col gap-3 leading-relaxed text-ink-800">{children}</div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <tr>
      <th scope="row" className="py-2.5 pr-4 text-left font-normal text-ink-800">
        {label}
      </th>
      <td className="py-2.5 text-right tabular-nums text-ink-950">{value}</td>
    </tr>
  );
}
