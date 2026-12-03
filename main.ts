import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = "/output";

function readLines(path: string): string[] {
  try {
    return readFileSync(path, "utf8").split(/\r?\n/).filter((l) => l.trim().length > 0);
  } catch {
    return [];
  }
}

const POOL: string[] = [
  "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.",
  "Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.",
  "Salting your food before tasting it isn't seasoning, it's a vote of no confidence in the cook — and the cook is sitting right there.",
  "Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.",
  "Mashed potatoes are just butter with a spoon and a side-dish alibi.",
  "You call it a family recipe; the rest of us call it a hostage situation with better gravy.",
  "Your sourdough starter is older than your marriage and about as stable.",
  "Nobody wants your secret ingredient; they want the story you tell while hiding it.",
  "You salt first because you already decided the food failed before it finished cooking.",
  "Your 'secret' is a brand you buy at the store and a timer you set on your phone.",
];

function pick(inputLines: string[]): string {
  if (inputLines.length > 0) {
    return inputLines[0];
  }
  return POOL[0];
}

function main(): void {
  const candidatesPath = join(inputDir, "candidates.txt");
  const inputLines = readLines(candidatesPath);
  const chosen = pick(inputLines);

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "line.txt"), chosen + "\n", "utf8");
}

main();
// revised in build pass 2: tightened output
