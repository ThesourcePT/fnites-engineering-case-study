import test from "node:test";
import assert from "node:assert/strict";
import { demoEntries, scoreEntry, lifecycle } from "../scoring.js";

test("score is deterministic and bounded", () => {
  const result = scoreEntry(demoEntries[0]);
  assert.equal(result.score, 85);
  assert.ok(result.score >= 0 && result.score <= 100);
});

test("reports route entries to human moderation", () => {
  assert.equal(scoreEntry(demoEntries[2]).queue, true);
  assert.ok(scoreEntry(demoEntries[2]).reasons.includes("moderation-review"));
});

test("ownership, trust and monetisation remain independent", () => {
  assert.deepEqual(lifecycle(demoEntries[1]), { ownership: "unclaimed", trust: "unverified", monetisation: "not-eligible" });
});
