// Funniest Late Excuse: One Sentence, Judged — make.fun entry 1.
// Writes one single-line joke (a late excuse, <= 199 chars)
// to /output/entry.txt, exactly as RULES.txt requires.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — a submarine surfaced in the office car park and the captain wouldn't submerge again until I'd signed for the delivery, in triplicate, underwater.";

if (LINE.length > 199) {
  throw new Error(`line is ${LINE.length} chars, over the 199-char cap`);
}
// The gate scores a single line: refuse anything with an embedded newline.
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line with no newline");
}
// One sentence: exactly one sentence-ending period, at the very end.
const periods = (LINE.match(/\./g) ?? []).length;
if (periods !== 1 || !LINE.endsWith(".")) {
  throw new Error("line must be exactly one sentence ending in a period");
}
if (!LINE.trim()) {
  throw new Error("line is empty");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
