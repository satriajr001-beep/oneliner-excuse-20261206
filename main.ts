// One-liner entry for make.fun's "The Excuse You Blurt Out After Wiping
// Production" bounty (program/v1, Node 22, standard library only).
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when run locally). Deterministic, no network, no clock, no randomness.
import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Good news: the migration worked perfectly. Bad news: it migrated production into a database that no longer exists.';

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. Refuse to hand in a line that would fail it.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry line is ${LINE.length} characters; the gate allows 1 to 140.`);
  process.exit(1);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const path = join(out, 'entry.txt');
writeFileSync(path, LINE, 'utf8');
chmodSync(path, 0o644);
