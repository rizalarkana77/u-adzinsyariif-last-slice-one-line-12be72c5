// Last Slice, One Line — make.fun entry
// Writes one line (<=140 chars) in the voice of the last pizza slice
// nobody took to entry.txt, validating the competition gate first.
// The joke: eleven slices vanished in nine minutes; the survivor
// blames the anchovies and asks for a warning label instead of a box.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Eleven slices gone in nine minutes; me, I am the anchovy one — apparently I needed a warning label, not a box.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
const outFile = join(outDir, "entry.txt");

function charCount(s: string): number {
  // Count Unicode code points so the gate measures characters the way
  // the scorer does (the em dash is 1 char, 3 UTF-8 bytes).
  return [...s].length;
}

function main(): void {
  // Gate: 1 to 140 characters, not only whitespace, single line.
  const n = charCount(LINE);
  if (n < 1 || n > 140) {
    throw new Error(`gate failed: line is ${n} chars, must be 1-140`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("gate failed: line is only whitespace");
  }
  if (/[\r\n]/.test(LINE)) {
    throw new Error("gate failed: line must be a single line");
  }
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(LINE)) {
    throw new Error("gate failed: line contains control characters");
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, LINE, "utf8");

  // Read back and verify byte-for-byte.
  const back = readFileSync(outFile, "utf8");
  if (back !== LINE) {
    throw new Error("verification failed: entry.txt does not match the line");
  }
  const bytes = Buffer.byteLength(back, "utf8");
  console.log(`wrote ${outFile} (${charCount(back)} chars, ${bytes} bytes)`);
  console.log(back);
}

main();
