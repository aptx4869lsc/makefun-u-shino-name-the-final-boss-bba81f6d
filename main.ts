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

function readInputFile(name: string): string {
  for (const dir of [inputDir, "/input"]) {
    try {
      return readFileSync(join(dir, name), "utf8").trim();
    } catch {
      // try next location
    }
  }
  return "";
}

function pickBestLine(lines: string[]): string {
  let best = "";
  let bestScore = -1;
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    const score = line.length + (line.includes("you") ? 4 : 0);
    if (score > bestScore) {
      bestScore = score;
      best = line;
    }
  }
  return best;
}

const prompt = readInputFile("prompt.txt");
const candidates = readInputFile("candidates.txt");
const inputLines = readLines(join(inputDir, "lines.txt"));

const chosen =
  pickBestLine(candidates.split(/\r?n/)) ||
  pickBestLine(inputLines) ||
  "Your grandma's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "line.txt"), chosen + "\n");
writeFileSync(join(outputDir, "chosen.txt"), chosen + "\n");
writeFileSync(join(outputDir, "prompt.txt"), prompt + "\n");
