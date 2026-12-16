import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildFilteredMapsSearchUrl } from "../lib/google-maps-links.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const cfg = JSON.parse(
  fs.readFileSync(path.join(root, "data/maps-search-shortcuts.json"), "utf8"),
);
const data = cfg.searchFilters.data;

const coffee = cfg.shortcuts.find((s) => s.id === "coffee");
assert.ok(coffee?.query.includes("open now top rated"), "coffee query should include filter words");

const sample = buildFilteredMapsSearchUrl(coffee.query, data);
assert.match(
  sample,
  /^https:\/\/www\.google\.com\/maps\/search\/coffee\+shop\+near\+me\+open\+now\+top\+rated\/data=!/,
);
assert.ok(sample.includes("2e1"), "expected Open now token !2e1 in filter blob");
assert.ok(sample.includes("4e9"), "expected 4.5+ rating token !4e9 in filter blob");
assert.equal(
  buildFilteredMapsSearchUrl("café", data),
  buildFilteredMapsSearchUrl("café", ` ${data} `),
);

for (const s of cfg.shortcuts) {
  const url = buildFilteredMapsSearchUrl(s.query, data);
  assert.match(s.query, /open now top rated$/, `${s.id} query should end with open now top rated`);
  assert.ok(url.includes(encodeURIComponent(s.query.split(" ")[0])), s.id);
  assert.ok(url.includes("open+now"), `${s.id} URL should encode open now`);
}

console.log("✓ maps-search-shortcuts tests");