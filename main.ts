import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;

// Gen-3 Grand Champion (103 pure ASCII bytes, zero trailing newline)
const PATCH_NOTE =
  'v1.0.8: Handshake handler no longer overwrites the incoming name buffer with "do not forget this name".';

function validatePatchNote(text: string): void {
  const charCount = [...text].length;
  const byteCount = Buffer.byteLength(text, "utf8");
  if (charCount < 1 || charCount > MAX_CHARS) {
    throw new Error(`Patch note length ${charCount} outside 1..${MAX_CHARS}`);
  }
  if (byteCount !== charCount) {
    throw new Error(`Expected pure ASCII output, got ${byteCount} bytes for ${charCount} chars`);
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
