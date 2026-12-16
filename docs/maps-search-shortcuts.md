# Header: Google Maps “near me” shortcuts

The top navigation can open **Google Maps** with preset “near me” text searches. Shortcuts are **data-driven** (not hard-coded in React) and use **bilingual labels** (`label_en` / `label_ru`).

## Two-row layout (phones)

On narrow screens the header is **two rows**, not three:

1. **Row 1** — city switcher and **I'm here** (`I'm here` / `Я здесь` when you have more than one city in `config.json`), plus reload, theme, language, and collapse.
2. **Row 2** — one **custom dropdown** (combo-styled button + menu) listing all Maps shortcuts (not a row of separate chip links).

On desktop, row 1 holds city, I'm here, icon controls, and the shortcuts menu sits on the same bar with a fixed max width.

### Why links, not a native `<select>`

Shortcuts use a **custom menu** whose items are real **`<a href="…" target="_blank" rel="noopener noreferrer">`** links, not `window.open` from `onChange`.

- **iOS** often blocks programmatic opens from a `<select>` handler, so picks appeared to do nothing.
- A **`location.assign` fallback** is worse in an **Add to Home Screen PWA**: the PWA navigates to Google Maps (feels like the app closes) before the Maps app opens.
- A direct **tap on a link** keeps the user gesture, opens the universal link in a new browsing context, and **does not navigate the PWA** away from your trip list.

The trigger is a **button** with **`aria-expanded`**; the list uses **`role="menu"`** and **`role="menuitem"`** on each link. The menu closes on pick, outside tap, or **Esc**.

The bar height is measured automatically (`ResizeObserver`) so page content clears the fixed header.

## Edit the shortcut list

File: **`data/maps-search-shortcuts.json`**

```json
{
  "searchFilters": {
    "data": "!3m1!4b1!4m5!2m4!5m2!2e1!4e9!6e5"
  },
  "shortcuts": [
    {
      "id": "coffee",
      "query": "coffee shop near me open now top rated",
      "label_en": "Coffee",
      "label_ru": "Кофе"
    }
  ]
}
```

| Field | Purpose |
| --- | --- |
| `searchFilters.data` | Shared Google Maps filter blob (see below). Must start with `!`. |
| `shortcuts[].id` | Stable id (unique). Used in tests and `data-testid`. |
| `shortcuts[].query` | Maps search text; use **near me** for device location. The template also appends **`open now top rated`** so some clients turn on filter chips from the query (see below). Keep **`searchFilters.data`** for desktop web. |
| `shortcuts[].label_en` | Menu label in English (no Cyrillic). |
| `shortcuts[].label_ru` | Menu label in Russian. |

After edits: `npm run validate` → `npm run build` → commit and deploy.

`npm run validate` checks ids, labels, URL shape, and forbidden Maps patterns. `build.mjs` embeds the JSON in `site-config.json` for the static bundle.

## URL shape and filters

Links are built by **`buildFilteredMapsSearchUrl`** in [`lib/google-maps-links.mjs`](../lib/google-maps-links.mjs) (re-exported as `src/maps-search-url.ts`):

```text
https://www.google.com/maps/search/<query>/data=<filtersData>
```

This is **not** the `api=1` search URL used for place pins. The trailing `data=` value is an undocumented protobuf-style blob that Google Maps writes when you turn on UI filters in a text search.

The template default enables (on **desktop Google Maps**):

- **Open now** (`!2e1` in the blob)
- **Minimum rating 4.5+** (`!4e9`)

Queries containing **near me** rely on the browser or Maps app using the user’s location.

## Platform behavior (query words + `data=` blob)

Behavior was checked manually in late 2025; Google can change Maps at any time. The repo keeps **both** the shared `data=` blob and **`open now top rated`** in each `query`.

### Google Maps iOS app (universal link)

Opening `/maps/search/…/data=…` in the **Google Maps app** follows the universal link path. The app **ignores** the `/data=` filter blob. It **does** turn on the corresponding filter chips when those words appear in the **query text** (for example `open now top rated`).

### Desktop web (google.com/maps)

- The **`data=` blob** still applies **Open now** and **4.5+** (`!2e1`, `!4e9`) for many searches.
- The phrase **`open now top rated`** in the query often selects **Open now** and **4.0+** (not 4.5+) on the filter chips. That worked reliably for bar- and coffee-style queries, but **not** consistently for **live music** or **craft beer**; for those, the blob remains important on desktop.
- **`open now`** and **`top rated`** each work on their own when added to the query.

### Mobile web

Maps in a **mobile browser** showed **no** filter chips for these shortcuts in testing; rely on the text search results only.

### Distance / sort

There is **no** supported way to sort results by distance via URL or query words. Phrases like **`sort by distance`** or **`distance`** tended to turn the flow into **directions to a single place**, not a ranked nearby list.

## I'm here (multi-city)

With **two or more cities** in `config.json`, row 1 shows **I'm here**. Tapping it stores the current city slug in `localStorage` (`travel-current-base-v1`) so other UI or agents can read which city you are in. It does not change routing on the place list (origins still live in each city JSON).

## UI strings

All visible copy comes from `src/i18n/en.ts` and `src/i18n/ru.ts` (`nav.mapsSearchShortcuts*`, `city.currentBase*`).

## Related docs

- [google-maps-links.md](./google-maps-links.md) — canonical URLs for saved places (CID / `place_id`), separate from these header searches.