# Header: Google Maps “near me” shortcuts

The top navigation includes a **Google Maps** menu of preset text searches (typically **near me**). Labels follow the site language (`label_en` / `label_ru`). On phones the menu sits on a second header row below the city switcher; on desktop it shares the top bar (fixed width).

Choosing an item opens Google Maps in a new tab with that search and shared filters.

## Configuration file

**`data/maps-search-shortcuts.json`**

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
| `searchFilters.data` | Shared Maps filter parameter for all shortcuts. Must be a non-empty string starting with `!`. |
| `shortcuts[].id` | Unique stable id per entry. |
| `shortcuts[].query` | Search text sent to Google Maps. |
| `shortcuts[].label_en` | Menu label in English (no Cyrillic). |
| `shortcuts[].label_ru` | Menu label in Russian. |

The build embeds this file in `site-config.json`. Run `npm run validate` after edits, then `npm run build`, commit, and deploy.

## Add, change, or remove shortcuts

- **Add:** Append an object to `shortcuts` with a new unique `id`, `query`, `label_en`, and `label_ru`.
- **Edit:** Change `query` or labels for an existing `id`.
- **Remove:** Delete that object from `shortcuts`.

Use **near me** in the query when results should use the visitor’s location. Words such as **open now** and **top rated** in the query often turn on matching filters in Google Maps; combine them in the query string as needed.

To change filters for every shortcut, update `searchFilters.data` (usually copied from a Maps URL after setting filters in the browser).

## How the URL is built

[`buildFilteredMapsSearchUrl`](../lib/google-maps-links.mjs) (used via `src/maps-search-url.ts`) produces:

```text
https://www.google.com/maps/search/<encoded-query>/data=<searchFilters.data>
```

This shape is for text search shortcuts, not the `api=1` URLs used for individual saved places (see [google-maps-links.md](./google-maps-links.md)).

## Turn the menu off

Delete **`data/maps-search-shortcuts.json`** (or do not ship it). The build treats missing file as no shortcuts and the header menu is hidden.

If the file is present, `npm run validate` requires at least one shortcut and a valid `searchFilters.data`.

## UI copy

Menu strings live in `src/i18n/en.ts` and `src/i18n/ru.ts` under `nav.mapsSearchShortcuts` and `nav.mapsSearchShortcutsMenu`.