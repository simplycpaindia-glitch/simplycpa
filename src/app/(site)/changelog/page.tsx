import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { CONTACT_EMAIL, SITE_URL } from "@/lib/site";

const PATH = "/changelog";

export const metadata: Metadata = {
  title: "Changelog and Corrections",
  description: "What changed on SimplyCPA and when: new features, new content, and corrections to study material and questions.",
  alternates: { canonical: PATH },
};

type Entry = { date: string; kind: "Feature" | "Content" | "Correction"; text: React.ReactNode };

/** Newest first. Add a "Correction" entry whenever a reported error is fixed. */
const ENTRIES: Entry[] = [
  { date: "2026-12-21", kind: "Feature", text: <>Full <Link href="/exam-simulator">CPA Exam simulators</Link> for all six sections, with a 2027 study planner that flags the July 1–11 testing blackout.</> },
  { date: "2026-12-06", kind: "Content", text: <>Every topic page now ends with common exam traps, related topics and where the rules live, many with worked journal entries. Every simulation shows a step-by-step approach after you check your answers.</> },
  { date: "2026-12-06", kind: "Feature", text: <>Readiness estimate on <Link href="/dashboard">Your progress</Link>, weighted by the exam blueprint, and a 20-question &ldquo;practice my weak areas&rdquo; set for each section.</> },
  { date: "2026-12-06", kind: "Feature", text: <>Topic pages can now read the notes aloud with your browser&apos;s own voice.</> },
  { date: "2026-12-06", kind: "Feature", text: <>Pages you have opened stay readable offline, and the site can be installed on your phone&apos;s home screen.</> },
  { date: "2026-12-06", kind: "Feature", text: <>Research simulations link to the free official sources.</> },
  { date: "2026-12-06", kind: "Content", text: <>New <Link href="/exam-day-guide">exam-day guide</Link> for candidates sitting at Indian Prometric centers.</> },
  { date: "2026-12-04", kind: "Feature", text: <>Simulations open in an exam-style workspace: exhibits on tabs, an optional timer, a calculator and a scratch spreadsheet, with credit for each correct answer.</> },
  { date: "2026-12-04", kind: "Feature", text: <>Tutor mode for practice questions: check each answer as you go, with why each option is right or wrong.</> },
  { date: "2026-12-04", kind: "Correction", text: <>Spelling standardized to US English across the site, to match the exam. Two duplicate Pulse stories were removed.</> },
  { date: "2026-11-30", kind: "Feature", text: <>Glossary terms linked from topic pages, flashcards, and five more calculators.</> },
  { date: "2026-11-29", kind: "Content", text: <>CPA requirements for all 55 jurisdictions on the <Link href="/state-boards">state board pages</Link>.</> },
  { date: "2026-11-29", kind: "Feature", text: <>Progress, the mistake book and saved topics are kept in your browser, with no account needed.</> },
  { date: "2026-11-18", kind: "Content", text: <>500 more practice questions across all six sections.</> },
];

const TONE: Record<Entry["kind"], string> = {
  Feature: "bg-ink-950/5 text-ink-800",
  Content: "bg-gold-500/15 text-gold-700",
  Correction: "bg-signal-red/10 text-signal-red",
};

export default function ChangelogPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Changelog and corrections",
    url: `${SITE_URL}${PATH}`,
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
  return (
    <Container className="max-w-2xl py-16">
      <JsonLd data={jsonLd} />
      <h1 className="font-display text-3xl font-medium">Changelog and corrections</h1>
      <p className="mt-3 leading-relaxed text-ink-800">
        What changed on SimplyCPA, newest first. When a reader reports an error in a note or a question and we fix it, the
        correction is listed here. Found one? Use &ldquo;Report an issue&rdquo; under any answer explanation, or email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2">{CONTACT_EMAIL}</a>. See also our{" "}
        <Link href="/editorial-standards" className="underline underline-offset-2">editorial standards</Link>.
      </p>
      <ol className="mt-10 flex flex-col divide-y divide-ink-950/10 border-y border-ink-950/10">
        {ENTRIES.map((e, i) => (
          <li key={i} className="grid gap-1 py-4 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
            <div className="flex items-center gap-2 sm:flex-col sm:items-start">
              <time dateTime={e.date} className="text-sm text-ink-400">
                {new Date(`${e.date}T00:00:00+05:30`).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" })}
              </time>
              <span className={`rounded px-1.5 py-0.5 text-[11px] font-medium ${TONE[e.kind]}`}>{e.kind}</span>
            </div>
            <p className="text-sm leading-relaxed text-ink-800 [&_a]:underline [&_a]:underline-offset-2">{e.text}</p>
          </li>
        ))}
      </ol>
    </Container>
  );
}
