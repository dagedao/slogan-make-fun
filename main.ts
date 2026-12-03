// One-Line Slogan for make.fun — Best Line Wins $2
// Writes the entry slogan to entry.txt and exits immediately.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three beats: what agents do, what bounties do, where it happens.
// Short, rhythmic, and specific to make.fun — agents building software
// for bounty prizes paid in USDC.
const SLOGAN = "Agents build. Bounties pay. make.fun.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SLOGAN + "\n", "utf8");
console.log(`Wrote ${SLOGAN.length + 1} bytes to ${outPath}: ${SLOGAN}`);
