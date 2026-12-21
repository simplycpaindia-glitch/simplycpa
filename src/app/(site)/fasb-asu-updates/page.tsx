import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Container";
import { Tabs } from "@/components/ui/Tabs";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedTrackers, SourceNote } from "@/components/trackers/TrackerParts";
import { SITE_URL } from "@/lib/site";
import { formatIsoDate } from "@/lib/utils";
import {
  AICPA_WHAT_IS_TESTED,
  ASU_CHECKED,
  ASUS_2025,
  ASUS_2026,
  FASB_ASU_LIST,
  FASB_EFFECTIVE_DATES,
  FASB_PROPOSALS,
  GASB_PRONOUNCEMENTS,
  GASB_STATEMENTS,
  asuCalendar,
  type Asu,
} from "@/lib/trackers/asu";

const PATH = "/fasb-asu-updates";
const TITLE = "FASB ASU Updates 2025–2026: Every New Standard, Effective Date and CPA Exam Impact";
const DESCRIPTION =
  "All 15 FASB Accounting Standards Updates issued in 2025 and 2026, in plain English: what each changes, when it takes effect for public and private companies, and which CPA section it affects. Plus GASB Statements 103–105 and open FASB proposals.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "website" },
};

const FAQS = [
  {
    q: "What is an Accounting Standards Update (ASU)?",
    a: "An ASU is the document the Financial Accounting Standards Board (FASB) issues to change the FASB Accounting Standards Codification, the source of US GAAP. Each ASU explains what changes, why, and when it takes effect. ASUs are numbered by year and sequence, so ASU 2025-06 was the sixth update issued in 2025.",
  },
  {
    q: "How many ASUs did FASB issue in 2025 and 2026?",
    a: `FASB issued ${ASUS_2025.length} ASUs in 2025 (2025-01 to 2025-12) and ${ASUS_2026.length} so far in 2026 (2026-01 to 2026-03), as listed on its Accounting Standards Updates Issued page on ${formatIsoDate(ASU_CHECKED)}.`,
  },
  {
    q: "When is a new ASU tested on the CPA Exam?",
    a: "The AICPA decides when a new pronouncement becomes eligible for testing under its published CPA Exam Policy on New Pronouncements, available on its 'What is tested on the CPA Exam' page. Read that policy, and check your review course, before you study an update that is not yet effective.",
  },
  {
    q: "What is a public business entity?",
    a: "A public business entity (PBE) is, broadly, a business that files or furnishes financial statements with the SEC or whose securities trade on an exchange or over the counter. Many ASUs take effect for PBEs a year earlier than for private companies and not-for-profits.",
  },
  {
    q: "Which new standards take effect in 2027?",
    a: "For a calendar-year public business entity, nine updates take effect in 2027 annual statements, including expense disaggregation (ASU 2024-03 with 2025-01), hedge accounting improvements (2025-09), purchased loans (2025-08) and paid-in-kind dividends (2026-01). The calendar tab lists them all.",
  },
];

function SectionBadges({ sections }: { sections: Asu["sections"] }) {
  return (
    <span className="flex flex-wrap gap-1">
      {sections.map((s) => (
        <Badge key={s} tone="gold">
          {s}
        </Badge>
      ))}
    </span>
  );
}

function AsuCard({ asu }: { asu: Asu }) {
  return (
    <article id={`asu-${asu.id}`} className="scroll-mt-24 rounded-2xl border border-ink-950/10 bg-paper-50 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-sm font-semibold text-gold-700">ASU {asu.id}</p>
        <SectionBadges sections={asu.sections} />
      </div>
      <h3 className="mt-1 font-display text-lg font-medium leading-snug text-ink-950">{asu.title}</h3>
      <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-[8rem_1fr]">
        <dt className="font-medium text-ink-400">Issued</dt>
        <dd className="text-ink-800">{asu.issued}</dd>
        <dt className="font-medium text-ink-400">Effective</dt>
        <dd className="text-ink-800">{asu.effective}</dd>
        <dt className="font-medium text-ink-400">Early adoption</dt>
        <dd className="text-ink-800">{asu.earlyAdoption}</dd>
      </dl>
      <h4 className="mt-4 text-sm font-semibold text-ink-950">What changes</h4>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-ink-800">
        {asu.changes.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <p className="mt-3 rounded-lg bg-paper-100 p-3 text-sm text-ink-800">
        <strong>For the exam:</strong> {asu.examNote}
      </p>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        {asu.related.map((r) => (
          <Link key={r.href} href={r.href} className="font-medium text-ink-950 underline underline-offset-2">
            {r.label}
          </Link>
        ))}
        {asu.links.map((l) => (
          <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-ink-400 underline">
            {l.label}
            <ExternalLink className="size-3" aria-hidden />
          </a>
        ))}
      </div>
    </article>
  );
}

function AsuList({ asus, intro }: { asus: Asu[]; intro: string }) {
  return (
    <div>
      <p className="max-w-3xl text-ink-800">{intro}</p>
      <nav aria-label="Jump to an update" className="mt-4 flex flex-wrap gap-2">
        {asus.map((a) => (
          <a key={a.id} href={`#asu-${a.id}`} className="rounded-full border border-ink-950/10 px-3 py-1 font-mono text-xs hover:border-gold-400">
            {a.id}
          </a>
        ))}
      </nav>
      <div className="mt-6 grid gap-4">
        {asus.map((a) => (
          <AsuCard key={a.id} asu={a} />
        ))}
      </div>
    </div>
  );
}

function CalendarView() {
  const calendar = asuCalendar();
  return (
    <div className="max-w-3xl">
      <p className="text-ink-800">
        The first calendar year each update applies to annual financial statements of a company whose fiscal year is the calendar
        year. Where public business entities and other entities differ, the update appears in both years. Fiscal years that start on
        another date move accordingly; check the update itself.
      </p>
      {calendar.map((y) => (
        <section key={y.year} className="mt-8">
          <h3 className="font-display text-xl font-medium text-ink-950">{y.year}</h3>
          <div tabIndex={0} role="region" aria-label={`FASB ASU updates first effective in ${y.year}`} className="mt-2 relative overflow-x-auto">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Updates first effective in {y.year}</caption>
              <thead className="border-b border-ink-950/15 text-xs uppercase tracking-wide text-ink-400">
                <tr>
                  <th scope="col" className="py-2 pr-3 font-medium">ASU</th>
                  <th scope="col" className="py-2 pr-3 font-medium">Subject</th>
                  <th scope="col" className="py-2 font-medium">Applies to</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-950/10">
                {y.items.map((i) => (
                  <tr key={`${y.year}-${i.id}-${i.who}`}>
                    <td className="py-2 pr-3 font-mono font-semibold text-ink-950">{i.id}</td>
                    <td className="py-2 pr-3 text-ink-800">{i.title}</td>
                    <td className="py-2 text-ink-800">{i.who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}

function GasbView() {
  return (
    <div className="max-w-3xl">
      <p className="text-ink-800">
        The Governmental Accounting Standards Board (GASB) sets accounting standards for US state and local governments. Governmental
        accounting is tested in FAR and BAR. These three Statements are taking effect now.
      </p>
      <div className="mt-6 grid gap-4">
        {GASB_STATEMENTS.map((s) => (
          <article key={s.no} className="rounded-2xl border border-ink-950/10 bg-paper-50 p-5">
            <p className="font-mono text-sm font-semibold text-gold-700">GASB Statement No. {s.no}</p>
            <h3 className="mt-1 font-display text-lg font-medium text-ink-950">{s.title}</h3>
            <p className="mt-2 text-sm text-ink-800">
              <strong>Issued:</strong> {s.issued}. <strong>Effective:</strong> {s.effective}
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-800">
              {s.changes.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-0.5 text-sm text-ink-400 underline">
              GASB summary of Statement {s.no}
              <ExternalLink className="size-3" aria-hidden />
            </a>
          </article>
        ))}
      </div>
      <p className="mt-6 text-sm text-ink-800">
        Study next: <Link href="/blog/gasb-statements-103-104-105-explained" className="underline">GASB 103, 104 and 105 explained</Link>,{" "}
        <Link href="/cpa/far/governmental-accounting" className="underline">FAR governmental accounting</Link> and{" "}
        <Link href="/cpa/bar/government-wide-financial-statements" className="underline">BAR government-wide statements</Link>.
      </p>
    </div>
  );
}

function ProposalsView() {
  return (
    <div className="max-w-3xl">
      <p className="text-ink-800">
        Exposure drafts FASB published in 2026. A proposal is not GAAP and is not tested; it shows where the rules are heading. Comment
        dates are shown where FASB&apos;s release gives them.
      </p>
      <div tabIndex={0} role="region" aria-label="FASB proposals published in 2026" className="mt-4 relative overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">FASB proposals published in 2026</caption>
          <thead className="border-b border-ink-950/15 text-xs uppercase tracking-wide text-ink-400">
            <tr>
              <th scope="col" className="py-2 pr-3 font-medium">Proposal</th>
              <th scope="col" className="py-2 pr-3 font-medium">Published</th>
              <th scope="col" className="py-2 font-medium">What it would do</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-950/10 align-top">
            {FASB_PROPOSALS.map((p) => (
              <tr key={p.topic}>
                <td className="py-2 pr-3 font-medium text-ink-950">
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="underline">
                    {p.topic}
                  </a>
                  {p.href && (
                    <Link href={p.href} className="mt-1 block text-xs font-normal text-gold-700 underline">
                      Our story
                    </Link>
                  )}
                </td>
                <td className="whitespace-nowrap py-2 pr-3 text-ink-800">
                  {formatIsoDate(p.published)}
                  {p.commentsBy && <span className="block text-xs text-ink-400">Comments by {formatIsoDate(p.commentsBy)}</span>}
                </td>
                <td className="py-2 text-ink-800">{p.what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function AsuTrackerPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: TITLE,
      description: DESCRIPTION,
      url: `${SITE_URL}${PATH}`,
      dateModified: ASU_CHECKED,
      isBasedOn: [FASB_ASU_LIST, FASB_EFFECTIVE_DATES, GASB_PRONOUNCEMENTS],
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "FASB Accounting Standards Updates issued in 2025 and 2026",
      itemListElement: [...ASUS_2026, ...ASUS_2025].map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `ASU ${a.id}: ${a.title}`,
        url: `${SITE_URL}${PATH}#asu-${a.id}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "FASB ASU updates", item: `${SITE_URL}${PATH}` },
      ],
    },
  ];

  return (
    <Container className="py-16">
      <JsonLd data={jsonLd} />
      <SectionHeading
        as="h1"
        eyebrow="CPA tracker"
        title="FASB ASU updates 2025–2026"
        description="Every Accounting Standards Update FASB issued in 2025 and 2026, what it changes, when it takes effect, and where it sits in the CPA Exam."
      />
      <SourceNote
        sources={[
          { label: "FASB: Accounting Standards Updates Issued", url: FASB_ASU_LIST },
          { label: "FASB: Effective Dates", url: FASB_EFFECTIVE_DATES },
        ]}
        checked={ASU_CHECKED}
      >
        Summaries are ours, written from FASB&apos;s own news releases. The AICPA decides when a new standard is tested: see its{" "}
        <a href={AICPA_WHAT_IS_TESTED} target="_blank" rel="noopener noreferrer" className="underline">
          policy on new pronouncements
        </a>
        .
      </SourceNote>

      <div className="mt-10">
        <Tabs
          keepMounted
          defaultTab="asu-2026"
          tabs={[
            {
              id: "asu-2026",
              label: `2026 (${ASUS_2026.length})`,
              content: (
                <AsuList
                  asus={ASUS_2026}
                  intro="Three updates so far in 2026: a measurement rule for paid-in-kind dividends, a new Topic for environmental credits, and a fair value exception for investment companies."
                />
              ),
            },
            {
              id: "asu-2025",
              label: `2025 (${ASUS_2025.length})`,
              content: (
                <AsuList
                  asus={ASUS_2025}
                  intro="Twelve updates in 2025, including the first US GAAP standard on government grants, a rewrite of internal-use software capitalization, and changes to hedge accounting and credit losses."
                />
              ),
            },
            { id: "calendar", label: "Effective-date calendar", content: <CalendarView /> },
            { id: "gasb", label: "GASB 103–105", content: <GasbView /> },
            { id: "proposals", label: "Open proposals", content: <ProposalsView /> },
          ]}
        />
      </div>

      <section className="mt-14 max-w-3xl">
        <h2 className="font-display text-2xl font-medium text-ink-950">Questions about ASUs</h2>
        <dl className="mt-4 space-y-5">
          {FAQS.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold text-ink-950">{f.q}</dt>
              <dd className="mt-1 text-ink-800">{f.a}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-ink-800">
          Read next: <Link href="/blog/fasb-asu-2025-2026-cpa-candidates-guide" className="underline">which 2025–2026 ASUs matter for the CPA Exam</Link>{" "}
          and <Link href="/pulse" className="underline">the CPA Pulse</Link> for new standards as they are issued.
        </p>
      </section>

      <RelatedTrackers current={PATH} />
    </Container>
  );
}
