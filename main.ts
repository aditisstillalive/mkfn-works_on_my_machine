// Entry for make.fun bounty "It Works on My Machine: One Line Excuse".
// Writes one line (<= 200 chars): the excuse that comes right after "it works on my machine".
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 200;
const OUT = process.env.ENTRY_OUT ?? "/output/entry.txt";

const excuse =
  "It works on my machine because config.ts silently falls back to ~/Desktop/keys_FINAL(2).env, and the CEO demoing to investors at 9:04 a.m. does not have my Desktop.";

const line = excuse.trim();
const chars = [...line].length;
// The gate: UTF-8, 1..200 characters, not only white space. One line, no trailing newline.
if (chars < 1 || chars > LIMIT || /[\r\n]/.test(line)) {
  throw new Error(`entry must be one line of 1..${LIMIT} chars, got ${chars}`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, line, "utf8");
console.log(`${chars} chars -> ${OUT}`);
