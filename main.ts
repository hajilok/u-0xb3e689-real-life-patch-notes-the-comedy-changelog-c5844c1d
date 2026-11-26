import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;

// Round 1 baseline finalist (A5) — pending Generation-2/3 championship promotion
const PATCH_NOTE =
  "v1.9.4: Capped hangnail tear recursion at 3mm; pulling one loose strip of cuticle will no longer unzip the user past the elbow.";

function validatePatchNote(text: string): void {
  const charCount = [...text].length;
  if (charCount < 1 || charCount > MAX_CHARS) {
    throw new Error(`Patch note length ${charCount} outside 1..${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Patch note must not be whitespace only");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Patch note must be a single line");
  }
}

function main(): void {
  validatePatchNote(PATCH_NOTE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), PATCH_NOTE, "utf8");
}

main();
