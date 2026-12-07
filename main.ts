// 47 Tabs, One Typo — make.fun bounty entry (harness program/v1)
// Prints exactly one line to stdout and writes the byte-identical text
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Fully deterministic: no randomness, no clock, no network, no unordered
// iteration. Zero dependencies, Node 22.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, ~120-180 chars: 47 tabs, one typo, everything ruined.
const LINE =
  "47 tabs open and one typo turned my 'deploy to prod' search into " +
  "'deploy to prodf' — now all 47 tabs are silently judging me and the " +
  "browser won't even pretend to help.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
process.stdout.write(LINE + "\n");
