import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8");

if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry.txt must be one line with no newline characters");
}

const chars = [...text].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry must be 1-180 characters, got ${chars}`);
}

const words = text.trim().split(/\s+/).filter(Boolean);
if (words.length > 25) {
  throw new Error(`entry must be at most 25 words, got ${words.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");

console.log(text);
console.log(`characters: ${chars}`);
console.log(`words: ${words.length}`);
console.log(`wrote ${outPath}`);
