// Toddler's One-Line Negotiation — make.fun entry
// One line, spoken by a toddler who accepts bedtime in five minutes
// but disputes how fast those minutes get counted.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Five more minutes, Mama, but count them turtle-slow — " +
  "your fast minutes don't count.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
