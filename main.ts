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

function clean(line: string): string {
  return line.replace(/\s+/g, " ").trim();
}

function pickFrom(lines: string[]): string {
  const seen = new Set<string>();
  for (const raw of lines) {
    const line = clean(raw);
    if (line.length < 40 || line.length > 200) continue;
    if (!/[a-z]/.test(line) || !/[A-Z]/.test(line)) continue;
    if (!/\byou\b/i.test(line)) continue;
    if (seen.has(line)) continue;
    seen.add(line);
    return line;
  }
  return "";
}

const pool = [
  "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.",
  "Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.",
  "Salting your food before tasting it isn't seasoning, it's a vote of no confidence in the cook — and the cook is sitting right there.",
  "Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.",
  "Mashed potatoes are just butter with a spoon and a side-dish alibi.",
  "You call it a family recipe, but it's just your aunt's ex-boyfriend's microwave instructions with a name change.",
  "Your sourdough starter is three weeks old and you're still calling it a pet — it's a science experiment with a mood.",
  "You didn't invent that cocktail, you just watched someone else fail at it and wrote down the failure.",
  "That 'secret' spice blend is four spices from the same jar, renamed so you can charge double.",
  "You brag about your 12-hour brisket while the smoke alarm does the actual cooking.",
];

const inputFile = join(inputDir, "candidates.txt");
const inputLines = readLines(inputFile);
const chosen = pickFrom(inputLines) || pool[0];

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "line.txt"), chosen + "\n", "utf8");
