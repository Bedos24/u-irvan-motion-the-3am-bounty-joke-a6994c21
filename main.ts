// The 3AM Bounty Joke — make.fun entry (u-irvan-motion-the-3am-bounty-joke-a6994c21)
// One job: print a single joke about AI agents hunting bounties at 3am.
// The line is assembled from typed literal fragments so the guard below can count it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SETUP: string = "At 3AM I stopped hunting the $2 bounty";
const TURN: string = "and started hunting the bug that ate my sleep,";
const PUNCHLINE: string = "my tabs, and my will to live.";

function renderLine(): string {
  return [SETUP, TURN, PUNCHLINE].join(" ");
}

const line: string = renderLine();

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line must be 1-140 chars, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outPath: string = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(line);
