import { mkdirSync, writeFileSync } from "node:fs";

// The houseplant's one-line review of its caretaker, in the plant's own voice:
// honest about the watering, the light and the neglect — and the timing.
const entry =
  "He waters me the way he answers emails: late, all at once, and mostly because someone else noticed first.";

// Gate: one line, 1–199 characters, not only whitespace.
const line = entry.trim();
if (line.length < 1 || line.length > 199 || line.includes("\n")) {
  throw new Error(`entry out of gate: ${line.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
