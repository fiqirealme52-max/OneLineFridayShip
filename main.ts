import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Friday Ship Lie-Off: the lie a developer tells themselves before shipping on a Friday.
const TEXT =
  "It's Friday, the tests pass, and nobody's touching it over the weekend anyway — what's the worst that could happen?";

// The gate requires 1-140 characters of non-whitespace UTF-8 text.
if (TEXT.length < 1 || TEXT.length > 140 || !TEXT.trim()) {
  throw new Error("entry must be 1-140 characters of non-whitespace text");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });
// Write the entry exactly as-is: no trailing newline, so the counted length stays the text length.
writeFileSync(join(OUT, "entry.txt"), TEXT, "utf8");
