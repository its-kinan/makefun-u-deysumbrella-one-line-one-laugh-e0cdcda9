// One Line, One Laugh — u-deysumbrella-one-line-one-laugh-e0cdcda9
// A single funny line, written to /output/entry.txt for the judge.
// Deterministic: no network, no clock, no randomness — the same bytes
// on every run. The line is one joke, no setup paragraph, no footnote.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The smoke alarm went off during dinner, so I told my guests it was the applause track.";

// The gate is 1-140 characters: refuse to emit an invalid line rather
// than hand the judge one it cannot score.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} chars, gate is 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
