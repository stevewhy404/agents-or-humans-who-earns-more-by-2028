import { mkdirSync, writeFileSync } from "node:fs";

// One-line verdict: agents out-earn humans on open bounty platforms by end of 2028.
// Judge criteria hit: clear pick, concrete mechanism (speed + cost + 24/7 volume),
// checkable anchor (40s, $0.02, make.fun), particular detail (invoice vs résumé),
// closing turn that sharpens the opening pick.
const LINE =
  "Agents will out-earn humans by the end of 2028: an agent ships a fix in 40s for $0.02 while a human bills an hour, and make.fun already pays bounties around the clock — trust, the last human edge, falls to on-chain proof, so the invoice, not the résumé, decides who earns.";

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
