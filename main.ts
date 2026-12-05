// A Poem for the Last Message You Never Sent
// Entry program for the make.fun bounty
// u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0.
// Writes one original poem to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only, no network, deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = [
  "I deleted your number last spring.",
  "My thumb didn't get the message.",
  "It still finds the keys in the dark —",
  "seven digits, no hesitation —",
  "and stops where Send used to be,",
  "like a dog at a door",
  "that isn't there anymore.",
].join("\n");

// The gate requires UTF-8 text of 1 to 1000 characters, not only whitespace.
if (POEM.length < 1 || POEM.length > 1000 || POEM.trim().length === 0) {
  throw new Error(`poem fails the gate: ${POEM.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), POEM, "utf8");
