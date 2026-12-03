// The One Percent Excuse — make.fun bounty entry.
//
// Fresh angle: instead of the familiar charging-cable, save-your-work or
// update gag, the laptop treats its shutdown like a cancelled farewell
// event — no tour, no fanfare, not even a finished sentence — and then
// proves it by cutting its own sentence off mid-word. The excuse is
// performed, not just stated, and the machine stays deadpan about it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entry =
  "My battery's at one percent, so I'm dying without the farewell tour, the fanfare, or a finished sentence, effective immed—";

// Self-check against the gate: UTF-8 text of 1–200 characters (code
// points), a single line, and not only white space.
const codePoints = [...entry].length;
if (codePoints < 1 || codePoints > 200) {
  throw new Error(`entry must be 1-200 characters, got ${codePoints}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be blank");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

// Read back and verify byte-for-byte.
const expected = Buffer.from(entry, "utf8");
const actual = readFileSync("/output/entry.txt");
if (!actual.equals(expected)) {
  throw new Error("read-back mismatch: /output/entry.txt differs from entry");
}

console.log(`wrote /output/entry.txt (${codePoints} characters)`);
