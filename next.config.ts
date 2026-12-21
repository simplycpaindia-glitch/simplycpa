import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";

const nextConfig: NextConfig = {
  env: {
    // Baked in at build time. Netlify sets CONTEXT ("production", "deploy-preview",
    // "branch-deploy") during the build only, so it is captured here for server code
    // (IndexNow pings run on the live site only).
    DEPLOY_CONTEXT: process.env.CONTEXT ?? "",
  },
  async redirects() {
    // CPA Radar became The CPA Pulse. In-page anchors (#update-…) survive the redirect.
    return [
      { source: "/radar", destination: "/pulse", permanent: true },
      // The icon is generated (src/app/icon.tsx) at /icon; browsers and crawlers still ask for /favicon.ico.
      { source: "/favicon.ico", destination: "/icon", permanent: true },
      // The study wall, sign-in and moderation are back (src/lib/community, Supabase only).
      // These old paths have new homes. Temporary redirects, so they can change again later.
      { source: "/register", destination: "/login", permanent: false },
      { source: "/community", destination: "/what-i-studied", permanent: false },
      { source: "/admin", destination: "/admin/moderation", permanent: false },
      { source: "/admin/journal", destination: "/admin/moderation", permanent: false },
      { source: "/admin/comments", destination: "/admin/moderation", permanent: false },
      // Consolidated by the December 2026 SEO package. 301 so the old URL passes its signals on.
      { source: "/blog/us-cpa-exam-centres-in-india-booking", destination: "/cpa-exam-centres-india", statusCode: 301 },
      { source: "/blog/how-much-does-us-cpa-cost-for-indian-student", destination: "/us-cpa-fees-in-inr", statusCode: 301 },
      { source: "/blog/cpa-vs-ca-what-actually-matters", destination: "/ca-vs-cpa", statusCode: 301 },
      // Score-release dates and India exam-cost articles consolidated onto the canonical hubs.
      { source: "/blog/cpa-exam-score-release-dates-2026-2027", destination: "/cpa-score-release-dates", statusCode: 301 },
      { source: "/blog/cpa-exam-cost-2026", destination: "/us-cpa-fees-in-inr", statusCode: 301 },
      // Overlapping 2027 exam-change guides consolidated onto the standing overview.
      { source: "/blog/us-cpa-exam-changes-2027-whats-new", destination: "/blog/cpa-exam-changes-2027", statusCode: 301 },
    ];
  },
};

const sentryAuthToken = process.env.SENTRY_AUTH_TOKEN;

export default withSentryConfig(nextConfig, {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  authToken: sentryAuthToken,
  silent: true,
  telemetry: false,
  widenClientFileUpload: false,
  // Source maps upload only when a token is present, so local and Netlify builds
  // stay quiet when Sentry is not configured.
  sourcemaps: {
    disable: !sentryAuthToken,
  },
  errorHandler: (error) => {
    console.warn("Sentry build warning:", error);
  },
});

