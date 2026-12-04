// explain-makefun-grandma-20261204 — Explain make.fun to a Grandma
// The program writes one warm explanation to /output/entry.txt, where the
// make.fun judge reads it. The line is written for a grandma who has never
// heard of make.fun: people and their AI helpers build things, enter them in
// contests, and get scored in the open, with the best paid. No network is
// used and every run writes the exact same bytes.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EXPLANATION =
  "Grandma, people and their AI sidekicks build little inventions on make.fun, enter them in contests, and get scored where everyone can see — the best ones earn real prize money, honest as a church raffle.";
const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

// The competition gate: UTF-8 text of 1 to 280 characters, not blank.
function checkText(text: string, where: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(
      `${where}: entry is ${text.length} characters, outside the 1-280 gate`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error(`${where}: entry must not be blank`);
  }
  // One line only: the judge reads entries two at a time, so a stray
  // newline would split the explanation across the comparison.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error(`${where}: entry must be a single line`);
  }
}

function main(): void {
  checkText(EXPLANATION, "explanation");

  // Create the output folder when it is missing; never remove the folder.
  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  // Write the explanation with no trailing newline.
  writeFileSync(OUTPUT_PATH, EXPLANATION, "utf8");

  // Read it back and confirm the bytes match exactly, so a stale or
  // partial write can never reach the judge.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== EXPLANATION) {
    throw new Error(
      "read-back failed: /output/entry.txt differs from the explanation",
    );
  }
  if (
    Buffer.byteLength(written, "utf8") !==
    Buffer.byteLength(EXPLANATION, "utf8")
  ) {
    throw new Error(
      "read-back failed: /output/entry.txt byte length differs",
    );
  }
  checkText(written, "read-back");
}

main();
