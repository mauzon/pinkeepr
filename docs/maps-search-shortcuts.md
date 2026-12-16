# Header: Google Maps “near me” shortcuts

The top navigation can open **Google Maps** with preset “near me” text searches. Shortcuts are **data-driven** (not hard-coded in React) and use **bilingual labels** (`label_en` / `label_ru`).

## Two-row layout (phones)

On narrow screens the header is **two rows**, not three:

1. **Row 1** — city switcher and **I'm here** (`I'm here` / `Я здесь` when you have more than one city in `config.json`), plus reload, theme, language, and collapse.
2. **Row 2** — one **dropdown** listing all Maps shortcuts (not a row of separate buttons).

On desktop, row 1 holds city, I'm here, icon controls, and the shortcuts menu sits on the same bar with a fixed max width.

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
      "query": "coffee shop near me",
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
| `shortcuts[].query` | Maps search text; use **near me** so Maps uses the device location. |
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

### iPhone / Google Maps app

When the link opens in the **Google Maps iOS app**, those filter tokens are **ignored**. The app still runs the text search near the user, but not with the same Open now / 4.5+ constraints. That limitation is on Google’s side; this repo does not try to work around it.

## I'm here (multi-city)

With **two or more cities** in `config.json`, row 1 shows **I'm here**. Tapping it stores the current city slug in `localStorage` (`travel-current-base-v1`) so other UI or agents can read which city you are in. It does not change routing on the place list (origins still live in each city JSON).

## UI strings

All visible copy comes from `src/i18n/en.ts` and `src/i18n/ru.ts` (`nav.mapsSearchShortcuts*`, `city.currentBase*`).

## Related docs

- [google-maps-links.md](./google-maps-links.md) — canonical URLs for saved places (CID / `place_id`), separate from these header searches.