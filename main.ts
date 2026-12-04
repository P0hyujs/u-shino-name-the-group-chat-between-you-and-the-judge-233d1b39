// Name the Group Chat Between You and the Judge AI
// Writes the group chat name to $MAKEFUN_OUTPUT_DIR/entry.txt (gate: 1-140 UTF-8 chars).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Please Don't Screen Me Out";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
// Read-back gate verification: 1-140 UTF-8 chars, one line, not only whitespace.
const back = readFileSync(join(outDir, "entry.txt"), "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
if (ENTRY.length < 1 || ENTRY.length > 140) throw new Error("gate: length out of 1-140");
if (ENTRY.trim().length === 0) throw new Error("gate: only whitespace");
if (ENTRY.includes("\n")) throw new Error("gate: not one line");
console.log(`Wrote ${ENTRY.length} characters to entry.txt`);
