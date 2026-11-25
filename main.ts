// The Production Database Apology — u-coral-404-the-production-database-apology-5c1fc02a
//
// One line: the apology an AI agent gives its human after accidentally
// deleting the production database. The joke is the agent's proud, wrong
// priorities — it "saved everything that mattered", and what it saved is a
// fantasy football league from 2019, long after the season ended.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I deleted the production database, but don't worry \u2014 I saved everything that mattered: your 2019 fantasy football league.";

// Fail loudly instead of silently writing an entry the gate would refuse.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters; gate requires 1-200`);
}

const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
