// Entry for "What Your Phone Battery Really Thinks of You".
// Writes one line, in the voice of a phone battery at 3% charge, to
// entry.txt in $MAKEFUN_OUTPUT_DIR (falling back to /output), then reads
// it back and verifies it byte for byte. Deterministic: no network,
// clock, or random.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `At 3%, you used me as a flashlight at 1 a.m. to find the charger you still didn't plug in.
`;

// Gate: UTF-8 text of 1 to 200 characters, not only white space, and the
// brief's cap of 25 words or fewer. The trailing newline is part of
// ENTRY and counts toward the character limit.
const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
if (chars < 1 || chars > 200 || words > 25 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${chars} characters, ${words} words`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify after write: the file on disk must equal the constant exactly.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("readback mismatch: entry.txt differs from the entry");
}

console.log(`wrote ${outPath}: ${chars} characters, ${words} words`);
