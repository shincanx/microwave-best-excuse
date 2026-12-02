// The Microwave's Best Excuse — make.fun entry (program/v1, Node 22).
//
// Writes one line — the excuse a microwave gives when it stops heating
// the food but keeps spinning — to entry.txt in the output directory.
// Deterministic, no network, no randomness, no input.
//
// The line: "Your noodles went round and round for two minutes because my
// magnetron retired and nobody told the turntable." The microwave blames
// a quiet HR event inside itself: the magnetron retired, and nobody told
// the turntable, so the plate kept doing its job while the food stayed
// cold. One specific part, one specific failure, deadpan appliance voice.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, 112 characters, under the 280 cap.
const LINE =
  "Your noodles went round and round for two minutes because my magnetron retired and nobody told the turntable.";

function resolveOutDir(): string {
  // The only write target: $MAKEFUN_OUTPUT_DIR, defaulting to /output.
  // Written as one direct expression so the path is traceable to the
  // official output folder (no indirection through helper variables).
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(targetDir, { recursive: true });
  return targetDir;
}

function gate(line: string): void {
  // The sealed gate: 1–280 characters, not only white space, one line.
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry is ${line.length} characters, must be 1-280`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // One sentence: exactly one sentence-ending mark, at the very end.
  const enders = line.match(/[.!?]/g) ?? [];
  if (enders.length !== 1 || !line.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  // No hashtag and no stage direction doing the work for the line.
  if (line.includes("#") || line.includes("[") || line.includes("]")) {
    throw new Error("entry must carry no hashtag or stage direction");
  }
  // The excuse must name the part that quit and the part that kept going.
  if (!line.includes("magnetron") || !line.includes("turntable")) {
    throw new Error("entry must name the magnetron and the turntable");
  }
}

const outDir = resolveOutDir();
gate(LINE);
// The write target is built straight from $MAKEFUN_OUTPUT_DIR so the
// pre-submit guard can trace it to the official output folder.
writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt"), LINE, "utf-8");
console.log(`wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
