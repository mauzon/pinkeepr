/** Public London demo Worker (travel-demo only). Not used by default wrangler.jsonc forks. */

export interface DemoHostEnv {
  ASSETS: Fetcher;
  /** Canonical hostname, e.g. demo.pinkeepr.com */
  SITE_CANONICAL_HOST?: string;
  /** Comma-separated legacy hosts that 301 to the canonical host */
  REDIRECT_HOSTS?: string;
}

export function parseRedirectHosts(raw: string | undefined): Set<string> {
  const hosts = new Set<string>();
  if (!raw) return hosts;
  for (const part of raw.split(",")) {
    const h = part.trim().toLowerCase();
    if (h) hosts.add(h);
  }
  return hosts;
}

function isLocalHost(hostname: string): boolean {
  const h = hostname.toLowerCase();
  return h === "localhost" || h === "127.0.0.1" || h === "::1" || h === "[::1]";
}

export function shouldRedirectToCanonical(
  hostname: string,
  canonicalHost: string,
  legacyHosts: Set<string>,
): boolean {
  if (isLocalHost(hostname)) return false;
  const canonical = canonicalHost.trim().toLowerCase();
  if (!canonical) return false;
  const host = hostname.toLowerCase();
  if (host === canonical) return false;
  return legacyHosts.has(host);
}

export function canonicalRedirectUrl(requestUrl: string, canonicalHost: string): string {
  const url = new URL(requestUrl);
  url.protocol = "https:";
  url.hostname = canonicalHost.trim().toLowerCase();
  return url.toString();
}

export default {
  async fetch(request: Request, env: DemoHostEnv): Promise<Response> {
    const url = new URL(request.url);
    const legacy = parseRedirectHosts(env.REDIRECT_HOSTS);
    const canonical = env.SITE_CANONICAL_HOST?.trim() ?? "";
    if (shouldRedirectToCanonical(url.hostname, canonical, legacy)) {
      return Response.redirect(canonicalRedirectUrl(request.url, canonical), 301);
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<DemoHostEnv>;