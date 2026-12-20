import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How SimplyCPA uses Google Analytics, AdSense, optional Sentry and PostHog, what we keep if you join the study wall, and how to contact us about privacy.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <Container className="max-w-2xl py-16 prose-cpa">
      <h1 className="font-display text-3xl font-medium mb-6">Privacy Policy</h1>
      <p className="text-sm text-ink-400">Last updated 20 December 2026.</p>

      <h2>You don&apos;t need an account</h2>
      <p>
        You can read every page and use every tool, including progress tracking, without signing in or telling us who you
        are. An account is only needed to post on the study wall or join the discussions on topic pages.
      </p>

      <h2>If you create an account (study wall and discussions)</h2>
      <p>
        Sign-in uses Google or a one-time code sent to your email, through Supabase, which stores the community data for
        us. We keep:
      </p>
      <ul>
        <li>your email address (private: never shown to other members) and, if you use Google, the name Google shares;</li>
        <li>the public username you choose, and when you confirmed you are 18 or older and accepted the guidelines;</li>
        <li>whether you asked for occasional email updates (off unless you tick it);</li>
        <li>what you post on the study wall and in discussions, which posts you mark as helpful, reports you send, and a
          short excerpt of posts our automatic checks rejected (kept so moderators can spot abuse);</li>
        <li>moderation decisions about your posts or account.</li>
      </ul>
      <p>
        Your username and posts are public. Your email address is not. Supabase also sets sign-in cookies on our site so you
        stay signed in; they are used for nothing else. You can delete your posts at any time, and delete your whole account
        and everything above from <Link href="/account">your account page</Link>.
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

      <h2>Analytics, advertising and cookies</h2>
      <p>
        We use Google Tag Manager and Google Analytics 4 to measure traffic and engagement, such as which pages are read
        and which tools are used. Google may set cookies or similar identifiers for that measurement.
      </p>
      <p>
        We also use Google AdSense. Google and its partners use cookies to serve ads on this site, including personalized
        ads based on your visits to this and other websites. You can opt out of personalized advertising in{" "}
        <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">
          Google Ads Settings
        </a>
        . Google explains how it uses cookies for ads at{" "}
        <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">
          How Google uses cookies in advertising
        </a>
        .
      </p>
      <p>
        When error monitoring is enabled, Sentry receives technical error reports (such as a failed page load) so we can
        fix the site. When product analytics is enabled, PostHog records usage events such as page views. Neither tool is
        required to study, and both stay off unless their keys are set in the hosting environment.
      </p>
      <p>
        Cloudflare Web Analytics may load when a beacon token is configured. It is cookie-free and used only to count
        visits.
      </p>
      <p>
        Sign-in cookies are set only when you sign in to the study wall. You can block or delete cookies in your browser;
        ads and some measurement may still run in a more limited form.
      </p>

      <h2>Your rights, retention and contact</h2>
      <p>
        You can ask what personal data we hold about a study-wall account, ask us to correct it, or ask us to delete it.
        Account deletion is available from <Link href="/account">your account page</Link>. Community posts stay until you
        or a moderator delete them. Host and analytics providers keep their own logs for the periods in their policies.
        Browser storage stays on your device until you clear it.
      </p>
      <p>
        For privacy questions, write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use the <Link href="/contact">contact page</Link>.
      </p>

      <h2>Hosting</h2>
      <p>
        The site is hosted by Netlify, and community data is stored by Supabase. Like any web host, they process your IP
        address and browser details to deliver pages and protect the service from abuse, and may keep them briefly in
        server logs.
      </p>

      <h2>Accounts from before November 2026</h2>
      <p>
        Accounts from SimplyCPA&apos;s earlier study wall were not carried over. If you had one and want to know what was
        stored, or want it deleted, write to us through the <Link href="/contact">contact page</Link>.
      </p>
      <p>We process personal data in line with India&apos;s Digital Personal Data Protection Act, 2023.</p>
    </Container>
  );
}
