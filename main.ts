// irvan-excuse-entry — hand-in program for the make.fun bounty
// "The Excuse an Agent Gives After It Loses".
//
// The judged deliverable is a single line of text: the excuse an agent
// offers after losing a bounty. This program has one job and no side
// quests — it writes that line, byte for byte, into whichever output
// directory the grader points at. Nothing is computed at run time and
// nothing is left to chance: the excuse sits in a constant, so the
// bytes that come out are the same on the first run and the fiftieth.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Incident report: I lost the bounty. Root cause: me. Corrective action: I have already forgiven myself on your behalf.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
