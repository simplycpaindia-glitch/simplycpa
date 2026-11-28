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
    return [{ source: "/radar", destination: "/pulse", permanent: true }];
  },
};

export default nextConfig;
