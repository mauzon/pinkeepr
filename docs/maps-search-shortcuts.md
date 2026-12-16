# Header: Google Maps “near me” shortcuts

Operator and agent reference. End users change this menu by asking their AI agent; they do not edit JSON.

## Behavior

The top navigation includes a **Google Maps** menu of preset text searches (typically **near me**). Labels follow the site language (`label_en` / `label_ru`). On phones the menu sits on a second header row below the city switcher; on desktop it shares the top bar (fixed width).

Choosing an item opens Google Maps in a new tab (or the Maps app on phones) with that search and shared filters.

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
      "query": "top rated coffee shops open now near me",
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

`build.mjs` embeds this file in `site-config.json`. Agent workflow: **[AGENTS.md](../AGENTS.md)** Phase 5e.

## Agent edits

- **Add:** New `shortcuts[]` row with unique `id`, query (see below), `label_en`, `label_ru`.
- **Change:** Update `query` and/or labels for an `id`.
- **Remove:** Delete that row.
- **Global filters:** Update `searchFilters.data` (often from `data=` in a Maps URL after setting filters in the browser).

**Query tip:** unambiguous plural place type, **top rated** first, **open now** after it, then **near me** (e.g. `top rated coffee shops open now near me`).

## How the URL is built

[`buildFilteredMapsSearchUrl`](../lib/google-maps-links.mjs) (used via `src/maps-search-url.ts`):

```text
https://www.google.com/maps/search/<encoded-query>/data=<searchFilters.data>
```

Not the `api=1` URL used for individual saved places (see [google-maps-links.md](./google-maps-links.md)).

## Disable the menu

Delete **`data/maps-search-shortcuts.json`** or omit it from the repo. Missing file → no header menu. If the file exists, `npm run validate` requires at least one shortcut and valid `searchFilters.data`.

## UI copy

Fixed strings: `src/i18n/en.ts` and `src/i18n/ru.ts` (`nav.mapsSearchShortcuts`, `nav.mapsSearchShortcutsMenu`).