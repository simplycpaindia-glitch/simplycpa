import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import { themeInitScript } from "@/lib/theme";
import { SITE_URL } from "@/lib/site";
import { ServiceWorkerRegister } from "@/components/site/ServiceWorkerRegister";
import { PostHogProvider } from "@/components/analytics/PostHogProvider";

// Cloudflare Web Analytics (free, cookie-free). Loads only when the token is set in the build environment.
const CF_BEACON_TOKEN = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
  weight: "variable",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SimplyCPA — The Free US CPA Study Library",
    template: "%s · SimplyCPA",
  },
  description:
    "Free, exam-focused study material, revision notes, and practice questions for every US CPA section — organized topic by topic. No expensive coaching. No scattered PDFs. Just CPA.",
  openGraph: {
    type: "website",
    siteName: "SimplyCPA",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  appleWebApp: { title: "SimplyCPA", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#0F172A" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${newsreader.variable} h-full antialiased`}
      // data-theme is set by the script below before React hydrates.
      suppressHydrationWarning
    >
      <head>
        {/* Google tag (GTM-P32N6X2X). Plain <script>s first in <head>, as Google's install guide asks. */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-P32N6X2X" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());",
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* Not in metadata.alternates: each page's own alternates (canonical) would replace it. */}
        <link rel="alternate" type="application/rss+xml" title="SimplyCPA — articles and The CPA Pulse" href="/feed.xml" />
        {/* Google AdSense (site verification + ads). Plain <script> so it lands in <head> as AdSense expects. */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5850324193099189"
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-full flex-col overflow-x-clip bg-paper-50 text-ink-950">
        {/* First focusable element: lets keyboard and screen-reader users jump past the navigation. */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-md focus:bg-ink-950 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper-50"
        >
          Skip to main content
        </a>
        <PostHogProvider>
          {children}
          <ServiceWorkerRegister />
        </PostHogProvider>
        {CF_BEACON_TOKEN && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: CF_BEACON_TOKEN })}
          />
        )}
      </body>
    </html>
  );
}
