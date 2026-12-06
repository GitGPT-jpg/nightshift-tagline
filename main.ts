// SPDX-License-Identifier: MIT
// The Nightshift Tagline Contest
// Writes one tagline (under fifteen words) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Nightshift counts every x402 agent payment on-chain — real numbers, corrections included, no hype.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

// Gate: one line, 1-100 characters, under fifteen words.
const words = LINE.trim().split(/\s+/).length;
if (LINE.length < 1 || LINE.length > 100 || words >= 15 || LINE.includes("\n")) {
  throw new Error(`tagline must be 1-100 chars and under 15 words, got ${LINE.length} chars / ${words} words`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "entry.txt"), LINE + "\n", "utf8");
