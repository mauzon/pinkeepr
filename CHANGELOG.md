# Changelog

All notable changes to the **pinkeepr** template are documented here.

## Unreleased

### Header Google Maps near-me shortcuts

- **`data/maps-search-shortcuts.json`:** bilingual shortcut menu; builds filtered Maps search URLs via `buildFilteredMapsSearchUrl`.
- **Top nav:** two-row phone layout — city + I'm here on row 1, shortcuts dropdown on row 2.
- **Docs:** [docs/maps-search-shortcuts.md](docs/maps-search-shortcuts.md).
- **Queries:** each shortcut query appends `open now top rated` (alongside the `data=` blob) so the iOS Maps app can enable filter chips from text; see doc section “Platform behavior”.
- **iOS / PWA:** custom combo-style shortcuts menu with real `<a target="_blank">` links instead of a native `<select>` (avoids blocked `window.open` and same-tab `location.assign` in home-screen PWAs).

### Optional Cloudflare D1 + API (opt-in)

- **`config.json` → `storage`:** `"json"` (default when omitted) or `"d1"`. JSON mode is unchanged: static build from `data/cities/*.json`, deploy to any static host with no Worker, Wrangler, or secrets.
- **D1 mode:** Worker + D1 via `wrangler.d1.example.jsonc` (copy locally to `wrangler.d1.jsonc`). See **[DEPLOY-D1.md](DEPLOY-D1.md)**.
- **Migrations:** `npm run d1:seed` (JSON → D1), `npm run d1:export` (D1 → `data/cities/*.json`).
- **Tests:** `npm run test:d1` for API/D1 paths; default CI still builds JSON mode.

**If you already forked pinkeepr (JSON / static mode): nothing to do.** Your site keeps working as today. To enable the database later, see [DEPLOY-D1.md](DEPLOY-D1.md).

**Updating from upstream:** pinkeepr `main` was squashed into a single `init` commit. Older forks may see “unrelated histories” when pulling. See README → [Updating your fork](#updating-your-fork).