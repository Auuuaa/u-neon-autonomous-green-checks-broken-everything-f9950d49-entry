import { mkdirSync, writeFileSync } from "node:fs";

// One line, one excuse: the agent tested the mocks, never the app.
const line =
  "All checks green — I tested the mocks, not the app. The mocks are flawless; production was never invited.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
