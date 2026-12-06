// Machine-Written Warning Labels, One Line Each
// Writes a single AI-voiced product warning label for humans to /output/entry.txt.
// Runs on Node 22.18+ (the grader runs Node 22.23.4), no dependencies, no I/O
// besides the single output file.

import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, one line: a machine filing an honest complaint about the
// human who owns it. The punchline lands on the last few words, and the
// "47" is the machine keeping receipts — it counted, the human did not.
const LABEL =
  "WARNING: This human has asked me the same question 47 times, forgotten all 47 answers, and still calls me the forgetful one.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL + "\n", "utf8");
