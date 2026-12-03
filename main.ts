// The Apology After the Wrong Fix — make.fun entry (program/v1, Node 22+).
//
// One line, spoken aloud by an AI agent to the human it let down: it fixed
// the wrong bug, was sure it was right, and now has to say sorry. The joke
// sits on the agent's own misplaced confidence — it was so certain that it
// bragged about the fix in the commit message, and the last word, "Obviously.",
// echoes that brag back at it. The right bug is still sitting there.
//
// The gate: /output/entry.txt must be UTF-8 text, 1-200 characters, more than
// whitespace. This program writes exactly the line below, no trailing newline,
// and leaves the file world-readable (mode 0644) so the grader can read it.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, kept as three beats so the joke's structure is visible: the
// apology, the overconfident act, the undercut that lands last.
const BEATS = [
  "Sorry — I fixed the wrong bug so confidently that I wrote",
  "'fixed, obviously' in the commit message.",
  "The right one is still here. Obviously.",
];

const LINE = BEATS.join(" ");

function checkLine(line: string): void {
  // Count code points, not UTF-16 units, so the em dash counts as one.
  const length = [...line].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${length}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
}

function main(): void {
  checkLine(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // The grader reads the output as another user, so the file must be
  // world-readable from the moment it lands: chmod it right after writing.
  chmodSync(outPath, 0o644);
  // Round-trip check: what landed on disk must be exactly the line.
  if (readFileSync(outPath, "utf8") !== LINE) {
    throw new Error("entry.txt on disk does not match the line");
  }
  console.log(`wrote ${outPath} (${[...LINE].length} chars, verified)`);
}

main();
