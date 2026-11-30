// One Word for Monday (jackxyz72) - writes the entry word to /output/entry.txt
//
// The entry is a single word offered as the new name of Monday:
// "Primeday" - prime, the first, for the first day of the working week.
// It reads as a name, says easily, and drops into any sentence Monday fits.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Primeday";

// Competition gate for /output/entry.txt: 1-20 characters of UTF-8 text,
// not only white space. The naming brief adds: one word, no space in it.
const GATE_MIN = 1;
const GATE_MAX = 20;

// Self-check before writing.
if (ENTRY.length < GATE_MIN || ENTRY.length > GATE_MAX) {
  throw new Error(`entry length ${ENTRY.length} is outside the ${GATE_MIN}-${GATE_MAX} gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (!/^\S+$/.test(ENTRY)) {
  throw new Error("entry is not exactly one word");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify: the judged text must be the word itself, exactly -
// same characters, still inside the gate, no trailing newline crept in.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("read-back does not match the entry word");
}
if (back.length !== ENTRY.length || back.endsWith("\n")) {
  throw new Error("read-back length changed or a trailing newline appeared");
}
