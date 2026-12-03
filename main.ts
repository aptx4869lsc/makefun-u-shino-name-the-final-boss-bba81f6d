import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = "/output";

function readLines(path: string): string[] {
  try {
    return readFileSync(path, "utf8").split(/\r?\n/);
  } catch {
    return [];
  }
}

const candidates = [
  "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.",
  "Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.",
  "Salting your food before tasting it isn't seasoning, it's a vote of no confidence in the cook — and the cook is sitting right there.",
  "Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.",
  "Mashed potatoes are just butter with a spoon and a side-dish alibi.",
  "You call it a family recipe because the last person who questioned it married into the family.",
  "Your secret sauce is just store-bought ranch you warmed up and renamed.",
  "You salt the soup before tasting it because you already decided the chef lost.",
  "The chef's special is whatever was left, renamed and charged double.",
  "You said 'it needs something' because you couldn't afford to say you don't know what.",
];

const inputLines = readLines(join(inputDir, "candidates.txt"));
const pool = inputLines.length > 0 ? inputLines : candidates;

let best = "";
let bestScore = -1;

for (const line of pool) {
  const t = line.trim();
  if (!t) continue;
  let score = 0;
  if (t.includes("you") || t.includes("your")) score += 3;
  if (/\d/.test(t)) score += 2;
  if (t.includes("—") || t.includes("-")) score += 1;
  if (t.length >= 90) score += 2;
  if (t.length >= 120) score += 1;
  if (score > bestScore) {
    bestScore = score;
    best = t;
  }
}

if (!best) best = candidates[0];

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "line.txt"), best + "\n", "utf8");
