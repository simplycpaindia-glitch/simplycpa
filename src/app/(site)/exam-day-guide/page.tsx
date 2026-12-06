import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";

const PATH = "/exam-day-guide";
const UPDATED = "6 December 2026";

export const metadata: Metadata = {
  title: "US CPA Exam Day Guide for Candidates in India",
  description:
    "The last week before your CPA section, the night before, and test day at an Indian Prometric center: what to bring, timing your testlets, the standard break, and what happens after.",
  alternates: { canonical: PATH },
  openGraph: { type: "article", url: PATH, siteName: "SimplyCPA", title: "US CPA Exam Day Guide for Candidates in India" },
};

const LAST_WEEK = [
  <>Stop learning new topics. Spend the week on <Link href="/quick-sheets">quick sheets</Link>, your <Link href="/dashboard/mistakes">mistake book</Link> and your weakest areas.</>,
  <>Take one timed <Link href="/mock-exam">full mock</Link> early in the week at the same time of day as your appointment, then review every wrong answer.</>,
  <>Use <Link href="/dashboard">Your progress</Link> for a final review of each section: weakest topics first, with a 20-question weak-area set.</>,
  <>Re-read your Notice to Schedule (NTS) and Prometric confirmation: the section, the date, the reporting time and the center address.</>,
  <>Check that the name on your passport matches the name on your NTS exactly. If it doesn&apos;t, contact your board or NASBA now, not on test day.</>,
  <>Plan the journey: Indian city traffic is unpredictable, so do a trial run to the center at the same time of day if you can.</>,
];

const NIGHT_BEFORE = [
  "Pack your passport (the original, valid and unexpired) and your appointment confirmation.",
  "Light revision only: one quick sheet per weak topic, then stop. Sleep matters more than one more chapter.",
  "Lay out comfortable layers. Test rooms are often air-conditioned and cold, and you can't take bags in with you.",
  "Set two alarms and leave extra time for traffic, monsoon rain or a late cab.",
];

const TEST_DAY = [
  { h: "Arrive early", p: "Aim to be at the center about 30 minutes before your appointment. Check-in includes ID checks, a photo and, at many centers, fingerprints. Arriving late can cost you the seat and the fee." },
  { h: "Lockers", p: "Phones, watches, wallets, bags and food go in a locker. You get a whiteboard or scratch materials at your desk, plus the on-screen calculator and spreadsheet." },
  { h: "Plan your time", p: "Each section is four hours of testing time across five testlets: two of multiple-choice questions, then three of task-based simulations. Set checkpoints before you start and glance at the clock at the end of each testlet, not every question." },
  { h: "Take the standard break", p: "A 15-minute standard break is offered after the third testlet and doesn't use your testing time. Take it: stand up, drink water, eat something small from your locker. Other breaks are allowed but the clock keeps running." },
  { h: "Simulations", p: "Read the question and the required answers before the exhibits, so you know what you're looking for. If a simulation is stuck, give your best partial answers and move on: every correct cell can earn credit." },
  { h: "Don't leave blanks", p: "There's no penalty for a wrong answer, so answer every question before you submit a testlet. You can't go back once a testlet is submitted." },
];

export default function ExamDayGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "US CPA Exam Day Guide for Candidates in India",
    url: `${SITE_URL}${PATH}`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${PATH}` },
    author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "SimplyCPA", url: SITE_URL },
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "SimplyCPA", url: SITE_URL },
    dateModified: "2026-12-06",
    inLanguage: "en",
  };

  return (
    <Container className="max-w-2xl py-16 prose-cpa">
      <JsonLd data={jsonLd} />
      <h1 className="font-display text-3xl font-medium mb-2">US CPA Exam day guide for candidates in India</h1>
      <p className="text-sm text-ink-400">By SimplyCPA · Last updated {UPDATED}.</p>
      <p>
        You&apos;ve done the studying. This guide covers the part nobody teaches: the last week, the night before, and the
        four hours at an Indian Prometric center. Rules can change, so confirm anything important in your Notice to
        Schedule and with Prometric and NASBA before you go. For booking and the list of cities, see{" "}
        <Link href="/cpa-exam-centres-india">CPA exam centers in India</Link>.
      </p>

      <h2>The last week: final review</h2>
      <ul>
        {LAST_WEEK.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      <h2>The night before</h2>
      <ul>
        {NIGHT_BEFORE.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2>On test day</h2>
      {TEST_DAY.map((s) => (
        <div key={s.h}>
          <h3>{s.h}</h3>
          <p>{s.p}</p>
        </div>
      ))}

      <h2>Time zones and scores</h2>
      <p>
        Score release dates are announced in US Eastern time, which is 9.5 or 10.5 hours behind India depending on US
        daylight saving, so check the release time against Indian time before you start refreshing. See{" "}
        <Link href="/cpa-score-release-dates">CPA score release dates</Link>.
      </p>

      <h2>After the exam</h2>
      <p>
        You won&apos;t get a score at the center. Write down which topics felt weak while they&apos;re fresh: if you need a
        retake, that list is your starting point. Then rest for a day before starting the next section.
      </p>
    </Container>
  );
}
