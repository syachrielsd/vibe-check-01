// vibe-check-01 — make.fun "Vibe Check" (u-pucuys-vibe-check-d15fe71b)
//
// Writes one line naming the vibe this codebase gives off, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (falling back to /output/entry.txt).
// The line is the winner of a 32-candidate internal pairwise tournament
// (see candidates.md): it names this repo's own habits — mission-title
// folders, one file per program, and a human whose one word ("gas")
// powers the whole thing every 15 minutes.
//
// No network, no secrets, no reads outside this repo. Deterministic:
// the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Every folder here is a mission title, every program writes one file called entry.txt, and the whole codebase runs on a human saying gas every 15 minutes.";

// The gate only accepts UTF-8 text of 1 to 199 characters, one line.
// Fail loudly instead of writing a bad entry: a bad file scores 0.
const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry is ${chars} chars, outside the 1-199 gate`);
}
if (/[\r\n]/.test(LINE) || LINE.trim() !== LINE) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
  throw new Error("entry is not clean UTF-8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
