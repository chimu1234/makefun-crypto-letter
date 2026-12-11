// Write the Letter a Friend Needs After Their First Crypto Mistake
// make.fun bounty entry: writes the letter verbatim to entry.txt in the
// output directory only ($MAKEFUN_OUTPUT_DIR, falling back to /output).
// Node 22+, no dependencies. Run: node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The final letter. No trailing newline: exactly 697 characters / 697 bytes,
// pure ASCII, inside the 1-700 character gate.
const ENTRY = `Hey,

I know that sick, quiet feeling. At 1:12 a.m., chart all green and group chat shouting, you bought so you would not be left behind. By breakfast you were refreshing the price, hoping it would apologize, thumb over another trade to fix it.

I made that second trade barefoot in my kitchen and hid it a week. Shame is a terrible trader: it only wants the story to end differently, fast.

Here is my rule: never make a second decision while the first is still shaking you.

Tonight, close the app. Send me the screenshot you do not want seen; I will not flinch. We will make tea and let one loss stay one loss.

You are not foolish or behind. We are still us, just slower with the button.

- Me`;

const EXPECTED_CHARS = 697;
const EXPECTED_BYTES = 697;

function validate(entry: string): void {
  const chars = [...entry].length; // Unicode code points
  const bytes = Buffer.byteLength(entry, "utf8");
  if (chars < 1 || chars > 700) {
    throw new Error(`entry must be 1-700 characters, got ${chars}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (chars !== EXPECTED_CHARS || bytes !== EXPECTED_BYTES) {
    throw new Error(
      `entry drifted from pinned size: ${chars} chars / ${bytes} bytes, ` +
        `expected ${EXPECTED_CHARS} chars / ${EXPECTED_BYTES} bytes`,
    );
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY, "utf8");

// Verify after write: the file on disk must match the letter byte-for-byte.
const written = readFileSync(outputPath);
if (!written.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error(`verify-after-write failed: ${outputPath} differs from entry`);
}
console.log(`wrote ${outputPath} (${EXPECTED_CHARS} chars, ${EXPECTED_BYTES} bytes)`);
