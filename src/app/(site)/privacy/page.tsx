import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "SimplyCPA has no accounts and stores no personal data about you. What your browser keeps, and who hosts the site.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <Container className="max-w-2xl py-16 prose-cpa">
      <h1 className="font-display text-3xl font-medium mb-6">Privacy Policy</h1>
      <p className="text-sm text-ink-400">Last updated 29 November 2026.</p>

      <h2>No accounts, no personal data</h2>
      <p>
        SimplyCPA does not have accounts, sign-in or a community wall. You can read every page and use every tool without
        telling us who you are, and we do not collect your name, email address or any other personal details.
      </p>

      <h2>Practice answers</h2>
      <p>
        When you submit an answer to a practice question, mock or simulation, it is sent to our server to be marked and the
        result is sent back to you. Our server does not save answers or link them to you.
      </p>

      <h2>What your browser keeps</h2>
      <p>
        Some tools save your settings and work in your own browser&apos;s local storage, so they are still there when you
        come back on the same device: light or dark theme, reading text size, a mock or simulation you are part-way
        through, your study plan and exam dates, and your progress: topics you mark as studied or save, the answers you
        give (for your mistake book and accuracy) and your Question of the Day streak. This stays on your device and is never sent to us. Clearing your
        browser&apos;s site data removes it.
      </p>

      <h2>Cookies and tracking</h2>
      <p>We do not use cookies, analytics or third-party advertising trackers.</p>

      <h2>Hosting</h2>
      <p>
        The site is hosted by Netlify. Like any web host, Netlify processes your IP address and browser details to deliver
        pages and protect the site from abuse, and may keep them briefly in server logs.
      </p>

      <h2>If you had an account before</h2>
      <p>
        SimplyCPA used to offer accounts and a study wall. If you had an account and want to know what was stored, or want it
        deleted, write to us through the <Link href="/contact">contact page</Link>.
      </p>
      <p>We process personal data in line with India&apos;s Digital Personal Data Protection Act, 2023.</p>
    </Container>
  );
}
