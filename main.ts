// one-packet-upgrade - make.fun entry for
// u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8.
// Node 22, standard library only. Writes the single entry line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The entry is a fixed string: the program is deterministic and writes
// exactly this text, no trailing newline, so the gate sees 1-180
// characters of UTF-8 and nothing else.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: one real upgrade — scallion oil, blistered in smoking oil
// until the edges blacken — poured hissing over the noodles.
// It has to read as a chef's trick and a food writer's bowl at once:
// smoke and blackened edges (aroma, colour), hissing oil (sound),
// gleaming strands (texture), all in one sentence, and it goes past
// the obvious egg, cheese or chili oil.
const ENTRY = "Blister sliced scallions in smoking oil until their edges blacken, then pour the smoky green oil hissing over the noodles until every strand gleams.";

// The gate: the entry must stay inside its character cap and stay a
// single line, since the judge reads exactly one line.
function validateEntry(text: string, cap: number): void {
  if (text.length < 1 || text.length > cap || !text.trim() || text.includes('\n')) {
    throw new Error(`entry is ${text.length} characters, cap is ${cap}`);
  }
}

// Write the entry, then read it back: what the grader reads must be
// exactly the entry above, with nothing appended or lost.
function writeEntry(text: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, 'entry.txt');
  writeFileSync(target, text, 'utf8');
  if (readFileSync(target, 'utf8') !== text) {
    throw new Error('entry.txt does not match ENTRY after writing');
  }
}

validateEntry(ENTRY, 180);
writeEntry(ENTRY);
