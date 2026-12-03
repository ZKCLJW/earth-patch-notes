// Planet Earth v2.0 Patch Notes — entry program.
//
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
// The line is the whole entry: one patch note in true patch-note voice —
// humans nerfed for selling the map they stand on, dream gravity fixed,
// dogs buffed everywhere. The middle item is the tell: everyone has flown
// in a dream and hit the ground wrong, so the fix reads as long overdue.
// The voice does the work here: each clause is short enough to scan like a
// changelog line, and the order matters — nerf first (the sting), bug fix
// second (the knowing nod), buff last (the applause line nobody disputes).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..180 characters, a single line, not only whitespace.
const TEXT =
  "v2.0: Humans have been nerfed — they can no longer sell the map they are standing on; gravity in dreams fixed; dogs buffed across all regions.";

const LIMIT = 180;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
