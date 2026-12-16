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

const expected = {
  "live-music": "top rated live music venues open now near me",
  "craft-beer": "top rated craft beer bars open now near me",
  coffee: "top rated coffee shops open now near me",
};

const coffee = cfg.shortcuts.find((s) => s.id === "coffee");
assert.equal(coffee?.query, expected.coffee);

const sample = buildFilteredMapsSearchUrl(coffee.query, data);
assert.match(
  sample,
  /^https:\/\/www\.google\.com\/maps\/search\/top\+rated\+coffee\+shops\+open\+now\+near\+me\/data=!/,
);
assert.ok(sample.includes("2e1"), "expected Open now token !2e1 in filter blob");
assert.ok(sample.includes("4e9"), "expected 4.5+ rating token !4e9 in filter blob");
assert.equal(
  buildFilteredMapsSearchUrl("café", data),
  buildFilteredMapsSearchUrl("café", ` ${data} `),
);

for (const s of cfg.shortcuts) {
  assert.equal(s.query, expected[s.id], `${s.id} query`);
  const url = buildFilteredMapsSearchUrl(s.query, data);
  assert.match(s.query, /^top rated .+ open now near me$/, `${s.id} query shape`);
  assert.ok(url.includes("top+rated"), `${s.id} URL should encode top rated`);
  assert.ok(url.includes("open+now"), `${s.id} URL should encode open now`);
  assert.ok(url.includes("near+me"), `${s.id} URL should encode near me`);
}

console.log("✓ maps-search-shortcuts tests");