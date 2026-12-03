// make.fun entry for "Planet Earth v2.0 Patch Notes".
// The entry line is written in patch-note voice with three clauses:
// a nerf, a bugfix, and a buff.
// The nerf clause goes first because it targets the one exploit every
// player abuses — selling the very map they are standing on — which is
// exactly the kind of line a real patch note would lead with.
// The program is deliberately tiny: it validates the line against the
// competition's constraints and writes it, with no trailing newline,
// to entry.txt inside the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "v2.0: Humans have been nerfed — they can no longer sell the map they are standing on; gravity in dreams fixed; dogs buffed across all regions.";

if (TEXT.length < 1 || TEXT.length > 180) {
  throw new Error(`entry must be 1..180 characters, got ${TEXT.length}`);
}
if (TEXT.includes("\n") || TEXT.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");

console.log(`wrote entry.txt (${TEXT.length} characters)`);
