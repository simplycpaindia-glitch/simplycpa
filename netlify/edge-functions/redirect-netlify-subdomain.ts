/**
 * 301 every path on the default Netlify host to the same path on the canonical site.
 *
 * The Next.js runtime registers a catch-all server function (`path: "/*"`), and
 * Netlify serves cached HTML before CDN redirects. A host-scoped edge function
 * runs first, and only when the Host header is exactly simplycpa.netlify.app, so
 * www.simplycpa.in, the apex domain, and deploy-preview hosts never invoke it.
 */

const DUPLICATE_HOST = "simplycpa.netlify.app";
const CANONICAL_ORIGIN = "https://www.simplycpa.in";

export function redirectTarget(requestUrl: string, hostHeader: string | null): string | null {
  const host = (hostHeader ?? "").split(":")[0].toLowerCase();
  if (host !== DUPLICATE_HOST) return null;
  const url = new URL(requestUrl);
  return new URL(`${url.pathname}${url.search}`, CANONICAL_ORIGIN).toString();
}

export default async function redirectNetlifySubdomain(request: Request): Promise<Response | undefined> {
  const location = redirectTarget(request.url, request.headers.get("host"));
  if (!location) return;
  return Response.redirect(location, 301);
}

export const config = {
  path: "/*",
  // Exact host only. An unanchored pattern would also match deploy-preview-*--simplycpa.netlify.app.
  header: { host: "^simplycpa\\.netlify\\.app$" },
  // A failure should leave the request on the existing site rather than an error page.
  onError: "bypass",
};
