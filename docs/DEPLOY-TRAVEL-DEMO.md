# Official PinKeepr demo (`travel-demo`)

The public London demo is a **separate** Cloudflare Worker from the template default. Forks use `wrangler.jsonc` (static assets only, no custom domains). Only the `mauzon/pinkeepr` Workers Builds pipeline should deploy this file.

## Data and build

Demo content comes from the `demo/london` pack at build time (not committed under `data/cities/` in git):

```bash
npm run build:travel-demo
```

That runs `demo:london`, sets `PINKEEPR_SITE_ORIGIN=https://demo.pinkeepr.com` for absolute `rel=canonical` / hreflang URLs, then `npm run build`.

## Deploy

```bash
npx wrangler deploy -c wrangler.travel-demo.jsonc
```

### Workers Builds (GitHub `main` → `travel-demo`)

| Step | Command |
|------|---------|
| Build | `npm ci && npm run build:travel-demo` (forces `STORAGE=json` so CI preview branches do not embed D1) |
| Deploy (production branch) | `npm run deploy:travel-demo` or `npx wrangler deploy -c wrangler.travel-demo.jsonc` after build |

### Pull request / preview builds

GitHub Actions (`demo-london-json-build`) already checks `build:travel-demo` on every PR.

The **Workers Builds: travel-demo** check is separate (Cloudflare GitHub App). For PRs it must **not** run production `wrangler deploy` (custom domains in `wrangler.travel-demo.jsonc` are production-only). Configure the Worker's **Preview command** in the Cloudflare dashboard to:

```bash
npm run preview:travel-demo
```

(or `npm ci && npm run preview:travel-demo`). Requires Wrangler **4.135+** and at least one Preview host ([`workers.dev` and/or a preview custom domain](https://developers.cloudflare.com/workers/previews/custom-domains/)). Without that, the PR comment shows **No Preview URL** and the check may fail with **Not deployed** even when the build succeeds.

GitHub Actions passing is sufficient to validate template changes; fixing the Preview command is only needed if you want live PR preview URLs for `demo.pinkeepr.com`.

## Domains and redirects

Configured in `wrangler.travel-demo.jsonc`:

| Host | Role |
|------|------|
| `demo.pinkeepr.com` | Canonical demo URL |
| `demotrip.25h.me` | Legacy → 301 to canonical (path + query preserved) |
| `demo.mzn.lt` | Legacy → 301 to canonical |

Redirects are implemented in `worker/demo-host.ts` via `REDIRECT_HOSTS` / `SITE_CANONICAL_HOST`. `localhost` is never redirected.

HTML pages keep `noindex`; canonical URLs use `https://demo.pinkeepr.com` only when built with `build:travel-demo`.