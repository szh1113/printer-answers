// u-mang-the-printer-finally-answers-8fbf0907
//
// Writes one line — the office printer's comeback to the jams, the
// error codes and the thumps — to /output/entry.txt.
// Node 22, standard library only, no network access, fully deterministic:
// the same bytes are written on every run.
//
// The joke: the machine has done its job silently for thousands of
// pages, and the one time it jams, the human hits it. Its reply is
// weary, literal and faintly passive-aggressive — it does not argue,
// it just logs the incident. That flat, bureaucratic "Incident logged"
// is the comeback: the printer keeps receipts.

import { mkdirSync, writeFileSync } from "node:fs";

// The printer's comeback: twelve thousand sheets of silence, one jam,
// one thump — and the machine keeps a record. "Fed" is the printer's
// own verb (it feeds sheets; humans print), and dropping "this week"
// makes the line land faster: the number alone carries the history.
const TEXT = `I have fed 12,847 sheets without complaint. One jam, and you hit me. Incident logged.`;

// The gate counts characters, 1 to 240, and refuses a text of only
// whitespace — check both here so a bad edit fails loudly instead of
// shipping a silent invalid entry.
const length = [...TEXT].length;
if (length < 1 || length > 240) {
  throw new Error(`entry text must be 1–240 characters, got ${length}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
