#!/usr/bin/env node
import assert from "node:assert/strict";
import {
  canonicalRedirectUrl,
  parseRedirectHosts,
  shouldRedirectToCanonical,
} from "../worker/demo-host.ts";

{
  const legacy = parseRedirectHosts("demotrip.25h.me, DEMO.mzn.lt");
  assert.ok(legacy.has("demotrip.25h.me"));
  assert.ok(legacy.has("demo.mzn.lt"));
  assert.ok(shouldRedirectToCanonical("demotrip.25h.me", "demo.pinkeepr.com", legacy));
  assert.ok(!shouldRedirectToCanonical("demo.pinkeepr.com", "demo.pinkeepr.com", legacy));
  assert.ok(!shouldRedirectToCanonical("localhost", "demo.pinkeepr.com", legacy));
  assert.ok(!shouldRedirectToCanonical("127.0.0.1", "demo.pinkeepr.com", legacy));
  assert.equal(
    canonicalRedirectUrl("https://demotrip.25h.me/foo?x=1", "demo.pinkeepr.com"),
    "https://demo.pinkeepr.com/foo?x=1",
  );
}

console.log("✓ demo-host tests");