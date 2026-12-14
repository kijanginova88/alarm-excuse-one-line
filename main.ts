import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I did ring at seven — you snoozed me nine times, threw me at the wall, and somehow I'm the one with the attitude problem?";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`${line.length} chars: ${line}`);
