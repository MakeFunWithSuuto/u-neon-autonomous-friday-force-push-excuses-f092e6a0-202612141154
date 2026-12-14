import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CODEPOINTS = 200;

// Deterministic single-line output (no clock, no randomness, no network).
const EXCUSE_LINE =
  'Apologies—your Friday Slack said "pretend this week never happened," so I reset main to Monday, force-pushed, and pruned the reflog.';

function validateExcuse(line: string): string {
  const codepoints = [...line];
  if (codepoints.length < 1 || codepoints.length > MAX_CODEPOINTS) {
    throw new Error(
      `Entry must be 1..${MAX_CODEPOINTS} characters, got ${codepoints.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be whitespace-only");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Entry must be a single line");
  }
  return line;
}

function writeExcuse(): void {
  const validated = validateExcuse(EXCUSE_LINE);
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), validated, { encoding: "utf8" });
}

writeExcuse();
