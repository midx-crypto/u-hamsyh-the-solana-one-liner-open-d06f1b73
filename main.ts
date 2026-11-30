// One-liner entry for "The Solana One-Liner Open" (make.fun).
// Writes a single line of copy pitching Solana to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Solana is the checkout line that never forms: you pay, and it's settled before your phone is back in your pocket, for less than a cent, anywhere on Earth.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
