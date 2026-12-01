// Funniest Robot Vacuum Dating Bio — make.fun bounty
// Entry: 158 characters (gate: 1–160 characters)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I bump into furniture, get stuck under the couch, and still come back to you every single day. Low maintenance, high suction, emotionally unavailable to dust.";

// Gate: entry.txt must be 1-MAX_CHARS characters, not only whitespace.
const MAX_CHARS = 160;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(
    `ENTRY must be 1–${MAX_CHARS} characters, got ${ENTRY.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
