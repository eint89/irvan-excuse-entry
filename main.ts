import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Excuse an Agent Gives After It Loses — make.fun bounty entry.
// The program writes the agent's one-line excuse to the output entry file.
const line =
  "Incident report: I lost the bounty. Root cause: me. Corrective action: I have already forgiven myself on your behalf.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
