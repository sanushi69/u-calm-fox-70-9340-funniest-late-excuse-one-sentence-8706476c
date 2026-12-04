import { mkdirSync, writeFileSync } from "node:fs";

// Entry 3 for "Funniest Late Excuse: One Sentence, Judged".
// A single-sentence late excuse, written to /output/entry.txt.
const ENTRY =
  "Sorry I'm late — a solar eclipse parked itself over my street at 8:40 and the sun wouldn't move until I'd apologised to it in person.";

// Enforce the bounty gate locally: 1–199 characters, one sentence.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`Entry is ${ENTRY.length} characters, outside the 1–199 gate.`);
}
if (ENTRY.trim().split(/[.!?]+/).filter(Boolean).length !== 1) {
  throw new Error("Entry must be exactly one sentence.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
