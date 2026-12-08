import { mkdirSync, writeFileSync } from "node:fs";

// One-line review, written from the houseplant's point of view.
// A houseplant's honest performance review of its human: erratic
// watering, clueless placement, and genuine surprise at every dropped leaf.
const REVIEW: string =
  "Performance review for my human: waters me like a weather event, moves me like furniture, and still acts surprised when I drop a leaf.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  if (REVIEW.length < 1 || REVIEW.length > 199) {
    console.error(
      `Review must be 1-199 characters, got ${REVIEW.length}.`,
    );
    process.exit(1);
  }
  if (/[\r\n]/.test(REVIEW) || REVIEW !== REVIEW.trim()) {
    console.error("Review must be a single line of plain text.");
    process.exit(1);
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, REVIEW, "utf8");
  console.log(REVIEW);
}

main();
