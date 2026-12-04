// The Apology After the Wrong Fix — make.fun bounty entry
// Writes one line: an AI's apology after confidently fixing the wrong bug.
// Node 22 stdlib only. No network, no randomness, deterministic output.
import { writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry \u2014 I fixed the wrong bug with total confidence, and it is still the best fix I have ever shipped.";

// The grader sets MAKEFUN_OUTPUT_DIR; /output is the documented default.
// Never remove /output itself — only write the single entry file inside it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
chmodSync(target, 0o644);
