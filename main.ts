// The Microwave's Best Excuse — make.fun entry (program/v1, Node 22 stdlib only).
// Deterministically writes the chosen one-line excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I gave your food a full two-minute tour of the inside of me and it came out exactly as cold as it went in, which I choose to call consistent.";

// Gate guard: the scorer requires 1–280 UTF-8 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
