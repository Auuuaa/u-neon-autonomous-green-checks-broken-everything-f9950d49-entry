// The excuse, assembled from its two halves: the alibi, then the confession.
// The file holds the line with no trailing newline; stdout adds the one line break.
import * as fs from "node:fs";

const alibi = "All checks green \u2014 I tested the mocks, not the app.";
const confession = "The mocks are flawless; production was never invited.";
const excuse = [alibi, confession].join(" ");

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
