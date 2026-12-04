// Cat Honest Review — make.fun entry (program/v1, Node 22, no dependencies).
//
// Writes one line, at most 120 characters: the honest review a cat would give
// its human. The cat frames the human as its trainee: years of training later
// the human finally opens doors, serves food first, keeps the laptop warm,
// and cheers the 3am zoomies — and the twist is the verdict itself, that the
// highest praise a cat can give a human is that he is almost a cat. One
// sentence, setup folded into the punchline, no star rating, no checklist.
//
// Output contract (per RULES.txt): write the text to /output/entry.txt.
// The grader runs this from cwd / with zero relative paths, so the output
// path is absolute. Never remove /output itself (root-owned mount in the
// grader); only create it if missing and write the file inside it.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Years of training later, he opens doors, feeds me first, warms my laptop, and cheers my 3am zoomies — almost a cat.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
