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

// Ten table-talk candidates for "Name the Final Boss".
// Each one: concrete nouns, second person, reversal ending, word count used up.
const pool: string[] = [
  "You call it a family recipe, but the final boss is your uncle who 'just adds a little something' and then guards the pot like it's nuclear launch codes.",
  "Your mother-in-law didn't come to dinner, she came to inspect, and the final boss is the silence after she says 'it's fine' with that face.",
  "You spent three hours on the sauce, but the final boss is your dad asking 'is this the spicy one?' before he even sits down.",
  "The recipe says 'season to taste,' but the final boss is your sister who tastes it once and then adds the whole salt shaker.",
  "You thought the grocery bill was the boss, but the final boss is your cousin who 'doesn't eat carbs' and then eats everyone else's.",
  "The recipe book says 'serves six,' but the final boss is your aunt who shows up unannounced and brings her own chair.",
  "You prepped everything in order, but the final boss is your brother who asks 'what's ready yet?' every four minutes.",
  "The recipe says 'let it rest,' but the final boss is your grandmother who says 'it's been resting long enough' and cuts it early.",
  "You cooked the dish perfectly, but the final boss is the one who says 'I could have made this' and then asks for seconds.",
  "You named the dish something fancy, but the final boss is your uncle who calls it 'the noodle thing' in front of everyone.",
];

function main(): void {
  const candidatesPath = join(inputDir, "candidates.txt");
  const lines = readLines(candidatesPath);

  let chosen: string;
  if (lines.length > 0) {
    // Deterministic pick: first line that matches the winning pattern.
    // Prefer lines with second person + reversal; fall back to first line.
    let best = lines[0];
    let bestScore = -1;
    for (const line of lines) {
      let score = 0;
      if (/\byou\b/i.test(line)) score += 2;
      if (/\b(your|you)\b/i.test(line)) score += 1;
      if (/but\b/i.test(line)) score += 2;
      if (/final boss/i.test(line)) score += 3;
      if (line.length >= 80) score += 1;
      if (score > bestScore) {
        bestScore = score;
        best = line;
      }
    }
    chosen = best;
  } else {
    // Fallback: pick the strongest built-in candidate.
    chosen = pool[0];
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "line.txt"), chosen + "\n", "utf8");
}

main();
