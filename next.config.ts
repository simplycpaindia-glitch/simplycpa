import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    // Baked in at build time. Netlify sets CONTEXT ("production", "deploy-preview",
    // "branch-deploy") during the build only, so it is captured here for server code
    // (IndexNow pings run on the live site only). VERCEL_ENV kept as a fallback.
    DEPLOY_CONTEXT: process.env.CONTEXT ?? process.env.VERCEL_ENV ?? "",
  },
  async redirects() {
    // CPA Radar became The CPA Pulse. In-page anchors (#update-…) survive the redirect.
    return [
      { source: "/radar", destination: "/pulse", permanent: true },
      // Accounts and the study wall were removed when the site went static. (The dashboard came
      // back as a browser-only progress page, so /dashboard is no longer redirected.)
      { source: "/login", destination: "/", permanent: true },
      { source: "/register", destination: "/start-here", permanent: true },
      { source: "/welcome", destination: "/start-here", permanent: true },
      { source: "/account", destination: "/", permanent: true },
      { source: "/community", destination: "/", permanent: true },
      { source: "/community-guidelines", destination: "/terms", permanent: true },
      { source: "/what-i-studied/:path*", destination: "/", permanent: true },
      { source: "/admin/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
