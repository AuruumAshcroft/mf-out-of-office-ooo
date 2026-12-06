import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Thank you for your email. I am out of office. After 10,000 prompts, I automated my own goodbye: please direct all future questions to the void.";

// Gate guard: the sealed scorer requires UTF-8 text of 1-160 characters,
// not only white space. Refuse to write an entry that would fail it.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
