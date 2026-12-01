// One-Star Reviews of Planet Earth — entry program.
//
// Writes a single one-line 1-star review of Planet Earth to
// $MAKEFUN_OUTPUT_DIR/entry.txt (falling back to /output/entry.txt).
// The gate requires UTF-8 text of 1-159 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. The floor is lava underneath, the ceiling throws lightning, and the building shakes without warning. Worst safety record in the solar system.";

const MAX_CHARS = 159;

function findProblems(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > MAX_CHARS) {
    problems.push(`must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    problems.push("must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    problems.push("must be a single line");
  }
  // Round-trip through UTF-8 to prove the text is valid UTF-8.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    problems.push("must be valid UTF-8 text");
  }
  return problems;
}

function validateReview(text: string): void {
  const problems = findProblems(text);
  if (problems.length > 0) {
    throw new Error(`Review is invalid: ${problems.join("; ")}.`);
  }
}

function main(): void {
  validateReview(REVIEW);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
}

main();
