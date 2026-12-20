import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact SimplyCPA about editorial corrections, exam updates, partnerships or technical issues. We aim to reply within a few working days.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Container className="max-w-2xl py-16 prose-cpa">
      <h1 className="font-display text-3xl font-medium mb-6">Contact</h1>
      <p>
        SimplyCPA is a free study library for Indian candidates preparing for the US CPA Exam. Write to us if something on
        the site is wrong, outdated or hard to use.
      </p>

      <h2>What you can write about</h2>
      <ul>
        <li>
          <strong>Editorial corrections and fact checks.</strong> A fee, date, eligibility rule or study note that does
          not match the official source.
        </li>
        <li>
          <strong>Exam updates.</strong> A NASBA, AICPA or Prometric change that a tracker or article has not caught yet.
        </li>
        <li>
          <strong>Partnerships.</strong> Educational collaborations that help Indian CPA candidates, without paid placement
          of exam answers or review-course rankings.
        </li>
        <li>
          <strong>Technical issues.</strong> A broken page, a tool that will not calculate, or a practice question that
          will not submit.
        </li>
      </ul>

      <h2>Email and response time</h2>
      <p>
        Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We aim to reply within three to five working days.
        Corrections that affect exam accuracy are handled first. Please include the page URL and, if you can, the official
        source that disagrees with our text.
      </p>

      <h2>What we cannot do</h2>
      <p>
        SimplyCPA is an independent educational resource. It is not affiliated with, endorsed by, or officially connected
        to the AICPA, NASBA, Prometric or ICAI. We cannot provide a formal state-board credit evaluation, issue a Notice
        to Schedule, book a Prometric seat, or tell you that a particular board will accept your transcripts. Those
        decisions belong to the evaluator and the board you apply to.
      </p>

      <h2>More about the site</h2>
      <ul>
        <li>
          <Link href="/about">About SimplyCPA</Link>
        </li>
        <li>
          <Link href="/editorial-standards">Editorial standards</Link>
        </li>
        <li>
          <Link href="/faq">Frequently asked questions</Link>
        </li>
      </ul>
    </Container>
  );
}
